import { Stack, Textarea, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { emailNodeFormSchema, type EmailNodeConfig, type EmailNodeFormValues } from "./email-node.schema";
import { zodResolver } from "../../../../../../shared/lib/zodResolver";


interface Props {
  initialValues: EmailNodeConfig;
  isEditing: boolean;
  onSubmit: (config: EmailNodeConfig) => void;
}

export const EmailNodeConfigForm = ({ initialValues, isEditing, onSubmit }: Props) => {
  const form = useForm({
    initialValues: {
      to: initialValues.to ?? '',
      subject: initialValues.subject ?? '',
      body: initialValues.body ?? ''
    },
    validate: zodResolver(emailNodeFormSchema),
  });

  const handleSubmit = (formValues: EmailNodeFormValues) => {
    onSubmit({
      to: formValues.to,
      subject: formValues.subject,
      body: formValues.body
    });
  };

  return (
    <form id="node-config-form" onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput
          label="Кому"
          placeholder="example@email.com"
          readOnly={!isEditing}
          withAsterisk
          {...form.getInputProps('to')}
        />
        <TextInput
          label="Тема"
          placeholder="Тема письма"
          readOnly={!isEditing}
          withAsterisk
          {...form.getInputProps('subject')}
        />
        <Textarea
          label="Текст"
          placeholder="Текст письма"
          autosize
          minRows={3}
          readOnly={!isEditing}
          {...form.getInputProps('body')}
        />
      </Stack>
    </form>
  );
};