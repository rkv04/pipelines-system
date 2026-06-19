import type { ExecutableNode, NodeIdType } from '../base/ExecutableNode.js';
import type { PipelineData, NodeExecutionResult, PipelineContext } from '../../execution/PipelineContext.js';
import { TriggerScheduleNodeDefinition, TriggerScheduleNodePorts } from './trigger-schedule.definition.js';
import type { TriggerScheduleNodeConfig } from './trigger-schedule.types.js';


export class TriggerScheduleNode implements ExecutableNode {
  public static readonly Type = TriggerScheduleNodeDefinition.type;
  public static readonly Ports = TriggerScheduleNodePorts;

  public constructor(
    public readonly id: NodeIdType,
    public readonly config: TriggerScheduleNodeConfig,
    public readonly type: string = TriggerScheduleNode.Type,
  ) { };

  public async execute(inputs: Record<string, PipelineData>, ctx: PipelineContext): Promise<NodeExecutionResult> {
    const data = inputs['default']!;

    return {
      data,
      outPort: TriggerScheduleNode.Ports.Out.Data
    };
  }
};