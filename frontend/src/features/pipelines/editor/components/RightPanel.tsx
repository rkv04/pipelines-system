import { Paper } from "@mantine/core";
import { usePipelineEditorStore } from "../store/pipeline-editor.store";
import NodeConfigPanel from "./NodeConfigPanel";
import LogsPanel from "./LogsPanel";
import { RunDetailsPanel } from "./RunDetailsPanel";
import { useRef, useState } from "react";


export const RightPanel = () => {
  const rightPanelView = usePipelineEditorStore((s) => s.rightPanelView);
  const selectedNodeId = usePipelineEditorStore((s) => s.selectedNodeId);
  const [width, setWidth] = useState(500);
  const isResizing = useRef(false);

  const handleMouseDown = (e: React.MouseEvent) => {
    isResizing.current = true;
    e.preventDefault();

    const startX = e.clientX;
    const startWidth = width;

    const onMouseMove = (e: MouseEvent) => {
      if (!isResizing.current) return;
      const delta = startX - e.clientX;
      setWidth(Math.max(300, Math.min(900, startWidth + delta)));
    };

    const onMouseUp = () => {
      isResizing.current = false;
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  if (!rightPanelView) return null;

  return (
    <Paper
      shadow="md"
      style={{
        position: 'absolute',
        top: 12, right: 12, bottom: 12,
        width,
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        onMouseDown={handleMouseDown}
        style={{
          position: 'absolute',
          left: 0, top: 0, bottom: 0,
          width: 4,
          cursor: 'ew-resize',
          borderRadius: '4px 0 0 4px',
        }}
        onMouseEnter={e => (e.currentTarget.style.background = 'var(--mantine-color-gray-5)')}
        onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
      />

      {rightPanelView === 'node-config' && <NodeConfigPanel key={selectedNodeId} />}
      {rightPanelView === 'logs' && <LogsPanel />}
      {rightPanelView === 'run-details' && <RunDetailsPanel />}
    </Paper>
  );
};