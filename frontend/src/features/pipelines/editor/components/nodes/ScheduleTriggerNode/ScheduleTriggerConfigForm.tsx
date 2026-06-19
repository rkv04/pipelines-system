import { Stack, Textarea, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { zodResolver } from "../../../../../../shared/lib/zodResolver";
import { scheduleTriggerFormValuesSchema, type ScheduleTriggerConfig, type ScheduleTriggerFormValues } from "./schedule-trigger.schema";


interface Props {
  initialValues: ScheduleTriggerConfig;
  isEditing: boolean;
  onSubmit: (config: ScheduleTriggerConfig) => void;
}

export const ScheduleTriggerConfigForm = ({ initialValues, isEditing, onSubmit }: Props) => {
  const form = useForm({
    initialValues: {
      cronExpression: initialValues.cronExpression ?? ''
    },
    validate: zodResolver(scheduleTriggerFormValuesSchema),
  });

  const handleSubmit = (formValues: ScheduleTriggerFormValues) => {
    onSubmit({
      cronExpression: formValues.cronExpression,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
    });
    console.log({
      cronExpression: formValues.cronExpression,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
    });
  };

  return (
    <form id="node-config-form" onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput
          label="сron-выражение"
          placeholder="30 8 * * 1"
          readOnly={!isEditing}
          {...form.getInputProps('cronExpression')}
        />
      </Stack>
    </form>
  );
};