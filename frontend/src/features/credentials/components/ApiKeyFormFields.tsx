import { Select, Stack, TextInput } from "@mantine/core";
import { useForm, type UseFormReturnType } from "@mantine/form";
import type { ApiKeyFormValues, CredentialFormValues } from "../types/credential.types";


const PLACEMENTS = [
  { value: 'header', label: 'Заголовок' },
  { value: 'query', label: 'Параметр запроса' }
] as const;

interface ApiKeyFieldsProps {
  form: UseFormReturnType<CredentialFormValues>;
  isEditMode?: boolean;
};

const ApiKeyFormFields = ({ form, isEditMode = false }: ApiKeyFieldsProps) => {
  return (
    <>
      <Select
        label="Положение"
        placeholder="Выберите расположение ключа"
        data={PLACEMENTS}
        {...form.getInputProps('apiKey.placement')}
        allowDeselect={false}
        withAsterisk
      />
      <TextInput
        label="Название параметра"
        {...form.getInputProps('apiKey.parameterName')}
        withAsterisk
      />
      <TextInput
        label="API ключ"
        withAsterisk={!isEditMode}
        placeholder={isEditMode ? 'Оставьте пустым, чтобы сохранить старый ключ' : undefined}
        {...form.getInputProps('apiKey.key')}
      />
    </>
  );
};

export default ApiKeyFormFields;