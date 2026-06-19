import { useMutation, useQueryClient } from "@tanstack/react-query";
import { storagesApi } from "../api/storages.api";
import { notify } from "../../../shared/lib/notifications";


export const useUpdateStorage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: storagesApi.update,
    onSuccess: () => {
      notify.success('Параметры хранилища успешно обновлены');
      queryClient.invalidateQueries({
        queryKey: ['storages']
      });
    }
  });
};