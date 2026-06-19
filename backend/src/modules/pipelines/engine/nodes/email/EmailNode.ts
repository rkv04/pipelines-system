import type { ExecutableNode, NodeIdType } from '../base/ExecutableNode.js';
import type { PipelineData, NodeExecutionResult, PipelineContext } from '../../execution/PipelineContext.js';
import { resolveConfig } from '../../config-resolvers/config-resolver.js';
import { EmailNodeDefinition, EmailNodePorts } from './email-node.definition.js';
import type { EmailNodeConfig } from './email-node.types.js';
import type { ICradle } from '../../../../../container.js';
import { NodeError } from '../../../../../common/exceptions/AppErrors.js';
import z from 'zod';


export class EmailNode implements ExecutableNode {
  public static readonly Type = EmailNodeDefinition.type;
  public static readonly Ports = EmailNodePorts;

  public constructor(
    public readonly id: NodeIdType,
    public readonly config: EmailNodeConfig,
    public readonly emailService: ICradle['emailService'],
    public readonly type: string = EmailNode.Type,
  ) { };

  public async execute(inputs: Record<string, PipelineData>, ctx: PipelineContext): Promise<NodeExecutionResult> {
    const data = inputs[EmailNode.Ports.In.Data]!;
    const resolvedConfig = this.resolveNodeConfig(data, ctx);

    if (!this.validateEmail(resolvedConfig.to)) {
      throw new NodeError(`Invalid email address: ${resolvedConfig.to}`);
    }

    try {
      await this.emailService.send(
        resolvedConfig.to,
        resolvedConfig.subject,
        resolvedConfig.body
      );
    }
    catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      throw new NodeError(`Failed to send email: ${message}`);
    }

    return {
      data,
      outPort: EmailNode.Ports.Out.Data
    };
  }

  private resolveNodeConfig(data: PipelineData, ctx: PipelineContext): EmailNodeConfig {
    return resolveConfig(
      this.config as Record<string, unknown>,
      data,
      ctx
    ) as EmailNodeConfig;
  }

  private validateEmail(email: string): boolean {
    return z.email().safeParse(email).success;
  }
};