import { useMutation, useQueryClient } from "@tanstack/react-query";
import { storagesApi } from "../api/storages.api";
import { notify } from "../../../shared/lib/notifications";
import { getApiErrorMessage } from "../../../shared/lib/apiErrors";


export const useDeleteStorage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: storagesApi.delete,
    onSuccess: () => {
      notify.success('Хранилище успешно удалено');
      queryClient.invalidateQueries({
        queryKey: ['storages']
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
  })
};