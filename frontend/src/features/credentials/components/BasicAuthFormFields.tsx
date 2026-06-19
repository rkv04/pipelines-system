import { Select, Stack, TextInput } from "@mantine/core";
import type { UseFormReturnType } from "@mantine/form";
import type { CredentialFormValues } from "../types/credential.types";


interface BasicAuthFormFieldsProps {
  form: UseFormReturnType<CredentialFormValues>;
  isEditMode?: boolean;
};

const BasicAuthFormFields = ({ form, isEditMode = false }: BasicAuthFormFieldsProps) => {
  return (
    <>
      <TextInput
        label="Имя пользователя"
        withAsterisk={!isEditMode}
        placeholder={isEditMode ? 'Оставьте пустым, чтобы сохранить старое имя пользователя' : undefined}
        {...form.getInputProps('basicAuth.username')}
      />
      <TextInput
        label="Пароль"
        withAsterisk={!isEditMode}
        placeholder={isEditMode ? 'Оставьте пустым, чтобы сохранить старый пароль' : undefined}
        {...form.getInputProps('basicAuth.password')}
      />
    </>
  );
};

export default BasicAuthFormFields;