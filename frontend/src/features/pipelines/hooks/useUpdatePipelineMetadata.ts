import { useMutation, useQueryClient } from "@tanstack/react-query";
import { pipelinesApi } from "../api/pipeline.api";
import { notify } from "../../../shared/lib/notifications";


export const useUpdatePipelineMetadata = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: pipelinesApi.updateMetadata,
    onSuccess: () => {
      notify.success('Данные конвейера успешно обновлены');
      queryClient.invalidateQueries({
        queryKey: ['pipelines']
      });
    },
    onError: (err) => {
      notify.error('Что-то пошло не так');
    }
  });
};