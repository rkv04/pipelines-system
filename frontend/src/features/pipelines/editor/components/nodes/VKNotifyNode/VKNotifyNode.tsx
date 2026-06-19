import { Text } from "@mantine/core";
import { IconBrandVk } from "@tabler/icons-react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import React from "react";
import { NodeWrapper } from "../Base/NodeWrapper";

export const VKNotifyNode = React.memo(({ selected, data }: NodeProps) => (
  <NodeWrapper selected={selected} isError={!!data.isError}>
    <Handle type="target" position={Position.Left} id="data" />
    <IconBrandVk size={14} color="var(--mantine-color-dimmed)" />
    <Text size="xs" fw={500}>VK Notify</Text>
    <Handle type="source" position={Position.Right} id="data" />
  </NodeWrapper>
));