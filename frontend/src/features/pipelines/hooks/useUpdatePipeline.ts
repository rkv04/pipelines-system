import { useMutation } from "@tanstack/react-query";
import { pipelinesApi } from "../api/pipeline.api";
import { notify } from "../../../shared/lib/notifications";


export const useUpdatePipeline = () => {
  return useMutation({
    mutationFn: pipelinesApi.update,
    onSuccess: () => {
      notify.success('Конвейер успешно сохранён');
    },
    onError: (err) => {
      console.error(err);
      notify.error('Что-то пошло не так');
    }
  });
};