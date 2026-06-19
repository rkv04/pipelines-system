import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  type Connection,
  type Edge,
  type Node,
  type OnEdgesChange,
  type OnNodesChange
} from '@xyflow/react';

import { create } from 'zustand'


type RightPanelView = 'node-config' | 'logs' | 'run-details' | null;

const initialState = {
  nodes: [] as Node[],
  edges: [] as Edge[],
  isEditing: false,
  selectedNodeId: null as string | null,
  rightPanelView: null as RightPanelView,
  pipelineId: null as string | null,
  selectedRunId: null as string | null,
  savedNodes: null as Node[] | null,
  savedEdges: null as Edge[] | null,
};

interface PipelineEditorStore {
  nodes: Node[];
  edges: Edge[];
  isEditing: boolean;
  selectedNodeId: string | null;
  pipelineId: string | null;
  selectedRunId: string | null;
  savedNodes: Node[] | null;
  savedEdges: Edge[] | null;

  rightPanelView: RightPanelView;
  setRightPanelView: (view: RightPanelView) => void;

  setNodes: (updater: Node[] | ((nodes: Node[]) => Node[])) => void;
  setEdges: (edges: Edge[]) => void;
  setInitialData: (nodes: Node[], edges: Edge[]) => void;

  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  onConnect: (connection: Connection) => void;
  setSelectedNodeId: (nodeId: string | null) => void;
  setPipelineId: (pipelineId: string | null) => void;
  setSelectedRunId: (runId: string | null) => void;
  deselectAll: () => void;
  setIsEditing: (value: boolean) => void;
  updateNodeConfig: (id: string, config: Record<string, unknown>) => void;

  hasUnsavedChanges: () => boolean;
  restoreSnapshot: () => void;

  isPipelineEmpty: () => boolean;

  markNodesAsError: (nodeIds: string[]) => void;
  clearNodeErrors: () => void;

  pipelineEditorStoreReset: () => void;
};

export const usePipelineEditorStore = create<PipelineEditorStore>((set, get) => ({
  ...initialState,

  setRightPanelView: (view) => set({ rightPanelView: view }),

  setNodes: (updater) => set((state) => ({
    nodes: typeof updater === 'function' ? updater(state.nodes) : updater,
  })),

  setEdges: (edges) => set({ edges }),

  setInitialData: (nodes, edges) => {
    const nodesCopy = JSON.parse(JSON.stringify(nodes));
    const edgesCopy = JSON.parse(JSON.stringify(edges));

    set({
      nodes: nodesCopy,
      edges: edgesCopy,
      savedNodes: nodesCopy,
      savedEdges: edgesCopy,
      isEditing: false,
    });
  },

  onNodesChange: (changes) =>
    set((state) => ({ nodes: applyNodeChanges(changes, state.nodes) })),

  onEdgesChange: (changes) =>
    set((state) => ({ edges: applyEdgeChanges(changes, state.edges) })),

  onConnect: (connection) =>
    set((state) => ({ edges: addEdge(connection, state.edges) })),

  setSelectedNodeId: (nodeId) => set({ selectedNodeId: nodeId }),

  setPipelineId: (pipelineId) => set({ pipelineId }),

  setSelectedRunId: (runId) => set({ selectedRunId: runId }),

  setIsEditing: (value) => {
    if (value) {
      const { nodes, edges } = get();
      set({ isEditing: true, savedNodes: nodes, savedEdges: edges });
    } else {
      set({ isEditing: false, savedNodes: null, savedEdges: null });
    }
  },

  updateNodeConfig: (id: string, config: Record<string, unknown>) => set((state) => ({
    nodes: state.nodes.map((n) => n.id === id
      ? { ...n, data: { ...n.data, config, isError: false } }
      : n
    )
  })),

  deselectAll: () => set((state) => ({
    nodes: state.nodes.map((node) => ({ ...node, selected: false })),
    edges: state.edges.map((edge) => ({ ...edge, selected: false })),
    selectedNodeId: null,
  })),

  hasUnsavedChanges: () => {
    const { nodes, edges, savedNodes, savedEdges } = get();

    if (!savedNodes || !savedEdges) return false;

    const simplifyNode = (n: Node) => ({
      id: n.id,
      type: n.type,
      config: n.data.config,
      position: n.position,
    });

    const simplifyEdge = (e: Edge) => ({
      id: e.id,
      source: e.source,
      target: e.target,
      data: e.data,
    });

    const currentNodes = nodes.map(simplifyNode);
    const snapshotNodes = savedNodes.map(simplifyNode);

    const currentEdges = edges.map(simplifyEdge);
    const snapshotEdges = savedEdges.map(simplifyEdge);

    return (
      JSON.stringify(currentNodes) !== JSON.stringify(snapshotNodes) ||
      JSON.stringify(currentEdges) !== JSON.stringify(snapshotEdges)
    );
  },

  restoreSnapshot: () => set((state) => ({
    nodes: state.savedNodes ?? state.nodes,
    edges: state.savedEdges ?? state.edges,
    isEditing: false,
    savedNodes: null,
    savedEdges: null,
    selectedNodeId: null,
  })),

  isPipelineEmpty: () => get().nodes.length === 0,

  markNodesAsError: (nodeIds) => set((state) => ({
    nodes: state.nodes.map((node) => ({
      ...node,
      data: { ...node.data, isError: nodeIds.includes(node.id) },
    })),
  })),

  clearNodeErrors: () => set((state) => ({
    nodes: state.nodes.map((node) => ({
      ...node,
      data: { ...node.data, isError: false },
    })),
  })),

  pipelineEditorStoreReset: () => set(initialState)
}));