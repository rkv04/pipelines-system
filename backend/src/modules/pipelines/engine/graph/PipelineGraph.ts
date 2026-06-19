import type { ExecutableNode, NodeIdType } from '../nodes/base/ExecutableNode.js'
import { MultiDirectedGraph } from 'graphology';
import { hasCycle } from 'graphology-dag';


interface NodeAttributes {
  executable: ExecutableNode;
  meta?: {};
};

interface EdgeAttributes {
  sourcePort: string;
  targetPort: string;
};

export interface Connection {
  sourceId: NodeIdType;
  sourcePort: string;
  targetId: NodeIdType;
  targetPort: string;
};

export class PipelineGraph {
  private graph: MultiDirectedGraph;

  public constructor() {
    this.graph = new MultiDirectedGraph<NodeAttributes, EdgeAttributes>({ allowSelfLoops: false });
  }

  public hasNode(nodeId: NodeIdType): boolean {
    return this.graph.hasNode(nodeId);
  }

  public addNode(nodeId: NodeIdType, executable: ExecutableNode) {
    if (this.graph.hasNode(nodeId)) {
      throw new Error(`Node with id=${nodeId} already exists.`);
    }
    this.graph.addNode(nodeId, { executable });
  }

  public addEdge(sourceId: NodeIdType, sourcePort: string, targetId: NodeIdType, targetPort: string) {
    if (!this.graph.hasNode(sourceId) || !this.graph.hasNode(targetId)) {
      throw new Error('Source or target node does not exist.');
    }

    this.graph.addDirectedEdge(sourceId, targetId, {
      sourcePort,
      targetPort
    } satisfies EdgeAttributes);

    if (hasCycle(this.graph)) {
      this.graph.dropEdge(sourceId, targetId);
      throw new Error('Cycle detected! Edge was drop.');
    }
  }

  public getNode(nodeId: NodeIdType): ExecutableNode {
    if (!this.graph.hasNode(nodeId)) {
      throw new Error(`Node ${nodeId} not exists`);
    }
    return this.graph.getNodeAttribute(nodeId, 'executable');
  }

  public nodeIds(): string[] {
    return this.graph.nodes();
  }

  public getOutgoingConnections(nodeId: NodeIdType, sourcePort: string): Connection[] {
    if (!this.graph.hasNode(nodeId)) {
      return [];
    }

    const outEdgesIds = this.graph.outEdges(nodeId);
    if (!outEdgesIds) {
      return [];
    }

    const result: Connection[] = [];

    for (const edgeId of outEdgesIds) {
      const attrs = this.graph.getEdgeAttributes(edgeId);
      if (attrs.sourcePort !== sourcePort) {
        continue;
      }
      result.push({
        sourceId: nodeId,
        sourcePort: attrs.sourcePort,
        targetId: this.graph.target(edgeId),
        targetPort: attrs.targetPort
      });
    }

    return result;
  }

  public getIncomingConnections(nodeId: NodeIdType): Connection[] {
    if (!this.graph.hasNode(nodeId)) {
      return [];
    }

    const inEdgesIds = this.graph.inEdges(nodeId);
    if (!inEdgesIds) {
      return [];
    }

    const result: Connection[] = [];

    for (const edgeId of inEdgesIds) {
      const attrs = this.graph.getEdgeAttributes(edgeId);
      result.push({
        sourceId: this.graph.source(edgeId),
        sourcePort: attrs.sourcePort,
        targetId: nodeId,
        targetPort: attrs.targetPort
      });
    }

    return result;
  }
};