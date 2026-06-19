import { Group, Paper, Text, UnstyledButton } from "@mantine/core";
import { IconClock, IconCode, IconDatabaseExport, IconDatabaseImport, IconGitBranch, IconHandStop, IconMail, IconWorldWww } from "@tabler/icons-react";
import { NODE_REGISTRY } from "./nodes";

interface Props {
  type: string;
};

export const NodePreview = ({ type }: Props) => {
  const config = NODE_REGISTRY[type as keyof typeof NODE_REGISTRY];

  const onDragStart = (event: React.DragEvent) => {
    event.dataTransfer.setData('nodeType', type);
    event.dataTransfer.effectAllowed = 'move';
  };

  if (!config) return null;

  const { label, icon: Icon } = config;

  return (
    <Paper
      withBorder
      p="sm"
      draggable
      onDragStart={onDragStart}
      style={{
        cursor: 'grab',
        userSelect: 'none',
      }}
    >
      <Group gap="sm">
        <Icon size={18} />
        <Text size="sm" fw={500}>{label}</Text>
      </Group>
    </Paper>
  );
};