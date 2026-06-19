import { Button, Group, Modal, Stack } from "@mantine/core";
import { ScriptFormFields } from "./ScriptFormFields";
import type { ScriptFormValues, ScriptListItem } from "../types/scripts.types";
import { useEffect } from "react";
import { useUpdateScript } from "../hooks/useUpdateScript";
import { useGetScript } from "../hooks/useGetScript";
import { useForm } from "@mantine/form";


interface Props {
  onClose: () => void;
  item: ScriptListItem;
}

const ScriptUpdateForm = ({ onClose, item }: Props) => {
  const { mutate: updateScript, isPending: isUpdating } = useUpdateScript();
  const { data: scriptDetails } = useGetScript(item.id);

  const form = useForm<ScriptFormValues>({
    initialValues: { name: '', runtimeId: '', file: null },
    validate: {
      name: (v: string) => v.trim() ? null : 'Введите название',
      runtimeId: (v: string) => v.trim() ? null : 'Выберите тип файла',
    },
  });

  useEffect(() => {
    if (scriptDetails) {
      form.setInitialValues({
        name: scriptDetails.name ?? '',
        runtimeId: scriptDetails.runtimeId ?? '',
        file: null
      });
      form.reset();
    }
  }, [scriptDetails]);

  const handleSubmit = (values: ScriptFormValues) => {
    updateScript({ id: item.id, ...values }, {
      onSuccess: () => { onClose(); form.reset(); }
    });
  };

  const handleClose = () => { onClose(); form.reset(); };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack gap="md">
        <ScriptFormFields form={form} isEditMode={true}/>
        <Group justify="flex-end">
          <Button variant="default" onClick={handleClose}>Отмена</Button>
          <Button type="submit" loading={isUpdating}>Сохранить</Button>
        </Group>
      </Stack>
    </form>
  );
};

export default ScriptUpdateForm;