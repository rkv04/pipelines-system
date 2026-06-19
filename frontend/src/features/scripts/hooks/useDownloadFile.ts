import { useMutation } from "@tanstack/react-query";
import { scriptsApi } from "../api/script.api";
import { notify } from "../../../shared/lib/notifications";


export const useDownloadFile = () => {
  return useMutation({
    mutationFn: scriptsApi.getFile,
    onSuccess: () => {
      notify.success('Скачивание файла...');
    },
    onError: (err) => {
      notify.error('Ошибка при скачивании');
    }
  })
};