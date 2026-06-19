import { useForm } from "@mantine/form";
import { createCredentialFormValuesSchema } from "../types/credential.schemas";
import type { CredentialFormValues } from "../types/credential.types";
import { zodResolver } from "../../../shared/lib/zodResolver";
import { CREDENTIAL_TYPES, mapFormValuesToDto } from "../lib/map-credential";
import { handleCredentialFormError } from "../lib/errors";
import { useCreateCredential } from "../hooks/useCreateCredential";
import { Button, Group, Select, Stack, TextInput } from "@mantine/core";
import ApiKeyFormFields from "./ApiKeyFormFields";
import BasicAuthFormFields from "./BasicAuthFormFields";
import BearerTokenFormFields from "./BearerTokenFormFields";


interface Props {
  onClose: () => void;
};

const CredentialCreateForm = ({ onClose }: Props) => {
  const { mutate: createCredential, isPending } = useCreateCredential();

  const form = useForm<CredentialFormValues>({
    initialValues: {
      type: 'api-key',
      name: '',
      apiKey: { placement: 'header', parameterName: '', key: '' },
      basicAuth: { username: '', password: '' },
      bearer: { token: '' }
    },
    validate: zodResolver(createCredentialFormValuesSchema)
  });

  const handleSubmit = (values: CredentialFormValues) => {
    createCredential(mapFormValuesToDto(values), {
      onSuccess: () => { onClose(); form.reset(); },
      onError: (err) => { handleCredentialFormError(err, form); }
    });
  };

  const handleClose = () => { onClose(); form.reset(); };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack gap="md">
        <TextInput
          label="Название"
          withAsterisk
          {...form.getInputProps('name')}
        />
        <Select
          label="Тип"
          placeholder="Выберите тип"
          data={CREDENTIAL_TYPES}
          disabled={false}
          allowDeselect={false}
          {...form.getInputProps('type')}
          withAsterisk
        />

        {form.values.type === 'api-key' && <ApiKeyFormFields form={form} />}
        {form.values.type === 'basic-auth' && <BasicAuthFormFields form={form} />}
        {form.values.type === 'bearer' && <BearerTokenFormFields form={form} />}

        <Group justify="flex-end">
          <Button variant="default" onClick={handleClose}>Отмена</Button>
          <Button type="submit" loading={isPending}>Добавить</Button>
        </Group>
      </Stack>
    </form>
  );
};

export default CredentialCreateForm;