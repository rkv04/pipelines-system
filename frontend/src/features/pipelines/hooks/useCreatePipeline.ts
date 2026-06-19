import { useMutation, useQueryClient } from "@tanstack/react-query";
import { pipelinesApi } from "../api/pipeline.api";
import { notify } from "../../../shared/lib/notifications";
import { useNavigate } from "react-router-dom";


export const useCreatePipeline = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: pipelinesApi.create,
    onSuccess: (pipeline) => {
      notify.success('Конвейер успешно создан');
      queryClient.invalidateQueries({
        queryKey: ['pipelines']
      });
      navigate(`/pipelines/${pipeline.id}`);
    }
  });
};