import { ActionIcon, Badge, Group, Switch, Table, Tooltip } from "@mantine/core";
import type { PipelineListItem } from "../types/pipeline.types";
import { IconEdit, IconEye, IconTrash } from "@tabler/icons-react";


const STATUS_CONFIG: Record<string, { color: string; label: string }> = {
  success: { color: 'green', label: 'Успешно' },
  failed: { color: 'red', label: 'Ошибка' },
  null: { color: 'gray', label: 'Нет запусков' },
};

const StatusBadge = ({ status }: { status: string | null }) => {
  const key = status === null ? 'null' : status;
  const config = STATUS_CONFIG[key] || { color: 'gray', label: status || 'Неизвестно' };

  return (
    <Badge color={config.color} variant="light" radius="sm">
      {config.label}
    </Badge>
  );
};

const dateOptions = {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit'
} as const;

interface Props {
  data: PipelineListItem[];
  onEdit: (item: PipelineListItem) => void;
  onDelete: (item: PipelineListItem) => void;
  onView: (item: PipelineListItem) => void;
  onStatusChange: (id: PipelineListItem, active: boolean) => void;
};

const PipelinesTable = ({ data, onEdit, onDelete, onView, onStatusChange }: Props) => {
  return (
    <Table striped>
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Название</Table.Th>
          <Table.Th>Активность</Table.Th>
          <Table.Th>Статус последнего запуска</Table.Th>
          <Table.Th>Дата последнего запуска</Table.Th>
          <Table.Th>Дата следующего запуска</Table.Th>
          <Table.Th>Дата создания</Table.Th>
          <Table.Th>Действия</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {data.map(item => (
          <Table.Tr key={item.id}>
            <Table.Td>{item.name}</Table.Td>
            <Table.Td>
              <Switch
                checked={item.isActive}
                onChange={(event) => onStatusChange(item, event.currentTarget.checked)}
                size="md"
                color="teal"
                onLabel="ON"
                offLabel="OFF"
              />
            </Table.Td>
            <Table.Td>
              <StatusBadge status={item.lastStatus} />
            </Table.Td>
            <Table.Td>
              {item.lastRunAt
                ? new Date(item.lastRunAt).toLocaleString('ru-RU', dateOptions)
                : ''
              }
            </Table.Td>
            <Table.Td>
              {item.nextRunAt && item.isActive
                ? new Date(item.nextRunAt).toLocaleString('ru-RU', dateOptions)
                : ''
              }
            </Table.Td>
            <Table.Td>{new Date(item.createdAt).toLocaleString('ru-RU', dateOptions)}</Table.Td>
            <Table.Td>
              <Group gap="xs">
                <Tooltip label="Перейти к конвейеру">
                  <ActionIcon variant="subtle" color="gray" onClick={() => onView(item)}>
                    <IconEye size={16} />
                  </ActionIcon>
                </Tooltip>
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

export default PipelinesTable;