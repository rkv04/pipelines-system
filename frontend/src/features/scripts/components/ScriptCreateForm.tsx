import { Button, Group, Modal, Stack } from "@mantine/core";
import { useCreateScript } from "../hooks/useCreateScript";
import type { CreateScriptDto, ScriptFormValues } from "../types/scripts.types";
import { ScriptFormFields } from "./ScriptFormFields";
import { useForm } from "@mantine/form";


interface Props {
  onClose: () => void;
}

const ScriptCreateForm = ({ onClose }: Props) => {
  const { mutate: createScript, isPending: isCreating } = useCreateScript();

  const form = useForm<ScriptFormValues>({
    initialValues: { name: '', runtimeId: '', file: null },
    validate: {
      name: (v: string) => v.trim() ? null : 'Введите название',
      runtimeId: (v: string) => v.trim() ? null : 'Выберите тип файла',
      file: (v: File | null) => !v ? 'Выберите файл скрипта' : null,
    },
  });

  const handleSubmit = (values: ScriptFormValues) => {
    createScript(values as CreateScriptDto, {
      onSuccess: () => { onClose(); form.reset(); }
    });
  };

  const handleClose = () => { onClose(); form.reset(); };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack gap="md">
        <ScriptFormFields form={form} />
        <Group justify="flex-end">
          <Button variant="default" onClick={handleClose}>Отмена</Button>
          <Button type="submit" loading={isCreating}>Добавить</Button>
        </Group>
      </Stack>
    </form>
  );
};

export default ScriptCreateForm;