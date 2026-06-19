import { Button, Center, Group, Loader, Stack, Text, Title } from "@mantine/core";
import StoragesTable from "../../features/storages/components/StoragesTable";
import { useStorages } from "../../features/storages/hooks/useStorages";
import type { StorageListItem } from "../../features/storages/types/storage.types";
import { useDisclosure } from "@mantine/hooks";
import { StorageModal } from "../../features/storages/components/StorageModal";
import { useState } from "react";
import { useDeleteStorage } from "../../features/storages/hooks/useDeleteStorage";
import { AppModals } from "../../shared/lib/modals";
import { useClearStorage } from "../../features/storages/hooks/useClearStorage";
import { useExportStorage } from "../../features/storages/hooks/useExportStorage";
import { StoragePreviewModal } from "../../features/storages/components/StoragePreviewModal";


const getDeleteConfirmationMessage = (name: string) =>
  `Вы действительно хотите удалить хранилище «${name}»? Это действие нельзя отменить.`;

const getClearStorageConfirmationMessage = (name: string) =>
  `Вы действительно хотите удалить все записи из хранилища «${name}»? Это действие нельзя отменить.`;

const StoragesPage = () => {
  const [modalOpened, { open: openModal, close: closeModal }] = useDisclosure();
  const [selectedItem, setSelectedItem] = useState<StorageListItem | undefined>();
  const { data: storages, isLoading, isError } = useStorages();

  const [previewOpened, { open: openPreview, close: closePreview }] = useDisclosure();
  const [previewItem, setPreviewItem] = useState<StorageListItem | undefined>();

  const { mutate: deleteStorage } = useDeleteStorage();
  const { mutate: clearStorage } = useClearStorage();
  const { mutate: exportStorage } = useExportStorage();

  const handleCreate = () => {
    setSelectedItem(undefined);
    openModal();
  };

  const handleEdit = (item: StorageListItem) => {
    setSelectedItem(item);
    openModal();
  };

  const handleClose = () => {
    closeModal();
  };

  const handleDelete = (item: StorageListItem) => {
    AppModals.confirmDeleteModal({
      message: getDeleteConfirmationMessage(item.name),
      onConfirm: () => deleteStorage(item.id)
    });
  };

  const handleClearStorage = (item: StorageListItem) => {
    AppModals.confirmDeleteModal({
      message: getClearStorageConfirmationMessage(item.name),
      onConfirm: () => clearStorage(item.id)
    });
  };

  const handleExport = (item: StorageListItem) => {
    exportStorage(item.id);
  }

  const handlePreview = (item: StorageListItem) => {
    setPreviewItem(item);
    openPreview();
  };

  const renderContent = () => {
    if (isLoading) return <Center py="xl"><Loader type="dots" /></Center>;
    if (isError) return <Text c="red" ta="center">Ошибка загрузки</Text>;
    if (!storages?.length) return <Text ta="center" c="dimmed">У вас пока нет созданных хранилищ</Text>;

    return (
      <StoragesTable
        data={storages ?? []}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onPreview={handlePreview}
        onExport={handleExport}
        onClearStorage={handleClearStorage}
      />
    );
  };


  return (
    <Stack p="md">
      <Group justify="space-between">
        <Title order={3}>Хранилища</Title>
        <Button onClick={handleCreate}>Создать</Button>
      </Group>

      {renderContent()}

      <StorageModal
        opened={modalOpened}
        onClose={handleClose}
        item={selectedItem}
      />

      <StoragePreviewModal
        opened={previewOpened}
        onClose={closePreview}
        item={previewItem}
      />

    </Stack>
  );
};

export default StoragesPage;