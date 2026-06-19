import { useForm } from "@mantine/form";
import type { StorageFormValues } from "../types/storage.types";
import { useCreateStorage } from "../hooks/useCreateStorage";
import { zodResolver } from "../../../shared/lib/zodResolver";
import { storageFormValuesSchema } from "../types/storage.schemas";
import { Button, Group, Modal, Stack } from "@mantine/core";
import { StorageFormFields } from "./StorageFormFields";


interface Props {
  onClose: () => void;
}

export const StorageCreateForm = ({ onClose }: Props) => {
  const { mutate: createStorage, isPending } = useCreateStorage();

  const form = useForm<StorageFormValues>({
    initialValues: { name: '', description: '', maxRecords: undefined },
    validate: zodResolver(storageFormValuesSchema),
  });

  const handleSubmit = (values: StorageFormValues) => {
    createStorage(values, {
      onSuccess: () => { onClose(); form.reset(); }
    });
  };

  const handleClose = () => { onClose(); form.reset(); };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack gap="md">
        <StorageFormFields form={form} />
        <Group justify="flex-end">
          <Button variant="default" onClick={handleClose}>Отмена</Button>
          <Button type="submit" loading={isPending}>Создать</Button>
        </Group>
      </Stack>
    </form>
  );
};