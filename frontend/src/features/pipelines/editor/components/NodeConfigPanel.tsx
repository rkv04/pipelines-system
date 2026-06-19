import { ActionIcon, Button, Divider, Group, Paper, Stack, Text } from "@mantine/core";
import { IconX } from "@tabler/icons-react";
import { usePipelineEditorStore } from "../store/pipeline-editor.store";
import React from "react";
import { NODE_REGISTRY } from "./nodes";


const NodeConfigPanel = React.memo(() => {
  const isEditing = usePipelineEditorStore((s) => s.isEditing);

  const selectedNode = usePipelineEditorStore((s) =>
    s.nodes.find((n) => n.id === s.selectedNodeId) ?? null
  );

  const updateNodeConfig = usePipelineEditorStore((s) => s.updateNodeConfig);
  const setRightPanelView = usePipelineEditorStore((s) => s.setRightPanelView);

  if (!selectedNode) {
    setRightPanelView(null);
    return;
  };

  const nodeConfig = NODE_REGISTRY[selectedNode.type as keyof typeof NODE_REGISTRY];
  const isEditableNode = !!nodeConfig.configForm;
  const ConfigForm = nodeConfig.configForm as React.FC<any>;

  const handleSubmit = (formValues: any) => {
    updateNodeConfig(selectedNode.id, formValues);
    setRightPanelView(null);
  };

  const handleClose = () => {
    setRightPanelView(null);
  };

  return (
    <>
      <Group
        px="md"
        py="sm"
        justify="space-between"
      >
        <Text fw={500}>
          {isEditing ? 'Изменение параметров узла' : 'Просмотр конфигурации узла'}
        </Text>
        <ActionIcon variant="subtle" onClick={handleClose}>
          <IconX size={16} />
        </ActionIcon>
      </Group>

      <Divider />

      {nodeConfig.description && (
        <Text size="sm" c="dimmed" px="md" pt="md" style={{ whiteSpace: 'pre-line' }}>
          {nodeConfig.description}
        </Text>
      )}

      <Stack gap="md" p="md" style={{ flex: 1, overflowY: 'auto' }}>
        {isEditableNode
          ? <ConfigForm
            initialValues={selectedNode.data.config}
            isEditing={isEditing}
            onSubmit={handleSubmit}
          />
          : <Text>У этого узла нет настроек</Text>
        }
      </Stack>

      {isEditableNode && (
        <Group p="md" justify="flex-end" style={{ borderTop: '1px solid var(--mantine-color-gray-3)' }}>
          <Button variant="default" onClick={handleClose}>Отмена</Button>
          <Button type="submit" form="node-config-form" disabled={!isEditing}>Сохранить</Button>
        </Group>
      )}
    </>
  );
});

export default NodeConfigPanel;