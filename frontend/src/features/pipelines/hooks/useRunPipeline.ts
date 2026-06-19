import { useMutation } from "@tanstack/react-query";
import { pipelinesApi } from "../api/pipeline.api";
import { notify } from "../../../shared/lib/notifications";


export const useRunPipeline = () => {
  return useMutation({
    mutationFn: pipelinesApi.runById,
    onSuccess: () => {
      notify.success('Конвейер был поставлен в очередь на выполнение...');
    },
    onError: (err) => {
      notify.success('Что-то пошло не так');
    }
  });
};