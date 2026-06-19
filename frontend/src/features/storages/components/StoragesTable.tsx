import { ActionIcon, Button, Group, Menu, Table, Tooltip } from "@mantine/core";
import { IconDotsVertical, IconEdit, IconTrash, IconDownload, IconEye, IconEraser } from '@tabler/icons-react';
import type { StorageListItem } from "../types/storage.types";


interface StoragesTableProps {
  data: StorageListItem[];
  onEdit: (item: StorageListItem) => void;
  onDelete: (item: StorageListItem) => void;
  onExport: (item: StorageListItem) => void;
  onPreview: (item: StorageListItem) => void;
  onClearStorage: (item: StorageListItem) => void;
};

const dateOptions = {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit'
} as const;

const StoragesTable = (props: StoragesTableProps) => {
  const {
    data,
    onEdit,
    onDelete,
    onExport,
    onPreview,
    onClearStorage
  } = props;

  return (
    <Table striped>
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Название</Table.Th>
          <Table.Th>Описание</Table.Th>
          <Table.Th>Дата создания</Table.Th>
          <Table.Th>Действия</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {data.map(item => (
          <Table.Tr key={item.id}>
            <Table.Td>{item.name}</Table.Td>
            <Table.Td>{item.description}</Table.Td>
            <Table.Td>{new Date(item.createdAt).toLocaleString('ru-RU', dateOptions)}</Table.Td>
            <Table.Td>

              <Tooltip label="Просмотр">
                <ActionIcon variant="subtle" color="gray" onClick={() => onPreview(item)}>
                  <IconEye size={16} />
                </ActionIcon>
              </Tooltip>

              <Tooltip label="Изменить">
                <ActionIcon variant="subtle" color="gray" onClick={() => onEdit(item)}>
                  <IconEdit size={16} />
                </ActionIcon>
              </Tooltip>

              <Tooltip label="Удалить все записи">
                <ActionIcon variant="subtle" color="red" onClick={() => onClearStorage(item)}>
                  <IconEraser size={16} />
                </ActionIcon>
              </Tooltip>

              <Tooltip label="Удалить хранилище">
                <ActionIcon variant="subtle" color="red" onClick={() => onDelete(item)}>
                  <IconTrash size={16} />
                </ActionIcon>
              </Tooltip>
            </Table.Td>
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
};

export default StoragesTable;