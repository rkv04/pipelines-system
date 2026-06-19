import { Flex } from '@mantine/core';
import { ReactFlowProvider } from '@xyflow/react';
import { Outlet } from 'react-router-dom';

const PipelineEditorLayout = () => {
  return (
    <ReactFlowProvider>
      <Outlet />
    </ReactFlowProvider>
  );
};

export default PipelineEditorLayout;