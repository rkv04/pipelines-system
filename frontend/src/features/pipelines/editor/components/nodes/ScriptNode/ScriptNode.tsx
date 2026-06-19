import { Group, Paper, Text } from "@mantine/core";
import { IconCode } from "@tabler/icons-react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import React from "react";
import { NodeWrapper } from "../Base/NodeWrapper";


export const ScriptNode = React.memo(({ selected, data }: NodeProps) => (
  <NodeWrapper selected={selected} isError={!!data.isError}>
    <Handle type="target" position={Position.Left} id="data" />
    <IconCode size={14} color="var(--mantine-color-dimmed)" />
    <Text size="xs" fw={500}>Script</Text>
    <Handle type="source" position={Position.Right} id="data" />
  </NodeWrapper>
));