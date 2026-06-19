import { ActionIcon, Badge, Center, Divider, Group, Loader, Pagination, Paper, ScrollArea, Stack, Text } from "@mantine/core";
import { IconInfoCircle, IconRefresh, IconX } from "@tabler/icons-react";
import { usePipelineEditorStore } from "../store/pipeline-editor.store";
import { useState } from "react";
import { usePipelineRuns } from "../../hooks/usePipelineRuns";


const LogsPanel = () => {
  const pipelineId = usePipelineEditorStore((s) => s.pipelineId);
  const setSelectedRunId = usePipelineEditorStore((s) => s.setSelectedRunId);
  const setRightPanelView = usePipelineEditorStore((s) => s.setRightPanelView);

  const [page, setPage] = useState(1);

  const { data, isLoading, isError, refetch, isFetching } = usePipelineRuns(pipelineId!, page);
  const totalPages = data ? Math.ceil(data.total / 20) : 1;

  const handleViewDetails = (runId: string) => {
    setSelectedRunId(runId);
    setRightPanelView('run-details');
  };

  const handleClose = () => {
    setRightPanelView(null);
  };

  return (
    <>
      <Group px="md" py="sm" justify="space-between">
        <Text fw={500}>Запуски</Text>
        <Group gap="xs">
          <ActionIcon
            variant="subtle"
            onClick={() => refetch()}
            loading={isFetching && !isLoading}
          >
            <IconRefresh size={16} />
          </ActionIcon>
          <ActionIcon variant="subtle" onClick={handleClose}>
            <IconX size={16} />
          </ActionIcon>
        </Group>
      </Group>

      <Divider />

      <ScrollArea flex={1}>
        <Stack gap={0} p="sm">
          {isLoading && (
            <Center py="xl">
              <Loader type="dots" />
            </Center>
          )}

          {isError && (
            <Text size="sm" c="red" ta="center" py="xl">
              Не удалось загрузить запуски
            </Text>
          )}

          {data?.data.length === 0 && (
            <Text size="sm" c="dimmed" ta="center" py="xl">
              Запусков ещё нет
            </Text>
          )}
          {data?.data.map((run) => (
            <Paper key={run.id} withBorder p="sm" radius="sm">
              <Group justify="space-between" align="center">
                <Group gap="md">
                  <Badge
                    color={run.status === 'success' ? 'green' : 'red'}
                    variant="light"
                    radius="sm"
                  >
                    {run.status === 'success' ? 'Успешно' : 'Ошибка'}
                  </Badge>
                  {run.status === 'failed' && (
                    <ActionIcon variant="subtle" color="red" onClick={() => handleViewDetails(run.id)}>
                      <IconInfoCircle size={16} />
                    </ActionIcon>
                  )}
                </Group>
                <Text size="sm">{new Date(run.runAt).toLocaleString('ru-RU')}</Text>
              </Group>
            </Paper>
          ))}
        </Stack>
      </ScrollArea>

      {totalPages > 1 && (
        <>
          <Divider />
          <Center p="sm">
            <Pagination size="sm" total={totalPages} value={page} onChange={setPage} />
          </Center>
        </>
      )}
    </>
  );
};

export default LogsPanel;