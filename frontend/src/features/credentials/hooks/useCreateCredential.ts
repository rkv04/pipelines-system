import { useMutation, useQueryClient } from "@tanstack/react-query"
import { credentialsApi } from "../api/credential.api";
import { notify } from "../../../shared/lib/notifications";


export const useCreateCredential = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: credentialsApi.create,
    onSuccess: () => {
      notify.success('Учётные данные успешно добавлены')
      queryClient.invalidateQueries({
        queryKey: ['credentials']
      });
    }
  });
}