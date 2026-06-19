import { TextInput } from "@mantine/core";
import type { UseFormReturnType } from "@mantine/form";
import type { CredentialFormValues } from "../types/credential.types";


interface BearerTokenFormFieldsProps {
  form: UseFormReturnType<CredentialFormValues>;
  isEditMode?: boolean
};

const BearerTokenFormFields = ({ form, isEditMode = false }: BearerTokenFormFieldsProps) => {
  return (
    <TextInput
      label="Токен"
      withAsterisk={!isEditMode}
      placeholder={isEditMode ? 'Оставьте пустым, чтобы сохранить старый токен' : undefined}
      {...form.getInputProps('bearer.token')}
    />
  );
};

export default BearerTokenFormFields;