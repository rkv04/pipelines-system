import type { ExecutableNode, NodeIdType } from '../base/ExecutableNode.js';
import type { PipelineData, NodeExecutionResult, PipelineContext } from '../../execution/PipelineContext.js';
import { TriggerManualNodeDefinition, TriggerManualNodePorts } from './trigger-manual.definition.js';
import type { TriggerManualNodeConfig } from './trigger-manual.types.js';


export class TriggerManualNode implements ExecutableNode {
  public static readonly Type = TriggerManualNodeDefinition.type;
  public static readonly Ports = TriggerManualNodePorts;

  public constructor(
    public readonly id: NodeIdType,
    public readonly config: TriggerManualNodeConfig,
    public readonly type: string = TriggerManualNode.Type,
  ) { };

  public async execute(inputs: Record<string, PipelineData>, ctx: PipelineContext): Promise<NodeExecutionResult> {
    const data = inputs['default']!;

    return {
      data,
      outPort: TriggerManualNode.Ports.Out.Data
    };
  }
};