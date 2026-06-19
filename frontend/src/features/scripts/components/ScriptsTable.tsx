import { ActionIcon, Button, Group, Menu, Table, Tooltip } from "@mantine/core";
import { IconDotsVertical, IconEdit, IconTrash, IconDownload, IconEye, IconEraser } from '@tabler/icons-react';
import type { ScriptListItem } from "../types/scripts.types";


interface ScriptsTableProps {
  data: ScriptListItem[];
  onEdit: (item: ScriptListItem) => void;
  onDelete: (item: ScriptListItem) => void;
  onDownload: (item: ScriptListItem) => void;
};

const dateOptions = {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit'
} as const;

const ScriptsTable = (props: ScriptsTableProps) => {
  const {
    data,
    onEdit,
    onDelete,
    onDownload
  } = props;

  return (
    <Table striped>
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Название</Table.Th>
          <Table.Th>Тип</Table.Th>
          <Table.Th>Файл</Table.Th>
          <Table.Th>Дата создания</Table.Th>
          <Table.Th>Действия</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {data.map(item => (
          <Table.Tr key={item.id}>
            <Table.Td>{item.name}</Table.Td>
            <Table.Td>{item.runtimeName}</Table.Td>
            <Table.Td>{item.displayFileName}</Table.Td>
            <Table.Td>{new Date(item.createdAt).toLocaleString('ru-RU', dateOptions)}</Table.Td>
            <Table.Td>

              <Tooltip label="Изменить">
                <ActionIcon variant="subtle" color="gray" onClick={() => onEdit(item)}>
                  <IconEdit size={16} />
                </ActionIcon>
              </Tooltip>

              <Tooltip label="Скачать">
                <ActionIcon variant="subtle" color="gray" onClick={() => onDownload(item)}>
                  <IconDownload size={16} />
                </ActionIcon>
              </Tooltip>

              <Tooltip label="Удалить">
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

export default ScriptsTable;