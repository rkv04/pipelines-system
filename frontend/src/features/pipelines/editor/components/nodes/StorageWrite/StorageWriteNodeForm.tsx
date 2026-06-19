import { useForm } from "@mantine/form";
import { zodResolver } from "../../../../../../shared/lib/zodResolver";
import { Select, Stack, Text, Textarea, TextInput } from "@mantine/core";
import { storageWriteNodeConfigSchema, storageWriteNodeFormSchema, type StorageWriteNodeConfig, type StorageWriteNodeFormValues } from "./storage-write.schema";
import { useStorages } from "../../../../../storages";


interface Props {
  initialValues: StorageWriteNodeConfig;
  isEditing: boolean;
  onSubmit: (config: StorageWriteNodeConfig) => void;
}

export const StorageWriteNodeConfigForm = ({ initialValues, isEditing, onSubmit }: Props) => {

  const { data: storages, isLoading } = useStorages();
  const selectData = storages?.map(s => ({ value: s.id, label: s.name })) ?? [];

  const form = useForm({
    initialValues: {
      data: JSON.stringify(initialValues.data, null, 2) ?? '',
      storageId: initialValues.storageId ?? ''
    },
    validate: zodResolver(storageWriteNodeFormSchema)
  });

  const handleSubmit = (formValues: StorageWriteNodeFormValues) => {
    onSubmit({
      data: JSON.parse(formValues.data),
      storageId: formValues.storageId
    });
  };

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
        <Textarea
          label="Данные для записи (JSON)"
          placeholder='{"temp": "{{payload.temp}}"}'
          autosize
          minRows={3}
          readOnly={!isEditing}
          spellCheck={false}
          withAsterisk
          styles={{
            input: {
              fontFamily: 'var(--mantine-font-family-monospace)',
              fontSize: 12
            }
          }}
          {...form.getInputProps('data')}
        />
      </Stack>
    </form>
  );
};