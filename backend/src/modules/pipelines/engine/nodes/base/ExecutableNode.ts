import type {
  PipelineData,
  NodeExecutionResult,
  PipelineContext
} from '../../execution/PipelineContext.js';


export type NodeIdType = string;

export interface ExecutableNode {
  readonly id: NodeIdType;
  readonly type: string;
  readonly config: unknown;
  execute(inputs: Record<string, PipelineData>, ctx: PipelineContext): Promise<NodeExecutionResult>;
};