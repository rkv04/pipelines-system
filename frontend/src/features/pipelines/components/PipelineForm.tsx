import { useForm } from "@mantine/form";
import type { CreatePipelineDto, PipelineFormValues, PipelineListItem } from "../types/pipeline.types";
import { useCreatePipeline } from "../hooks/useCreatePipeline";
import { zodResolver } from "../../../shared/lib/zodResolver";
import { pipelineFormValuesSchema } from "../types/pipeline.schemas";
import { Button, Group, Stack, TextInput } from "@mantine/core";
import { useGetPipelineMetadata } from "../hooks/useGetPipelineMetadata";
import { useEffect } from "react";
import { useUpdatePipelineMetadata } from "../hooks/useUpdatePipelineMetadata";
 

interface Props {
  onClose: () => void;
  opened: boolean;
  item?: PipelineListItem;
}

const PipelineForm = ({ onClose, item, opened }: Props) => {
  const isEditMode = !!item;

  const { mutate: createPipeline, isPending: isCreating } = useCreatePipeline();
  const { mutate: updatePipeline } = useUpdatePipelineMetadata();
  const { data: pipelineMetadata } = useGetPipelineMetadata(item?.id, opened);

  const form = useForm<PipelineFormValues>({
    initialValues: {
      name: ''
    },
    validate: zodResolver(pipelineFormValuesSchema)
  });

  const handleSubmit = (values: PipelineFormValues) => {
    const pipelineDto = values as CreatePipelineDto;
    if (isEditMode) {
      updatePipeline({ id: item.id, data: pipelineDto }, {
        onSuccess: () => {
          onClose();
          form.reset();
        }
      })
    }
    else {
      createPipeline(pipelineDto, {
        onSuccess: () => {
          onClose();
          form.reset();
        }
      });
    }
  };

  const handleClose = () => {
    onClose();
    form.reset();
  };

  useEffect(() => {
    if (pipelineMetadata) {
      form.setInitialValues({
        name: pipelineMetadata.name ?? ''
      });
      form.reset();
    }
  }, [pipelineMetadata]);

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack gap="md">
        <TextInput
          label="Название"
          withAsterisk
          {...form.getInputProps('name')}
        />
        <Group justify="flex-end">
          <Button variant="default" onClick={handleClose}>Отмена</Button>
          <Button type="submit" loading={isCreating}>
            {isEditMode ? 'Сохранить' : 'Создать'}
          </Button>
        </Group>
      </Stack>
    </form>
  );
};

export default PipelineForm;