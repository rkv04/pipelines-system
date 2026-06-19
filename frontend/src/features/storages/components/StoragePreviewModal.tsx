import { useEffect, useState } from "react";
import type { StorageDataQueryParams, StorageListItem } from "../types/storage.types";
import { useGetStorageData } from "../hooks/useGetStorageData";
import { ActionIcon, Box, Button, Center, Code, Divider, Group, Loader, LoadingOverlay, Modal, NumberInput, Pagination, Paper, ScrollArea, SegmentedControl, Select, Stack, Text } from "@mantine/core";
import { DatePickerInput, DateTimePicker } from "@mantine/dates";
import { IconDatabaseSearch, IconFilter, IconTrash, IconX } from "@tabler/icons-react";
import { useDeleteStorageRecord } from "../hooks/useDeleteStorageRecord";
import { AppModals } from "../../../shared/lib/modals";


interface Props {
  opened: boolean;
  onClose: () => void;
  item?: StorageListItem;
};

const modalStyles = {
  inner: { alignItems: 'center' },
  content: { minWidth: 0, width: '100%' },
  body: {
    height: '80vh',
    display: 'flex',
    flexDirection: 'column',
    padding: 0,
    overflow: 'hidden'
  },
  header: { borderBottom: '1px solid #eee', padding: '16px 20px', margin: 0 }
} as const;

const ModalTitle = ({ name }: { name?: string }) => (
  <Group gap="xs">
    <IconDatabaseSearch size={20} stroke={1.5} />
    <Text fw={600}>Хранилище «{name}»</Text>
  </Group>
);

const FiltersSidebar = ({ filters, setFilters, onApply }: any) => (
  <Stack
    w={260}
    p="md"
    gap="md"
    bg="gray.0"
    style={{ borderRight: '1px solid #eee' }}
  >
    <Text size="xs" fw={700} c="dimmed" tt="uppercase">Фильтры</Text>
    <Stack gap="xs">
      <DateTimePicker
        label="От"
        placeholder="Выберите дату"
        size="sm"
        value={filters.dateFrom ? new Date(filters.dateFrom) : null}
        onChange={(v) =>
          setFilters((f: any) => ({
            ...f,
            dateFrom: v ? new Date(v).toISOString() : undefined,
          }))
        }
        clearable
      />
      <DateTimePicker
        label="До"
        placeholder="Выберите дату"
        size="sm"
        value={filters.dateTo ? new Date(filters.dateTo) : null}
        onChange={(v) =>
          setFilters((f: any) => ({
            ...f,
            dateTo: v ? new Date(v).toISOString() : undefined,
          }))
        }
        clearable
      />
      <Select
        label="Сортировка"
        size="sm"
        value={filters.sortOrder}
        onChange={(v) => setFilters((f: any) => ({ ...f, sortOrder: v }))}
        data={[
          { value: 'desc', label: 'Сначала новые' },
          { value: 'asc', label: 'Сначала старые' },
        ]}
      />
      <Button onClick={onApply} mt="xs" fullWidth>Применить</Button>
    </Stack>
  </Stack>
);

const DataRecord = ({ entry, onDelete }: { entry: any; onDelete: (id: string) => void }) => (
  <Paper withBorder radius="md" bg="gray.0" pos="relative" style={{ overflow: 'hidden' }}>
    <Box bg="white" px="md" py={6} style={{ borderBottom: '1px solid #eee' }}>
      <Group justify="space-between" align="center">
        <Text size="xs" fw={600} c="dark.6">
          {new Date(entry.createdAt).toLocaleString('ru-RU')}
        </Text>
        <ActionIcon
          variant="subtle"
          color="red"
          size="sm"
          onClick={() => onDelete(entry.id)}
        >
          <IconTrash size={14} stroke={1.5} />
        </ActionIcon>
      </Group>
    </Box>
    <Code block color="gray.0" style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
      {JSON.stringify(entry.data, null, 2)}
    </Code>
  </Paper>
);

const ContentState = ({ isLoading, isError, isEmpty }: any) => {
  if (isLoading) return <Center py={100}><Loader size="sm" type="dots" /></Center>;
  if (isError) return <Center py={100}><Text c="red" size="sm">Ошибка загрузки</Text></Center>;
  if (isEmpty) return <Center py={100}><Text c="dimmed" size="sm">Записей не найдено</Text></Center>;
  return null;
};

export const StoragePreviewModal = ({ opened, onClose, item }: Props) => {
  const [filters, setFilters] = useState<StorageDataQueryParams>({
    mode: 'lastN',
    sortOrder: 'desc',
    limit: 20,
    page: 1,
  });

  const [appliedFilters, setAppliedFilters] = useState(filters);
  const { data, isLoading, isError, isPlaceholderData } = useGetStorageData(item?.id, appliedFilters, opened);
  const { mutate: deleteStorageRecord } = useDeleteStorageRecord(item?.id || '');

  const totalPages = data ? Math.ceil(data.total / appliedFilters.limit) : 1;

  const handleApply = () => {
    setAppliedFilters({ ...filters, page: 1 });
  };

  const handleDeleteRecord = (recordId: string) => {
    AppModals.confirmDeleteModal({
      message: `Вы действительно хотите удалить запись? Это действие нельзя отменить.`,
      onConfirm: () => deleteStorageRecord(recordId)
    });
  };


  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={<ModalTitle name={item?.name} />}
      size="70vw"
      styles={modalStyles}
      overlayProps={{
        backgroundOpacity: 0.45,
        blur: 4,
      }}
    >
      <Group align="stretch" gap={0} h="100%" style={{ overflow: 'hidden' }}>

        <FiltersSidebar
          filters={filters}
          setFilters={setFilters}
          onApply={handleApply}
        />

        <Stack gap={0} flex={1} h="100%" pos="relative" style={{ overflow: 'hidden' }}>
          <LoadingOverlay visible={isPlaceholderData} overlayProps={{ blur: 1 }} />

          <ScrollArea flex={1}>
            <Box p="md">
              <ContentState
                isLoading={isLoading && !data}
                isError={isError}
                isEmpty={data?.records.length === 0}
              />

              <Stack gap="sm">
                {data?.records.map((entry, _) => (
                  <DataRecord
                    key={entry.id}
                    entry={entry}
                    onDelete={handleDeleteRecord}
                  />
                ))}
              </Stack>
            </Box>
          </ScrollArea>

          {totalPages > 1 && (
            <Paper p="xs" withBorder style={{ borderLeft: 0, borderRight: 0, borderBottom: 0 }}>
              <Center>
                <Pagination
                  size="sm"
                  radius="xl"
                  total={totalPages}
                  value={appliedFilters.page}
                  onChange={(p) => setAppliedFilters(f => ({ ...f, page: p }))}
                />
              </Center>
            </Paper>
          )}
        </Stack>
      </Group>
    </Modal>
  );
};