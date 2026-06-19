import type { UseFormReturnType } from "@mantine/form";
import type { ScriptFormValues } from "../types/scripts.types";
import { FileInput, Select, TextInput } from "@mantine/core";


const FILE_TYPES = [
  { value: 'python', label: 'Python' },
  { value: 'elf', label: 'ELF (Executable and Linkable Format)' },
];

interface Props {
  form: UseFormReturnType<ScriptFormValues>;
  isEditMode?: boolean;
}

export function ScriptFormFields({ form, isEditMode = false }: Props) {
  return (
    <>
      <TextInput
        label="Название"
        withAsterisk
        {...form.getInputProps('name')}
      />

      <Select
        label="Тип"
        placeholder="Выберите тип файла"
        data={FILE_TYPES}
        allowDeselect={false}
        {...form.getInputProps('runtimeId')}
        withAsterisk
      />

      <FileInput
        label="Файл скрипта"
        withAsterisk={!isEditMode}
        placeholder={isEditMode ? "Оставьте пустым, чтобы сохранить старый файл" : "Выберите файл"}
        clearable
        {...form.getInputProps('file')}
      />
    </>
  );
}