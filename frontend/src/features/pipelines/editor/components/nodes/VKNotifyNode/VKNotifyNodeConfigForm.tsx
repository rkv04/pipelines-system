import { useForm } from "@mantine/form";
import { vkNotifyNodeFormSchema, type VKNotifyNodeConfig, type VKNotifyNodeFormValues } from "./vk-notify-node.schema";
import { zodResolver } from "../../../../../../shared/lib/zodResolver";
import { NumberInput, Stack, Textarea } from "@mantine/core";


interface Props {
  initialValues: VKNotifyNodeConfig;
  isEditing: boolean;
  onSubmit: (config: VKNotifyNodeConfig) => void;
}

export const VKNotifyNodeConfigForm = ({ initialValues, isEditing, onSubmit }: Props) => {
  const form = useForm({
    initialValues: {
      peerId: initialValues.peerId ?? null,
      message: initialValues.message ?? ''
    },
    validate: zodResolver(vkNotifyNodeFormSchema),
  });

  const handleSubmit = (formValues: VKNotifyNodeFormValues) => {
    onSubmit({
      peerId: formValues.peerId,
      message: formValues.message
    });
  };

  return (
    <form id="node-config-form" onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <NumberInput
          label="VK ID получателя"
          placeholder="123456789"
          readOnly={!isEditing}
          min={1}
          allowNegative={false}
          allowDecimal={false}
          allowLeadingZeros={false}
          isAllowed={(values) => values.floatValue !== 0}
          clampBehavior="blur"
          withAsterisk
          {...form.getInputProps('peerId')}
        />
        <Textarea
          label="Сообщение"
          placeholder="Текст сообщения"
          autosize
          minRows={3}
          readOnly={!isEditing}
          spellCheck={false}
          withAsterisk
          {...form.getInputProps('message')}
        />
      </Stack>
    </form>
  );
};