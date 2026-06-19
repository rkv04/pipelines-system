import type { Edge, Node } from "@xyflow/react";
import type { PipelineResponse, UpdatePipelineDto } from "../../types/pipeline.types";


export const toReactFlow = (pipeline: PipelineResponse): { nodes: Node[], edges: Edge[] } => {
  return {
    nodes: pipeline.nodes.map(n => ({
      id: n.id,
      type: n.type,
      position: { x: n.positionX, y: n.positionY },
      data: { config: n.config }
    })),
    edges: pipeline.edges.map(e => ({
      id: `${e.sourceNodeId}-${e.targetNodeId}`,
      source: e.sourceNodeId,
      sourceHandle: e.sourcePort,
      target: e.targetNodeId,
      targetHandle: e.targetPort
    }))
  };
};

export const reactFlowToUpdateDto = (flowNodes: Node[], flowEdges: Edge[]): UpdatePipelineDto => {
  return {
    nodes: flowNodes.map(n => ({
      id: n.id,
      type: n.type!,
      positionX: n.position.x,
      positionY: n.position.y,
      config: n.data.config
    })),
    edges: flowEdges.map(e => ({
      sourceNodeId: e.source,
      sourcePort: e.sourceHandle!,
      targetNodeId: e.target,
      targetPort: e.targetHandle!
    }))
  };
};