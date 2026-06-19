import { useForm } from "@mantine/form";
import { useGetStorage } from "../hooks/useGetStorage";
import { useUpdateStorage } from "../hooks/useUpdateStorage";
import type { StorageFormValues, StorageListItem } from "../types/storage.types";
import { zodResolver } from "../../../shared/lib/zodResolver";
import { storageFormValuesSchema } from "../types/storage.schemas";
import { useEffect } from "react";
import { Button, Group, Loader, LoadingOverlay, Modal, Stack } from "@mantine/core";
import { StorageFormFields } from "./StorageFormFields";


interface Props {
  onClose: () => void;
  item: StorageListItem;
}

export const StorageUpdateForm = ({ onClose, item }: Props) => {
  const { mutate: updateStorage, isPending } = useUpdateStorage();
  const { data: storageDetails, isLoading } = useGetStorage(item.id);

  const form = useForm<StorageFormValues>({
    initialValues: {
      name: '',
      description: '',
      maxRecords: undefined
    },
    validate: zodResolver(storageFormValuesSchema),
  });

  useEffect(() => {
    if (storageDetails) {
      form.setInitialValues({
        name: storageDetails.name ?? '',
        description: storageDetails.description ?? '',
        maxRecords: storageDetails.maxRecords ?? undefined,
      });
      form.reset();
    }
  }, [storageDetails]);

  const handleSubmit = (values: StorageFormValues) => {
    updateStorage({ id: item.id, ...values }, {
      onSuccess: () => { onClose(); form.reset(); }
    });
  };

  const handleClose = () => { onClose(); form.reset(); };

  if (isLoading) return <Loader />;

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack gap="md">
        <LoadingOverlay visible={isLoading} />
        <StorageFormFields form={form} />
        <Group justify="flex-end">
          <Button variant="default" onClick={handleClose}>Отмена</Button>
          <Button type="submit" loading={isPending}>Сохранить</Button>
        </Group>
      </Stack>
    </form>
  );
};