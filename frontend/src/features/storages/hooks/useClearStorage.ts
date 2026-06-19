import { useMutation } from "@tanstack/react-query"
import { storagesApi } from "../api/storages.api";
import { notify } from "../../../shared/lib/notifications";


export const useClearStorage = () => {
  return useMutation({
    mutationFn: storagesApi.clearStorageById,
    onSuccess: () => {
      notify.success('Данные хранилища успешно удалены')
    }
  });
}