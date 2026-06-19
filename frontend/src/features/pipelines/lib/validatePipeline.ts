import type { Node, Edge } from "@xyflow/react";
import { NODE_REGISTRY } from "../editor/components/nodes";

interface ValidationResult {
  invalidConfigNodeIds: string[];
  disconnectedNodeIds: string[];
  graphErrors: string[];
}

export const hasCycle = (nodes: Node[], edges: Edge[]): boolean => {
  const visited = new Set<string>();
  const inStack = new Set<string>();

  const dfs = (nodeId: string): boolean => {
    visited.add(nodeId);
    inStack.add(nodeId);

    for (const edge of edges) {
      if (edge.source !== nodeId) continue;
      if (!visited.has(edge.target)) {
        if (dfs(edge.target)) return true;
      } else if (inStack.has(edge.target)) {
        return true;
      }
    }

    inStack.delete(nodeId);
    return false;
  };

  for (const node of nodes) {
    if (!visited.has(node.id)) {
      if (dfs(node.id)) return true;
    }
  }
  return false;
};

export const isConnected = (nodes: Node[], edges: Edge[]): boolean => {
  if (nodes.length === 0) return true;
  const visited = new Set<string>();
  const queue = [nodes[0].id];

  while (queue.length > 0) {
    const current = queue.shift()!;
    visited.add(current);

    for (const edge of edges) {
      if (edge.source === current && !visited.has(edge.target)) queue.push(edge.target);
      if (edge.target === current && !visited.has(edge.source)) queue.push(edge.source);
    }
  }
  return visited.size === nodes.length;
};

export const validatePipeline = (nodes: Node[], edges: Edge[]): ValidationResult => {
  const invalidConfigNodeIds: string[] = [];
  const disconnectedNodeIds: string[] = [];
  const graphErrors: string[] = [];

  for (const node of nodes) {
    const nodeConfig = NODE_REGISTRY[node.type as keyof typeof NODE_REGISTRY];
    if (!nodeConfig?.configSchema) continue;

    const result = nodeConfig.configSchema.safeParse(node.data.config);
    if (!result.success) {
      invalidConfigNodeIds.push(node.id);
    }
  }

  const triggerNodes = nodes.filter(n => n.type?.includes('trigger'));

  if (triggerNodes.length !== 1) {
    graphErrors.push('Конвейер должен содержать ровно один триггер');
    return { invalidConfigNodeIds: [], disconnectedNodeIds: [], graphErrors };
  }

  const triggerNode = triggerNodes[0];

  const hasOutgoingFromTrigger = edges.some(e => e.source === triggerNode.id);
  const hasOtherNodes = nodes.length > 1;

  if (!hasOutgoingFromTrigger || !hasOtherNodes) {
    graphErrors.push('Конвейер не может состоять из одного триггера');
  }

  const nodesWithoutIncoming = nodes.filter(node => {
    if (node.id === triggerNode.id) return false;
    return !edges.some(e => e.target === node.id);
  });

  if (nodesWithoutIncoming.length > 0) {
    disconnectedNodeIds.push(...nodesWithoutIncoming.map(n => n.id));
    graphErrors.push('Все узлы кроме триггера должны иметь входящее соединение');
  }

  if (!isConnected(nodes, edges)) {
    graphErrors.push('Граф должен быть связным');
  }

  return { invalidConfigNodeIds, disconnectedNodeIds, graphErrors };
};