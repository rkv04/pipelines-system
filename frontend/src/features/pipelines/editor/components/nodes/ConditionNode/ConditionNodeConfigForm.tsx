import { useForm } from "@mantine/form";
import { conditionNodeFormSchema, type ConditionNodeConfig, type ConditionNodeFormValues } from "./condition-node.schema";
import { zodResolver } from "../../../../../../shared/lib/zodResolver";
import { ActionIcon, Button, Group, Paper, SegmentedControl, Select, Stack, Text, TextInput } from "@mantine/core";
import { IconPlus, IconTrash } from "@tabler/icons-react";


interface Props {
  initialValues: ConditionNodeConfig;
  isEditing: boolean;
  onSubmit: (config: ConditionNodeConfig) => void;
}

export const ConditionNodeConfigForm = ({ initialValues, isEditing, onSubmit }: Props) => {
  const form = useForm({
    initialValues: {
      conditions: initialValues.conditions ?? [],
      logic: initialValues.logic ?? 'and'
    },
    validate: zodResolver(conditionNodeFormSchema),
  });

  const handleSubmit = (formValues: ConditionNodeFormValues) => {
    onSubmit({
      conditions: formValues.conditions,
      logic: formValues.logic
    });
  };

  return (
    <form id="node-config-form" onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        {form.errors['conditions'] && (
          <Text size="sm" c="red">{form.errors['conditions']}</Text>
        )}
        <Stack gap="xs">
          {form.values.conditions.map((_, index) => (
            <Paper withBorder p="xs" key={index}>
              <Group justify="space-between" mb="xs">
                <Text size="xs" c="dimmed">Условие {index + 1}</Text>
                {isEditing && (
                  <ActionIcon color="red" variant="subtle" size="xs"
                    onClick={() => form.removeListItem('conditions', index)}
                  >
                    <IconTrash size={14} />
                  </ActionIcon>
                )}
              </Group>
              <Stack gap="xs">
                <TextInput
                  placeholder="{{node.field}}"
                  readOnly={!isEditing}
                  {...form.getInputProps(`conditions.${index}.left`)}
                />
                <Select
                  data={[
                    { value: 'eq', label: '=' },
                    { value: 'neq', label: '≠' },
                    { value: 'gt', label: '>' },
                    { value: 'gte', label: '≥' },
                    { value: 'lt', label: '<' },
                    { value: 'lte', label: '≤' },
                    { value: 'contains', label: 'contains' },
                  ]}
                  readOnly={!isEditing}
                  allowDeselect={false}
                  {...form.getInputProps(`conditions.${index}.operator`)}
                />
                <TextInput
                  placeholder="{{node.field}} или значение"
                  readOnly={!isEditing}
                  {...form.getInputProps(`conditions.${index}.right`)}
                />
              </Stack>
            </Paper>
          ))}

          {form.values.conditions.length === 0 && (
            <Text size="sm" c="dimmed">Нет условий</Text>
          )}
        </Stack>

        <Group justify="space-between">
          {isEditing && (
            <Button
              variant="subtle"
              size="xs"
              leftSection={<IconPlus size={14} />}
              onClick={() => form.insertListItem('conditions', { left: '', operator: 'eq', right: '' })}
            >
              Добавить условие
            </Button>
          )}

          <SegmentedControl
            size="xs"
            data={[{ value: 'and', label: 'AND' }, { value: 'or', label: 'OR' }]}
            readOnly={!isEditing}
            {...form.getInputProps('logic')}
          />
        </Group>
      </Stack>
    </form>
  );
};