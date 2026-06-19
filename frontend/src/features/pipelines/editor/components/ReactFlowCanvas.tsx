import { v7 as uuidv7 } from 'uuid';

import {
  ReactFlow,
  Background,
  BackgroundVariant,
  useReactFlow,
  type Node,
  MarkerType,
  type Edge,
  type Connection,
  useNodesInitialized,
} from '@xyflow/react';

import { nodeTypes } from './nodes';
import React, { useCallback, useEffect } from 'react';
import { usePipelineEditorStore } from '../store/pipeline-editor.store';
import { notify } from '../../../../shared/lib/notifications';
import { hasCycle } from '../../lib/validatePipeline';
import { useParams } from 'react-router-dom';


const defaultEdgeOptions = {
  style: {
    strokeWidth: 2,
    stroke: "var(--mantine-color-dark-2)",
  },
  markerEnd: {
    type: MarkerType.ArrowClosed,
    color: "var(--mantine-color-dark-2)",
  },
};

const ReactFlowCanvas = React.memo(() => {
  const { screenToFlowPosition, fitView } = useReactFlow();

  const { id: pipelineId } = useParams();
  const nodes = usePipelineEditorStore((s) => s.nodes);
  const edges = usePipelineEditorStore((s) => s.edges);
  const isEditing = usePipelineEditorStore((s) => s.isEditing);

  const onNodesChange = usePipelineEditorStore((s) => s.onNodesChange);
  const onEdgesChange = usePipelineEditorStore((s) => s.onEdgesChange);
  const setNodes = usePipelineEditorStore((s) => s.setNodes);
  const setSelectedNodeId = usePipelineEditorStore((s) => s.setSelectedNodeId);
  const setRightPanelView = usePipelineEditorStore((s) => s.setRightPanelView);

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();

    const nodeType = e.dataTransfer.getData('nodeType');
    if (!nodeType) return;

    const position = screenToFlowPosition({
      x: e.clientX - 80,
      y: e.clientY - 32
    });

    const newNode = {
      id: uuidv7(),
      type: nodeType,
      position,
      data: {
        config: {}
      }
    };

    setNodes([...nodes, newNode]);
  };

  const onNodeClick = useCallback((_: any, node: Node) => {
    setSelectedNodeId(node.id);
    setRightPanelView('node-config');
  }, [setSelectedNodeId, setRightPanelView]);

  const onPaneClick = useCallback(() => {
    setSelectedNodeId(null);
    setRightPanelView(null);
  }, [setSelectedNodeId, setRightPanelView]);

  const onConnect = (connection: Connection) => {
    if (!isEditing) return;

    const { edges, nodes, onConnect } = usePipelineEditorStore.getState();

    const portAlreadyConnected = edges.some(
      e => e.target === connection.target && e.targetHandle === connection.targetHandle
    );
    if (portAlreadyConnected) {
      notify.warn('Каждый входной порт может иметь только одно входящее соединение');
      return;
    }

    const newEdge: Edge = {
      id: `${connection.source}-${connection.target}`,
      source: connection.source!,
      target: connection.target!,
      sourceHandle: connection.sourceHandle,
      targetHandle: connection.targetHandle,
    };
    if (hasCycle(nodes, [...edges, newEdge])) {
      notify.warn('Граф не должен содержать циклов');
      return;
    }

    onConnect(connection);
  };

  const onBeforeDelete = async ({ nodes, edges }: { nodes: Node[], edges: Edge[] }) => {
    if (!isEditing) {
      return false;
    }
    return true;
  };

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      nodeTypes={nodeTypes}
      nodesDraggable={isEditing}
      nodesConnectable={isEditing}
      onBeforeDelete={onBeforeDelete}
      onNodeClick={onNodeClick}
      onPaneClick={onPaneClick}
      onDragOver={onDragOver}
      onDrop={onDrop}
      defaultEdgeOptions={defaultEdgeOptions}
      connectionRadius={40}
      deleteKeyCode={["Backspace", "Delete"]}
      style={{ background: '#f1f1f1' }}
    >
      <Background color="#000000" variant={BackgroundVariant.Dots} />
    </ReactFlow>
  );
});

export default ReactFlowCanvas;