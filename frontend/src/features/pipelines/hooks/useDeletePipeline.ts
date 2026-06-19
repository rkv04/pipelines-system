import { useMutation, useQueryClient } from "@tanstack/react-query";
import { pipelinesApi } from "../api/pipeline.api";
import { notify } from "../../../shared/lib/notifications";


export const useDeletePipeline = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: pipelinesApi.delete,
    onSuccess: () => {
      notify.success('Конвейер успешно удалён');
      queryClient.invalidateQueries({
        queryKey: ['pipelines']
      })
    }
  });
};