import { ActionIcon, Button, Group, Text } from "@mantine/core";
import { IconArrowLeft, IconHistory, IconPlayerPlay } from "@tabler/icons-react";
import React from "react";


interface Props {
  pipelineName: string;
  isEditing: boolean;
  isValid: boolean;
  onBack: () => void;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
  onRun: () => void;
  onShowLogs: () => void;
};

const PipelineEditorToolbar = React.memo((props: Props) => {
  return (
    <Group
      px="md"
      h={60}
      justify="space-between"
      bg="dark.6"
    >
      <Group>
        <ActionIcon variant="subtle" color="white" onClick={props.onBack}>
          <IconArrowLeft />
        </ActionIcon>
        <Text fw={500} c="white">{props.pipelineName}</Text>
      </Group>

      <Group>
        {props.isEditing ? (
          <>
            <Button variant="white" color="dark" onClick={props.onSave}>Сохранить</Button>
            <Button variant="white" color="dark" onClick={props.onCancel}>Отмена</Button>
          </>
        ) : (
          <Button variant="white" color="dark" onClick={props.onEdit}>Редактировать</Button>
        )}

        <Button
          variant="white"
          color="dark"
          leftSection={<IconHistory size={16} />}
          onClick={props.onShowLogs}
          disabled={props.isEditing}
        >
          Запуски
        </Button>

        <Button
          variant="white"
          color="dark"
          leftSection={<IconPlayerPlay size={16} />}
          disabled={!props.isValid || props.isEditing}
          onClick={props.onRun}
        >
          Запустить
        </Button>
      </Group>
    </Group>
  );
});

export default PipelineEditorToolbar;