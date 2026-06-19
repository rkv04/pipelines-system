import { ActionIcon, Button, Group, Paper, Stack, Text, TextInput } from "@mantine/core";
import { IconPlus, IconTrash } from "@tabler/icons-react";


export const KeyValueList = ({ form, field, isEditing, label }: {
  form: any;
  field: 'headers' | 'queryParams';
  isEditing: boolean;
  label: string;
}) => (
  <Stack gap="xs">
    <Text size="sm" fw={500}>{label}</Text>
    {form.values[field].map((_: any, index: number) => (
      <Paper withBorder p="xs" key={index}>
        <Stack gap="xs">
          <TextInput
            placeholder="Ключ"
            readOnly={!isEditing}
            {...form.getInputProps(`${field}.${index}.key`)}
          />
          <TextInput
            placeholder="{{node.field}} или значение"
            readOnly={!isEditing}
            {...form.getInputProps(`${field}.${index}.value`)}
          />
          {isEditing && (
            <Group justify="flex-end">
              <ActionIcon color="red" variant="subtle" size="xs" onClick={() => form.removeListItem(field, index)}>
                <IconTrash size={14} />
              </ActionIcon>
            </Group>
          )}
        </Stack>
      </Paper>
    ))}
    {form.values[field].length === 0 && (
      <Text size="xs" c="dimmed">Нет</Text>
    )}
    {isEditing && (
      <Button variant="subtle" size="xs" leftSection={<IconPlus size={14} />}
        onClick={() => form.insertListItem(field, { key: '', value: '' })}
      >
        Добавить
      </Button>
    )}
  </Stack>
);