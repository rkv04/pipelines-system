import { Group, Paper, Text } from "@mantine/core";
import { IconDatabaseImport } from "@tabler/icons-react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import React from "react";
import { NodeWrapper } from "../Base/NodeWrapper";


export const StorageWriteNode = React.memo(({ selected, data }: NodeProps) => (
  <NodeWrapper selected={selected} isError={!!data.isError} width={145}>
    <Handle type="target" position={Position.Left} id="data" />
    <IconDatabaseImport size={14} color="var(--mantine-color-dimmed)" />
    <Text size="xs" fw={500}>Storage Write</Text>
    <Handle type="source" position={Position.Right} id="data" />
  </NodeWrapper>
));