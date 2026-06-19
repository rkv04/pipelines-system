import type { ExecutableNode, NodeIdType } from '../base/ExecutableNode.js';
import type { PipelineData, NodeExecutionResult, PipelineContext } from '../../execution/PipelineContext.js';
import type { StorageWriteNodeConfig } from './storage-write-node.types.js';
import { StorageWriteNodeDefinition, StorageWriteNodePorts } from './storage-write-node.definition.js';
import type { ICradle } from '../../../../../container.js';
import { resolveConfig } from '../../config-resolvers/config-resolver.js';


export class StorageWriteNode implements ExecutableNode {
  public static readonly Type = StorageWriteNodeDefinition.type;
  public static readonly Ports = StorageWriteNodePorts;

  public constructor(
    public readonly id: NodeIdType,
    public readonly config: StorageWriteNodeConfig,
    public readonly userStorageService: ICradle['userStorageService'],
    public readonly type: string = StorageWriteNode.Type,
  ) { };

  public async execute(inputs: Record<string, PipelineData>, ctx: PipelineContext): Promise<NodeExecutionResult> {
    const data = inputs[StorageWriteNode.Ports.In.Data]!;
    const resolvedConfig = this.resolveNodeConfig(data, ctx);

    await this.userStorageService.addRecord(
      resolvedConfig.storageId,
      ctx.userId,
      resolvedConfig.data
    );

    return {
      data,
      outPort: StorageWriteNode.Ports.Out.Data
    };
  }

  private resolveNodeConfig(data: PipelineData, ctx: PipelineContext): StorageWriteNodeConfig {
    return resolveConfig(
      this.config as Record<string, unknown>,
      data,
      ctx
    ) as StorageWriteNodeConfig;
  }
};