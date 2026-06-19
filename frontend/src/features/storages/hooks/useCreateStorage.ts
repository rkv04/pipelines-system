import { useMutation, useQueryClient } from "@tanstack/react-query";
import { storagesApi } from "../api/storages.api";
import { notify } from "../../../shared/lib/notifications";


export const useCreateStorage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: storagesApi.create,
    onSuccess: () => {
      notify.success('Хранилище успешно создано');
      queryClient.invalidateQueries({
        queryKey: ['storages']
      })
    }
  });
};