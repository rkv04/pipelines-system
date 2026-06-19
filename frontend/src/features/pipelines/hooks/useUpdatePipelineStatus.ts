import { useMutation, useQueryClient } from "@tanstack/react-query";
import { pipelinesApi } from "../api/pipeline.api";


export const useUpdatePipelineStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: pipelinesApi.updateStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['pipelines']
      })
    }
  });
};