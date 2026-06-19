import { Button, Center, Group, Loader, Stack, Text, Title } from "@mantine/core";
import type { PipelineListItem } from "../../features/pipelines/types/pipeline.types";
import PipelinesTable from "../../features/pipelines/components/PipelinesTable";
import { usePipelines } from "../../features/pipelines/hooks/usePipelines";
import { useDeletePipeline } from "../../features/pipelines/hooks/useDeletePipeline";
import { AppModals } from "../../shared/lib/modals";
import { useDisclosure } from "@mantine/hooks";
import { useState } from "react";
import PipelineModal from "../../features/pipelines/components/PipelineModal";
import { useNavigate } from "react-router-dom";
import { useUpdatePipelineStatus } from "../../features/pipelines/hooks/useUpdatePipelineStatus";


const getDeleteConfirmationMessage = (name: string) =>
  `Вы действительно хотите удалить конвейер «${name}»? Это действие нельзя отменить.`;

const PipelinesPage = () => {
  const navigate = useNavigate();

  const { data: pipelines, isLoading, isError } = usePipelines();
  const { mutate: deletePipeline } = useDeletePipeline();
  const { mutate: updatePipelineStatus } = useUpdatePipelineStatus();

  const [modalOpened, { open: openModal, close: closeModal }] = useDisclosure();
  const [selectedItem, setSelectedItem] = useState<PipelineListItem | undefined>();

  const handleCreate = () => {
    setSelectedItem(undefined);
    openModal();
  };

  const handleEdit = (item: PipelineListItem) => {
    setSelectedItem(item);
    openModal();
  };

  const handleStatusChange = (item: PipelineListItem, active: boolean) => {
    updatePipelineStatus({ id: item.id, data: { active } });
  };

  const handleView = (item: PipelineListItem) => {
    navigate(`/pipelines/${item.id}`);
  };

  const handleClose = () => {
    closeModal();
  };

  const handleDelete = (item: PipelineListItem) => {
    AppModals.confirmDeleteModal({
      message: getDeleteConfirmationMessage(item.name),
      onConfirm: () => deletePipeline(item.id)
    });
  };

  const renderContent = () => {
    if (isLoading) return <Center py="xl"><Loader type="dots" /></Center>;
    if (isError) return <Text c="red" ta="center">Ошибка загрузки</Text>;
    if (!pipelines?.length) return <Text ta="center" c="dimmed">У вас пока нет созданных конвейеров</Text>;

    return (
      <PipelinesTable
        data={pipelines ?? []}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onView={handleView}
        onStatusChange={handleStatusChange}
      />
    );
  };

  return (
    <Stack p="md">
      <Group justify="space-between">
        <Title order={3}>Конвейеры</Title>
        <Button onClick={handleCreate}>Создать</Button>
      </Group>

      {renderContent()}

      <PipelineModal
        opened={modalOpened}
        onClose={handleClose}
        item={selectedItem}
      />

    </Stack>
  );
};

export default PipelinesPage;