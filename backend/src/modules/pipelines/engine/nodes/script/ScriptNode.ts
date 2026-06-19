import { execa } from 'execa';

import type { PipelineData, NodeExecutionResult, PipelineContext } from '../../execution/PipelineContext.js';
import type { ExecutableNode, NodeIdType } from '../base/ExecutableNode.js';
import { ScriptNodeDefenition, ScriptNodePorts } from './script-node.defenition.js';
import type { ScriptNodeConfig } from './script-node.types.js';
import type { ICradle } from '../../../../../container.js';
import { resolveConfig } from '../../config-resolvers/config-resolver.js';
import { NodeError } from '../../../../../common/exceptions/AppErrors.js';
import { AppConfig } from '../../../../../common/AppConfig.js';
import path from 'node:path';


export class ScriptNode implements ExecutableNode {
  public static readonly Type = ScriptNodeDefenition.type;
  public static readonly Ports = ScriptNodePorts;

  public constructor(
    public readonly id: NodeIdType,
    public readonly config: ScriptNodeConfig,
    public readonly userScriptService: ICradle['userScriptService'],
    public readonly type: string = ScriptNode.Type,
  ) { };

  public async execute(inputs: Record<string, PipelineData>, ctx: PipelineContext): Promise<NodeExecutionResult> {
    const data = inputs[ScriptNode.Ports.In.Data]!;
    const resolvedConfig = this.resolveNodeConfig(data, ctx);

    const execInfo = await this.userScriptService.getExecInfo(resolvedConfig.scriptId, ctx.userId);
    if (!execInfo) {
      throw new NodeError(`Script ${this.config.scriptId} not found`);
    }

    const { command, args } = this.buildRunCommand(execInfo);

    const { stdout, stderr, exitCode, timedOut, isMaxBuffer } = await execa(command, args, {
      input: JSON.stringify(data),
      timeout: 30000,
      maxBuffer: 10 * 1024 * 1024,
      reject: false
    });

    if (timedOut) {
      throw new NodeError('Script execution timed out (30s limit)');
    }

    if (isMaxBuffer) {
      throw new NodeError('Script output exceeded 10MB limit');
    }

    if (exitCode !== 0) {
      const lastLine = stderr?.trim().split('\n').at(-1) ?? '';
      const message = lastLine || `Script exited with code ${exitCode}`;
      throw new NodeError(`Script execution failed: ${message}`);
    }

    const result = this.parseResult(stdout);

    return {
      data: result,
      outPort: ScriptNode.Ports.Out.Data
    };
  }

  private parseResult(stdout: string): PipelineData {
    if (!stdout.trim()) {
      throw new NodeError('Script returned empty output');
    }

    try {
      const result = JSON.parse(stdout);
      if (typeof result !== 'object' || result === null || Array.isArray(result)) {
        throw new NodeError('Script must return a JSON object');
      }
      return result as PipelineData;
    }
    catch (err) {
      const outputSample = stdout.substring(0, 100);
      throw new NodeError(`Script returned invalid JSON. Data starts with: ${outputSample}...`);
    }
  }

  private buildRunCommand(execInfo: { path: string, runtimeId: string }): { command: string, args: string[] } {
    switch (execInfo.runtimeId) {
      case 'python': {
        const profilePath = path.join(AppConfig.Firejail.PROFILE_DIR, 'python3.profile');
        return {
          command: 'firejail',
          args: [
            '--quiet',
            `--profile=${profilePath}`,
            `--whitelist=${path.dirname(execInfo.path)}`,
            'python3',
            '-B',
            execInfo.path
          ]
        };
      }
      case 'elf': {
        const profilePath = path.join(AppConfig.Firejail.PROFILE_DIR, 'elf.profile');
        return {
          command: 'firejail',
          args: [
            '--quiet',
            `--profile=${profilePath}`,
            `--whitelist=${path.dirname(execInfo.path)}`,
            execInfo.path
          ]
        };
      }
      default:
        throw new NodeError(`Unknown runtime: ${execInfo.runtimeId}`);
    }
  }

  private resolveNodeConfig(data: PipelineData, ctx: PipelineContext): ScriptNodeConfig {
    return resolveConfig(
      this.config as Record<string, unknown>,
      data,
      ctx
    ) as ScriptNodeConfig;
  }
};