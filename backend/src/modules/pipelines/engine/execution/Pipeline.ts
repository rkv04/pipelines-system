import type { PipelineGraph } from "../graph/PipelineGraph.js";

export type PipelineIdType = string;

export class Pipeline {
  public constructor(
    public readonly id: PipelineIdType,
    public readonly graph: PipelineGraph,
    public readonly userId: string
  ) { }
};