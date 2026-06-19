import type { StorageListItem } from "../types/storage.types";
import { Modal } from "@mantine/core";
import { StorageUpdateForm } from "./StorageUpdateForm";
import { StorageCreateForm } from "./StorageCreateForm";


interface StorageModalProps {
  opened: boolean;
  onClose: () => void;
  item?: StorageListItem;
};

export const StorageModal = ({ opened, onClose, item }: StorageModalProps) => {
  const isEditMode = !!item;

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={isEditMode ? 'Изменение параметров хранилища' : 'Создание хранилища'}
      yOffset="15vh"
      overlayProps={{
        backgroundOpacity: 0.45,
        blur: 4,
      }}
    >
      {isEditMode
        ? <StorageUpdateForm onClose={onClose} item={item} />
        : <StorageCreateForm onClose={onClose} />
      }
    </Modal>
  );
};