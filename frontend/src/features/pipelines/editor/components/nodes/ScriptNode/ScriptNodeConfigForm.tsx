import { useForm } from "@mantine/form";
import { zodResolver } from "../../../../../../shared/lib/zodResolver";
import { Select, Stack, Text, Textarea, TextInput } from "@mantine/core";
import { useCredentials } from "../../../../../credentials";
import { scriptNodeConfigSchema, type ScriptNodeConfig, type ScriptNodeFormValues } from "./script-node.schema";
import { useScripts } from "../../../../../scripts";


interface Props {
  initialValues: ScriptNodeConfig;
  isEditing: boolean;
  onSubmit: (config: ScriptNodeConfig) => void;
}

export const ScriptNodeConfigForm = ({ initialValues, isEditing, onSubmit }: Props) => {

  const { data: scripts, isLoading } = useScripts();

  const selectData = scripts?.map(s => ({ value: s.id, label: s.name })) ?? [];

  const form = useForm({
    initialValues: {
      scriptId: initialValues.scriptId ?? ''
    },
    validate: zodResolver(scriptNodeConfigSchema)
  });

  const handleSubmit = (values: ScriptNodeFormValues) => {
    onSubmit({
      scriptId: values.scriptId
    });
  };

  return (
    <form id="node-config-form" onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <Select
          label="Скрипт или исполняемый файл"
          readOnly={!isEditing}
          disabled={isLoading}
          data={selectData}
          allowDeselect={false}
          withAsterisk
          {...form.getInputProps('scriptId')}
        />
      </Stack>
    </form>
  );
};