import { Group, Paper, Text } from "@mantine/core";
import { IconGitBranch } from "@tabler/icons-react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import React from "react";
import { NodeWrapper } from "../Base/NodeWrapper";


export const ConditionNode = React.memo(({ selected, data }: NodeProps) => (
  <NodeWrapper selected={selected} isError={!!data.isError} width={140}>
    <Handle type="target" position={Position.Left} id="data" />
    <IconGitBranch size={14} color="var(--mantine-color-dimmed)" />
    <Text size="xs" fw={500}>Condition</Text>
    <Handle type="source" position={Position.Right} id="true" style={{ top: '30%' }} />
    <Handle type="source" position={Position.Right} id="false" style={{ top: '70%' }} />
    <Text size="xs" c="dimmed" style={{ position: 'absolute', right: 10, top: '18%' }}>true</Text>
    <Text size="xs" c="dimmed" style={{ position: 'absolute', right: 10, top: '60%' }}>false</Text>
  </NodeWrapper>
));