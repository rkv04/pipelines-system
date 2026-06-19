import { useMutation, useQueryClient } from "@tanstack/react-query";
import { credentialsApi } from "../api/credential.api";
import { notify } from "../../../shared/lib/notifications";


export const useUpdateCredential = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: credentialsApi.update,
    onSuccess: () => {
      notify.success('Учётные данные успешно обновлены');
      queryClient.invalidateQueries({
        queryKey: ['credentials']
      });
    }
  });
};