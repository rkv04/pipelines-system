import { Group, Paper, Text } from "@mantine/core";
import { IconWorldWww } from "@tabler/icons-react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import React from "react";
import { NodeWrapper } from "../Base/NodeWrapper";


export const HttpRequestNode = React.memo(({ selected, data }: NodeProps) => (
  <NodeWrapper selected={selected} isError={!!data.isError}>
    <Handle type="target" position={Position.Left} id="data" />
    <IconWorldWww size={14} color="var(--mantine-color-dimmed)" />
    <Text size="xs" fw={500}>HTTP Request</Text>
    <Handle type="source" position={Position.Right} id="result" />
  </NodeWrapper>
));