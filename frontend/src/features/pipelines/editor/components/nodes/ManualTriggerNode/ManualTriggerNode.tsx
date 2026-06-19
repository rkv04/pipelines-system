import { Group, Paper, Text } from "@mantine/core";
import { IconDatabaseExport, IconHandStop } from "@tabler/icons-react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import React from "react";
import { NodeWrapper } from "../Base/NodeWrapper";


export const ManualTriggerNode = React.memo(({ selected, data }: NodeProps) => (
  <NodeWrapper selected={selected} isError={!!data.isError} width={140}>
    <IconHandStop size={14} color="var(--mantine-color-dimmed)" />
    <Text size="xs" fw={500}>Manual Trigger</Text>
    <Handle type="source" position={Position.Right} id="data" />
  </NodeWrapper>
));