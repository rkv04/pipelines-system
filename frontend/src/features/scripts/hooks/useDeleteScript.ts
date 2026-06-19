import { useMutation, useQueryClient } from "@tanstack/react-query";
import { scriptsApi } from "../api/script.api";
import { notify } from "../../../shared/lib/notifications";
import { getApiErrorMessage } from "../../../shared/lib/apiErrors";


export const useDeleteScript = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: scriptsApi.delete,
    onSuccess: () => {
      notify.success('Скрипт успешно удалён');
      queryClient.invalidateQueries({
        queryKey: ['scripts']
      })
    },
    onError: (err) => {
      const errorMessage = getApiErrorMessage(err);
      if (errorMessage) {
        notify.warn(errorMessage);
      }
      else {
        notify.error('Что-то пошло нет так');
      }
    }
  });
};