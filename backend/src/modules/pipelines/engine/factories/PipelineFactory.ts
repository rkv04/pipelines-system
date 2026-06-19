import { Pipeline } from '../execution/Pipeline.js';
import { PipelineGraph } from '../graph/PipelineGraph.js';
import { type DbPipelineDataSelect } from '../../pipeline.types.js';
import type { ICradle } from '../../../../container.js';


export class PipelineFactory {
  private readonly nodeFactory: ICradle['nodeFactory'];

  public constructor({ nodeFactory }: ICradle) {
    this.nodeFactory = nodeFactory;
  }

  public create(pipelineRawData: DbPipelineDataSelect): Pipeline {
    const pipelineGraph = new PipelineGraph();

    for (const nodeRawData of pipelineRawData.nodes) {
      const executableNode = this.nodeFactory.create(nodeRawData);
      pipelineGraph.addNode(executableNode.id, executableNode);
    }

    for (const edge of pipelineRawData.edges) {
      pipelineGraph.addEdge(edge.sourceNodeId, edge.sourcePort, edge.targetNodeId, edge.targetPort);
    }

    return new Pipeline(
      pipelineRawData.pipelineInfo.id,
      pipelineGraph,
      pipelineRawData.pipelineInfo.userId
    );
  }
};