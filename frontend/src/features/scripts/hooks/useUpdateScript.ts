import { useMutation, useQueryClient } from "@tanstack/react-query";
import { scriptsApi } from "../api/script.api";
import { notify } from "../../../shared/lib/notifications";


export const useUpdateScript = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: scriptsApi.update,
    onSuccess: () => {
      notify.success('Скрипт успешно обновлён');
      queryClient.invalidateQueries({
        queryKey: ['scripts']
      });
    }
  });
};