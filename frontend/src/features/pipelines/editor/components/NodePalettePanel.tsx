import { Paper, Stack, Text } from "@mantine/core";
import { NodePreview } from "./NodePreview";
import React from "react";
import { NODE_REGISTRY } from "./nodes";

const NodePalettePanel = React.memo(() => (
  <Paper
    withBorder
    style={{
      position: 'absolute',
      top: 12,
      left: 12,
      bottom: 12,
      width: 210,
      zIndex: 10,
      overflowY: 'auto',
    }}
  >
    <Stack p="sm" gap="xs">
      <Text fw={500} size="xs" c="dimmed" tt="uppercase" px="xs">Узлы</Text>
      {Object.keys(NODE_REGISTRY).map((type) => (
        <NodePreview key={type} type={type} />
      ))}
    </Stack>
  </Paper>
));

export default NodePalettePanel;