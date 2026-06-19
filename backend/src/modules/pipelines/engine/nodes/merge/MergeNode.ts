import { NodeError } from "../../../../../common/exceptions/AppErrors.js";
import type { NodeExecutionResult, PipelineContext, PipelineData } from "../../execution/PipelineContext.js";
import type { ExecutableNode, NodeIdType } from "../base/ExecutableNode.js";
import { MergeNodeDefinition, MergeNodePorts } from "./merge-node.definition.js";
import type { MergeNodeConfig } from "./merge-node.types.js";


export class MergeNode implements ExecutableNode {
  public static readonly Type = MergeNodeDefinition.type;
  public static readonly Ports = MergeNodePorts;

  public constructor(
    public readonly id: NodeIdType,
    public readonly config: MergeNodeConfig,
    public readonly type: string = MergeNode.Type,
  ) { };

  public async execute(inputs: Record<string, PipelineData>, ctx: PipelineContext): Promise<NodeExecutionResult> {
    const merged = Object.assign({}, ...Object.values(inputs));
    
    return {
      data: merged,
      outPort: MergeNode.Ports.Out.Data
    };
  }
};