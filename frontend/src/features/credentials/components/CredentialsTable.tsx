import { ActionIcon, Button, Group, Table, Tooltip } from "@mantine/core";
import type { CredentialListItem } from "../types/credential.types";
import { IconEdit, IconTrash } from "@tabler/icons-react";
import { getCredentialTypeLabel } from "../lib/map-credential";


interface CredentialsTableProps {
  data: CredentialListItem[];
  onEdit: (item: CredentialListItem) => void;
  onDelete: (item: CredentialListItem) => void;
};

const dateOptions = {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit'
} as const;

const CredentialsTable = ({ data, onEdit, onDelete }: CredentialsTableProps) => {
  return (
    <Table striped>
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Название</Table.Th>
          <Table.Th>Тип</Table.Th>
          <Table.Th>Дата создания</Table.Th>
          <Table.Th>Действия</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {data.map(item => (
          <Table.Tr key={item.id}>
            <Table.Td>{item.name}</Table.Td>
            <Table.Td>{getCredentialTypeLabel(item.type)}</Table.Td>
            <Table.Td>{new Date(item.createdAt).toLocaleString('ru-RU', dateOptions)}</Table.Td>
            <Table.Td>
              <Group gap="xs">
                <Tooltip label="Изменить">
                  <ActionIcon variant="subtle" color="gray" onClick={() => onEdit(item)}>
                    <IconEdit size={16} />
                  </ActionIcon>
                </Tooltip>
                <Tooltip label="Удалить">
                  <ActionIcon variant="subtle" color="red" onClick={() => onDelete(item)}>
                    <IconTrash size={16} />
                  </ActionIcon>
                </Tooltip>
              </Group>
            </Table.Td>
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
};

export default CredentialsTable;