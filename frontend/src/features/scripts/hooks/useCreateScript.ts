import { useMutation, useQueryClient } from "@tanstack/react-query";
import { scriptsApi } from "../api/script.api";
import { notify } from "../../../shared/lib/notifications";


export const useCreateScript = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: scriptsApi.create,
    onSuccess: () => {
      notify.success('Скрипт успешно добавлен');
      queryClient.invalidateQueries({
        queryKey: ['scripts']
      });
    }
  });
};