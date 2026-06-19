import { useMutation, useQueryClient } from "@tanstack/react-query";
import { credentialsApi } from "../api/credential.api";
import { notify } from "../../../shared/lib/notifications";
import { getApiErrorMessage } from "../../../shared/lib/apiErrors";


export const useDeleteCredential = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: credentialsApi.delete,
    onSuccess: () => {
      notify.success('Учётные данные успешно удалены');
      queryClient.invalidateQueries({ queryKey: ['credentials'] })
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