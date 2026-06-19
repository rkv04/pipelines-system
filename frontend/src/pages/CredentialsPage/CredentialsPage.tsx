import { Button, Center, Flex, Group, Loader, Paper, Stack, Text, Title } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useCredentials } from "../../features/credentials/hooks/useCredentials";
import type { CredentialListItem } from "../../features/credentials/types/credential.types";
import CredentialModal from "../../features/credentials/components/CredentialModal";
import CredentialsTable from "../../features/credentials/components/CredentialsTable";
import { useDeleteCredential } from "../../features/credentials/hooks/useDeleteCredential";
import { AppModals } from "../../shared/lib/modals";
import { useState } from "react";


const getDeleteConfirmationMessage = (name: string) =>
  `Вы действительно хотите удалить учётные данные «${name}»? Это действие нельзя отменить.`;

const CredentialsPage = () => {
  const [modalOpened, { open: openModal, close: closeModal }] = useDisclosure();
  const [selectedItem, setSelectedItem] = useState<CredentialListItem | undefined>();

  const { data: credentials, isLoading, isError } = useCredentials();
  const { mutate: deleteCredential } = useDeleteCredential();

  const handleDelete = (item: CredentialListItem) => {
    AppModals.confirmDeleteModal({
      message: getDeleteConfirmationMessage(item.name),
      onConfirm: () => deleteCredential(item.id)
    });
  };

  const handleCreate = () => {
    setSelectedItem(undefined);
    openModal();
  };

  const handleEdit = (item: CredentialListItem) => {
    setSelectedItem(item);
    openModal();
  };

  const handleClose = () => {
    closeModal();
  };

  const renderContent = () => {
    if (isLoading) return <Center py="xl"><Loader type="dots" /></Center>;
    if (isError) return <Text c="red" ta="center">Ошибка загрузки</Text>;
    if (!credentials?.length) return <Text ta="center" c="dimmed">У вас пока нет добавленных учётных данных</Text>;

    return (
      <CredentialsTable
        data={credentials}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    );
  };

  return (
    <Stack p="md">
      <Group justify="space-between">
        <Title order={3}>Учётные данные</Title>
        <Button onClick={handleCreate}>Добавить</Button>
      </Group>

      {renderContent()}

      <CredentialModal opened={modalOpened} onClose={handleClose} item={selectedItem} />

    </Stack>
  );
};

export default CredentialsPage;