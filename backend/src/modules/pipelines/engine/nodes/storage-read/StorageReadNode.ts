import type { ExecutableNode, NodeIdType } from '../base/ExecutableNode.js';
import type { PipelineData, NodeExecutionResult, PipelineContext } from '../../execution/PipelineContext.js';
import type { StorageReadNodeConfig, StorageReadNodeState } from './storage-read-node.types.js';
import { StorageReadNodeDefinition, StorageReadNodePorts } from './storage-read-node.definition.js';
import type { ICradle } from '../../../../../container.js';
import { resolveConfig } from '../../config-resolvers/config-resolver.js';
import type { StorageRecordsQueryParams } from '../../../../user-storages/user-storage.types.js';


export class StorageReadNode implements ExecutableNode {
  public static readonly Type = StorageReadNodeDefinition.type;
  public static readonly Ports = StorageReadNodePorts;

  public constructor(
    public readonly id: NodeIdType,
    public readonly config: StorageReadNodeConfig,
    public readonly userStorageService: ICradle['userStorageService'],
    public readonly nodeStateService: ICradle['nodeStateService'],
    public readonly type: string = StorageReadNode.Type,
  ) { };

  public async execute(inputs: Record<string, PipelineData>, ctx: PipelineContext): Promise<NodeExecutionResult> {
    const data = inputs[StorageReadNode.Ports.In.Data]!;
    const resolvedConfig = this.resolveNodeConfig(data, ctx);

    const now = new Date();
    const params = await this.buildQueryParams(resolvedConfig, ctx);
    const { records } = await this.userStorageService.getRecords(resolvedConfig.storageId, ctx.userId, params);
    const finalRecords = records.map(r => r.data);

    const newState = resolvedConfig.mode === 'unprocessed'
      ? { lastReadAt: now.toISOString() } satisfies StorageReadNodeState
      : undefined;

    const outputField = resolvedConfig.outputField ?? 'payload';
    return {
      data: {
        ...data,
        [outputField]: finalRecords
      },
      outPort: StorageReadNode.Ports.Out.Result,
      newState
    };
  }

  private resolveNodeConfig(data: PipelineData, ctx: PipelineContext): StorageReadNodeConfig {
    return resolveConfig(
      this.config as Record<string, unknown>,
      data,
      ctx
    ) as StorageReadNodeConfig;
  }

  private async buildQueryParams(config: StorageReadNodeConfig, ctx: PipelineContext): Promise<StorageRecordsQueryParams> {
    if (config.mode === 'unprocessed') {
      const state = await this.nodeStateService.getState(this.id, ctx.pipelineId) as StorageReadNodeState | null;
      return {
        mode: 'all',
        dateFrom: state?.lastReadAt ? new Date(state.lastReadAt) : undefined,
        sortOrder: config.sortOrder,
      };
    }

    const { dateFrom, dateTo } = this.calculateTimeRange(config);

    return {
      mode: config.mode === 'lookback' ? 'all' : config.mode,
      dateFrom,
      dateTo,
      limit: config.limit,
      page: config.page,
      sortOrder: config.sortOrder,
    };
  }

  private calculateTimeRange(config: StorageReadNodeConfig): { dateFrom?: Date; dateTo?: Date } {
    if (config.mode === 'lookback' && config.lookback) {
      const presets: Record<string, number> = {
        '1h': 60,
        '24h': 1440,
        '7d': 10080,
        '30d': 43200,
      };

      const minutes = typeof config.lookback === 'number'
        ? config.lookback
        : presets[config.lookback] || 0;

      return {
        dateFrom: new Date(Date.now() - minutes * 60000),
        dateTo: undefined,
      };
    }

    return {
      dateFrom: config.dateFrom ? new Date(config.dateFrom) : undefined,
      dateTo: config.dateTo ? new Date(config.dateTo) : undefined,
    };
  }
};