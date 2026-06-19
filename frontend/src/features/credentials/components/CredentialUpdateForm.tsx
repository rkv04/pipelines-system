import { useForm } from "@mantine/form";
import { useUpdateCredential } from "../hooks/useUpdateCredential";
import type { CredentialFormValues, CredentialListItem } from "../types/credential.types";
import { zodResolver } from "../../../shared/lib/zodResolver";
import { updateCredentialFormValuesSchema } from "../types/credential.schemas";
import { useEffect } from "react";
import { CREDENTIAL_TYPES, mapDtoToFormValues, mapFormValuesToDto, mapFormValuesToUpdateDto } from "../lib/map-credential";
import { handleCredentialFormError } from "../lib/errors";
import { useGetCredential } from "../hooks/useGetCredential";
import { Button, Group, Select, Stack, TextInput } from "@mantine/core";
import ApiKeyFormFields from "./ApiKeyFormFields";
import BasicAuthFormFields from "./BasicAuthFormFields";
import BearerTokenFormFields from "./BearerTokenFormFields";


interface Props {
  onClose: () => void;
  item: CredentialListItem;
};

const CredentialUpdateForm = ({ onClose, item }: Props) => {
  const { mutate: updateCredential, isPending } = useUpdateCredential();
  const { data: credentialDetails } = useGetCredential(item.id);

  const form = useForm<CredentialFormValues>({
    initialValues: {
      type: 'api-key',
      name: '',
      apiKey: { placement: 'header', parameterName: '', key: '' },
      basicAuth: { username: '', password: '' },
      bearer: { token: '' }
    },
    validate: zodResolver(updateCredentialFormValuesSchema)
  });

  useEffect(() => {
    if (credentialDetails) {
      form.setInitialValues(mapDtoToFormValues(credentialDetails))
      form.reset();
    }
  }, [credentialDetails]);

  const handleSubmit = (values: CredentialFormValues) => {
    const credentialUpdateDto = mapFormValuesToUpdateDto(values);
    updateCredential({id: item.id, data: credentialUpdateDto}, {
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
          disabled={true}
          allowDeselect={false}
          {...form.getInputProps('type')}
          withAsterisk
        />

        {form.values.type === 'api-key' && <ApiKeyFormFields form={form} isEditMode={true} />}
        {form.values.type === 'basic-auth' && <BasicAuthFormFields form={form} isEditMode={true} />}
        {form.values.type === 'bearer' && <BearerTokenFormFields form={form} isEditMode={true} />}

        <Group justify="flex-end">
          <Button variant="default" onClick={handleClose}>Отмена</Button>
          <Button type="submit" loading={isPending}>Сохранить</Button>
        </Group>
      </Stack>
    </form>
  );
};

export default CredentialUpdateForm;