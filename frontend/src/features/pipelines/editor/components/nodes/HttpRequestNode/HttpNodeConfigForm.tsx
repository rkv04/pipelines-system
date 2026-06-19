import { useForm } from "@mantine/form";
import { arrayToKeyValue, keyValueToArray, parseKeyValue, stringifyKeyValue } from "../../../lib/node-config.mappers";
import { httpRequestNodeFormSchema, type HttpRequestNodeConfig, type HttpRequestNodeFormValues } from "./http-node.schema";
import { zodResolver } from "../../../../../../shared/lib/zodResolver";
import { Select, Stack, Textarea, TextInput } from "@mantine/core";
import { useCredentials } from "../../../../../credentials";


interface Props {
  initialValues: HttpRequestNodeConfig;
  isEditing: boolean;
  onSubmit: (config: HttpRequestNodeConfig) => void;
}

export const HttpNodeConfigForm = ({ initialValues, isEditing, onSubmit }: Props) => {

  const { data: credentials, isLoading } = useCredentials();

  const selectData = credentials?.map(c => ({ value: c.id, label: c.name })) ?? [];

  const form = useForm({
    initialValues: {
      url: initialValues.url ?? '',
      method: initialValues.method ?? 'GET',
      headers: stringifyKeyValue(initialValues.headers),
      queryParams: stringifyKeyValue(initialValues.queryParams),
      body: initialValues.body ?? '',
      credentialId: initialValues.credentialId ?? '',
      outputField: initialValues.outputField ?? '',
    },
    validate: zodResolver(httpRequestNodeFormSchema)
  });

  const handleSubmit = (formValues: HttpRequestNodeFormValues) => {
    onSubmit({
      url: formValues.url,
      method: formValues.method,
      headers: parseKeyValue(formValues.headers),
      queryParams: parseKeyValue(formValues.queryParams),
      body: formValues.body || undefined,
      credentialId: formValues.credentialId || undefined,
      outputField: formValues.outputField || undefined,
    });
  };

  return (
    <form id="node-config-form" onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput
          label="URL"
          placeholder="https://api.example.com/endpoint"
          readOnly={!isEditing}
          withAsterisk
          {...form.getInputProps('url')}
        />
        <Select
          label="Метод"
          data={['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'OPTIONS']}
          readOnly={!isEditing}
          allowDeselect={false}
          withAsterisk
          {...form.getInputProps('method')}
        />
        <Textarea
          label="Заголовки"
          placeholder={"Content-Type: application/json"}
          autosize
          minRows={2}
          readOnly={!isEditing}
          styles={{
            input: {
              fontFamily: 'var(--mantine-font-family-monospace)',
              fontSize: 12
            }
          }}
          {...form.getInputProps('headers')}
        />
        <Textarea
          label="Параметры строки запроса"
          placeholder={"page: 1\nlimit: 20"}
          autosize
          minRows={2}
          readOnly={!isEditing}
          styles={{
            input: {
              fontFamily: 'var(--mantine-font-family-monospace)',
              fontSize: 12
            }
          }}
          {...form.getInputProps('queryParams')}
        />
        <Textarea
          label="Тело запроса"
          placeholder=''
          autosize
          minRows={3}
          readOnly={!isEditing}
          {...form.getInputProps('body')}
        />
        <Select
          label="Данные для аутентификации"
          placeholder="Оставьте пустым, если аутентификация не нужна"
          readOnly={!isEditing}
          disabled={isLoading}
          data={selectData}
          {...form.getInputProps('credentialId')}
        />
        <TextInput
          label="Поле для результата"
          placeholder="По умолчанию данные будут сохранены в поле payload"
          readOnly={!isEditing}
          {...form.getInputProps('outputField')}
        />
      </Stack>
    </form>
  );
};