import { useMutation } from "@tanstack/react-query";
import { storagesApi } from "../api/storages.api";
import { notify } from "../../../shared/lib/notifications";


export const useExportStorage = () => {
  return useMutation({
    mutationFn: storagesApi.export,
    onSuccess: () => {
      notify.success('Экспорт данных...');
    },
    onError: (err) => {
      notify.error('Ошибка при экспорте');
    }
  });
};