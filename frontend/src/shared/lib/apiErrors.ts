import { AxiosError } from "axios";
import { authErrors } from "../../features/auth/lib/errors";
import { credentialErrors } from "../../features/credentials/lib/errors";
import { HttpErrorCode } from "./httpCodes";
import { storageErrors } from "../../features/storages/lib/errors";
import { scriptErrors } from "../../features/scripts/lib/errors";


export const ERROR_MESSAGES: Record<string, string> = {
  [HttpErrorCode.INTERNAL_SERVER_ERROR]: 'Что-то пошло не так, попробуйте позже',
  [HttpErrorCode.VALIDATION_ERROR]: 'Ошибка валидации',
  ...authErrors,
  ...credentialErrors,
  ...storageErrors,
  ...scriptErrors
};

export const getApiErrorMessage = (error: unknown): string | null => {
  if (error instanceof AxiosError) {
    if (error.response) {
      const code = error.response.data?.error;
      return ERROR_MESSAGES[code] ?? null;
    }
    if (error.request) {
      return 'Не удалось связаться с сервером. Проверьте интернет соединение.';
    }
  }
  return null;
};