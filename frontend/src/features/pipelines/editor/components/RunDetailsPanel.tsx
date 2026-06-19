import { ActionIcon, Center, Divider, Group, Loader, Paper, ScrollArea, Stack, Text } from "@mantine/core";
import { useGetNodeErrors } from "../../hooks/useGetNodeErrors";
import { usePipelineEditorStore } from "../store/pipeline-editor.store";
import { IconArrowLeft } from "@tabler/icons-react";
import { useEffect } from "react";


export const RunDetailsPanel = () => {
  const pipelineId = usePipelineEditorStore((s) => s.pipelineId);
  const selectedRunId = usePipelineEditorStore((s) => s.selectedRunId);
  const setRightPanelView = usePipelineEditorStore((s) => s.setRightPanelView);
  const markNodesAsError = usePipelineEditorStore((s) => s.markNodesAsError);
  const clearNodeErrors = usePipelineEditorStore((s) => s.clearNodeErrors);

  const { data, isLoading } = useGetNodeErrors(pipelineId!, selectedRunId!);

  useEffect(() => {
    if (!data) return;
    markNodesAsError(data.map((e) => e.nodeId));
    return () => clearNodeErrors();
  }, [data]);

  return (
    <>
      <Group px="md" py="sm">
        <ActionIcon variant="subtle" onClick={() => setRightPanelView('logs')}>
          <IconArrowLeft size={16} />
        </ActionIcon>
        <Text fw={500}>Детали ошибки</Text>
      </Group>

      <Divider />

      {data?.length === 0 && (
        <Text size="sm" c="dimmed" ta="center" py="xl">
          Детали недоступны — узлы были удалены
        </Text>
      )}

      <ScrollArea flex={1}>
        <Stack p="md" gap="md">
          {isLoading && <Center py="xl"><Loader size="sm" /></Center>}

          {data?.map((nodeError) => (
            <Stack key={nodeError.nodeId} gap="xs">
              <Text size="sm">Ошибка:</Text>

              <Paper withBorder p="sm" radius="sm">
                <Text size="sm" c="red">{nodeError.error}</Text>
              </Paper>

              <Text size="sm">Входные данные:</Text>
              <Paper withBorder p="sm" radius="sm">
                <ScrollArea>
                  <Text
                    size="xs"
                    ff="monospace"
                    style={{ whiteSpace: 'pre' }}
                  >
                    {JSON.stringify(nodeError.inputSnapshot, null, 2)}
                  </Text>
                </ScrollArea>
              </Paper>
            </Stack>
          ))}
        </Stack>
      </ScrollArea>
    </>
  );
};