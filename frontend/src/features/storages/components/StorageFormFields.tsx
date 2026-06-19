import type { UseFormReturnType } from "@mantine/form";
import type { StorageFormValues } from "../types/storage.types";
import { ActionIcon, NumberInput, Textarea, TextInput, Tooltip } from "@mantine/core";
import { IconInfoCircle } from "@tabler/icons-react";


interface StorageFormFieldsProps {
  form: UseFormReturnType<StorageFormValues>;
}

export function StorageFormFields({ form }: StorageFormFieldsProps) {
  return (
    <>
      <TextInput
        label="Название"
        withAsterisk
        {...form.getInputProps('name')}
      />

      <Textarea
        label="Описание"
        autosize
        {...form.getInputProps('description')}
      />

      <NumberInput
        label="Максимальное число записей"
        min={1}
        placeholder="Оставьте пустым для хранилища без лимита записей"
        allowNegative={false}
        allowDecimal={false}
        allowLeadingZeros={false}
        isAllowed={(values) => values.floatValue !== 0}
        clampBehavior="blur"
        {...form.getInputProps('maxRecords')}
        rightSection={
          <Tooltip
            label="При достижении лимита самые старые записи будут удаляться автоматически"
            multiline w={220} withArrow
          >
            <ActionIcon variant="transparent" color="gray">
              <IconInfoCircle size="1.2rem" />
            </ActionIcon>
          </Tooltip>
        }
      />
    </>
  );
}