import { useMutation, useQueryClient } from "@tanstack/react-query";
import { storagesApi } from "../api/storages.api";
import { notify } from "../../../shared/lib/notifications";


export const useDeleteStorageRecord = (storageId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (recordId: string) => 
      storagesApi.deleteRecordById({ storageId, recordId }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['storages', 'data', storageId]
      });
      notify.success('Запись удалена');
    },
    onError: (err) => {
      notify.error('Что-то пошло не так');
    }
  });
};