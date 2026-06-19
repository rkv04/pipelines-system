import { useForm } from "@mantine/form";
import { DatePickerInput, DateTimePicker } from '@mantine/dates';
import dayjs from 'dayjs';
import { useStorages } from "../../../../../storages";
import { storageReadNodeFormSchema, type StorageReadFormValues, type StorageReadNodeConfig } from "./storage-read.schema";
import { zodResolver } from "../../../../../../shared/lib/zodResolver";
import { NumberInput, SegmentedControl, Select, Stack, Text, TextInput } from "@mantine/core";
import { mapFormToConfig } from "./storage-read.mappers";


interface Props {
  initialValues: StorageReadNodeConfig;
  isEditing: boolean;
  onSubmit: (config: StorageReadNodeConfig) => void;
}

const MODE_DATA = [
  { value: 'all', label: 'Все записи' },
  { value: 'latest', label: 'Последняя запись' },
  { value: 'lastN', label: 'Последние N записей' },
  { value: 'unprocessed', label: 'Необработанные записи' },
  { value: 'lookback', label: 'За период (с текущего момента)' }
];

const SORT_ORDER_DATA = [
  { value: 'desc', label: 'Сначала новые' },
  { value: 'asc', label: 'Сначала старые' },
];

export const StorageReadNodeConfigForm = ({ initialValues, isEditing, onSubmit }: Props) => {
  const { data: storages, isLoading } = useStorages();

  const selectData = storages?.map(s => ({ value: s.id, label: s.name })) ?? [];

  const form = useForm({
    initialValues: {
      storageId: initialValues.storageId ?? '',
      mode: initialValues.mode ?? 'all',
      sortOrder: initialValues.sortOrder ?? 'desc',
      dateFrom: initialValues.dateFrom ?? null,
      dateTo: initialValues.dateTo ?? null,
      lookback: initialValues.lookback ?? undefined,
      outputField: initialValues.outputField ?? '',
      limit: initialValues.limit ?? undefined,
    },
    validate: zodResolver(storageReadNodeFormSchema),
  });

  const handleSubmit = (formValues: typeof form.values) => {
    onSubmit(mapFormToConfig(formValues as StorageReadFormValues));
  };

  const mode = form.values.mode;
  const showSortOrder = mode === 'all' || mode === 'lastN' || mode === 'unprocessed';
  const showDates = mode === 'all';
  const showLimit = mode === 'lastN';
  const showLookback = mode === 'lookback';

  return (
    <form id="node-config-form" onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <Select
          label="Хранилище"
          readOnly={!isEditing}
          disabled={isLoading}
          data={selectData}
          allowDeselect={false}
          withAsterisk
          {...form.getInputProps('storageId')}
        />

        <Stack gap={6}>
          <Select
            label="Режим"
            data={MODE_DATA}
            readOnly={!isEditing}
            allowDeselect={false}
            {...form.getInputProps('mode')}
          />
        </Stack>

        {showSortOrder && (
          <Select
            label="Сортировка"
            readOnly={!isEditing}
            data={SORT_ORDER_DATA}
            allowDeselect={false}
            {...form.getInputProps('sortOrder')}
          />
        )}

        {showDates && (
          <>
            <DateTimePicker
              label="От"
              placeholder="Выберите дату"
              readOnly={!isEditing}
              {...form.getInputProps('dateFrom')}
            />
            <DateTimePicker
              label="До"
              placeholder="Выберите дату"
              readOnly={!isEditing}
              clearable
              {...form.getInputProps('dateTo')}
            />
          </>
        )}

        {showLimit && (
          <NumberInput
            label="Количество записей"
            placeholder="10"
            min={1}
            readOnly={!isEditing}
            {...form.getInputProps('limit')}
          />
        )}

        {showLookback && (
          <Select
            label="Период"
            data={[
              { value: '1h', label: 'Последний час' },
              { value: '24h', label: 'Последние 24 часа' },
              { value: '7d', label: 'Последние 7 дней' },
              { value: '30d', label: 'Последние 30 дней' },
            ]}
            allowDeselect={false}
            readOnly={!isEditing}
            {...form.getInputProps('lookback')}
          />
        )}

        <TextInput
          label="Поле для результата"
          placeholder="По умолчанию данные будут сохранены в поле payload"
          readOnly={!isEditing}
          {...form.getInputProps('outputField')}
        />
      </Stack>
    </form>
  );
};