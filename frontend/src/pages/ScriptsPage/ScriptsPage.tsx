import { Button, Center, Group, Loader, Stack, Text, Title } from "@mantine/core";
import ScriptsTable from "../../features/scripts/components/ScriptsTable";
import type { ScriptListItem } from "../../features/scripts/types/scripts.types";
import { useScripts } from "../../features/scripts/hooks/useScripts";
import { useEffect, useState } from "react";
import { useDisclosure } from "@mantine/hooks";
import ScriptCreateModal from "../../features/scripts/components/ScriptCreateForm";
import { useDeleteScript } from "../../features/scripts/hooks/useDeleteScript";
import { AppModals } from "../../shared/lib/modals";
import ScriptModal from "../../features/scripts/components/ScriptModal";
import { useDownloadFile } from "../../features/scripts/hooks/useDownloadFile";


const getDeleteConfirmationMessage = (name: string) =>
  `Вы действительно хотите удалить скрипт «${name}»? Это действие нельзя отменить.`;

export const ScriptsPage = () => {

  const { data: scripts, isLoading, isError } = useScripts();
  const { mutate: deleteScript, isPending: isDeleting } = useDeleteScript();
  const { mutate: downloadFile, isPending: isDownloading } = useDownloadFile();

  const [modalOpened, { open: openModal, close: closeModal }] = useDisclosure();
  const [selectedItem, setSelectedItem] = useState<ScriptListItem | undefined>();

  const handleCreate = () => {
    setSelectedItem(undefined);
    openModal();
  };

  const handleEdit = (item: ScriptListItem) => {
    setSelectedItem(item);
    openModal();
  };

  const handleClose = () => {
    closeModal();
  };

  const handleDelete = (item: ScriptListItem) => {
    AppModals.confirmDeleteModal({
      message: getDeleteConfirmationMessage(item.name),
      onConfirm: () => deleteScript(item.id)
    });
  };

  const handleDownload = (item: ScriptListItem) => {
    downloadFile(item.id);
  };

  const renderContent = () => {
    if (isLoading) return <Center py="xl"><Loader type="dots" /></Center>;
    if (isError) return <Text c="red" ta="center">Ошибка загрузки</Text>;
    if (!scripts?.length) return <Text ta="center" c="dimmed">У вас пока нет добавленных скриптов</Text>;

    return (
      <ScriptsTable
        data={scripts ?? []}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onDownload={handleDownload}
      />
    );
  };

  return (
    <Stack p="md">
      <Group justify="space-between">
        <Title order={3}>Исполняемые файлы и скрипты</Title>
        <Button onClick={handleCreate}>Добавить</Button>
      </Group>

      {renderContent()}

      <ScriptModal
        opened={modalOpened}
        onClose={handleClose}
        item={selectedItem}
      />

    </Stack>
  );
};

export default ScriptsPage;