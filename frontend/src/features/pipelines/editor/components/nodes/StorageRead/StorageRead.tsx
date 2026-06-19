import { Group, Paper, Text } from "@mantine/core";
import { IconDatabaseExport } from "@tabler/icons-react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import React from "react";
import { NodeWrapper } from "../Base/NodeWrapper";

export const StorageReadNode = React.memo(({ selected, data }: NodeProps) => (
  <NodeWrapper selected={selected} isError={!!data.isError} width={140}>
    <Handle type="target" position={Position.Left} id="data" />
    <IconDatabaseExport size={14} color="var(--mantine-color-dimmed)" />
    <Text size="xs" fw={500}>Storage Read</Text>
    <Handle type="source" position={Position.Right} id="result" />
  </NodeWrapper>
));