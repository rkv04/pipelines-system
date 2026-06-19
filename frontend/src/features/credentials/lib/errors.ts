import { AxiosError } from "axios";
import { getApiErrorMessage } from "../../../shared/lib/apiErrors";
import { notify } from "../../../shared/lib/notifications";
import { HttpErrorCode } from "../../../shared/lib/httpCodes";

export const credentialErrors = {
  [HttpErrorCode.CREDENTIAL_NAME_TAKEN]: 'Название уже используется',
  [HttpErrorCode.CREDENTIAL_IN_USE]: 'Удаление невозможно. Учётные данные используются в существующих конвейерах.'
};

export const errorCodeToFormField: Record<string, string> = {
  [HttpErrorCode.CREDENTIAL_NAME_TAKEN]: 'name'
};

export const handleCredentialFormError = (err: unknown, form: any) => {
  const errorCode = err instanceof AxiosError ? err.response?.data?.error : null;
  const errorMessage = getApiErrorMessage(err);
  const targetFormField = errorCodeToFormField[errorCode];
  if (targetFormField) {
    form.setErrors({ [targetFormField]: errorMessage });
  }
  else {
    notify.error(errorMessage!);
  }
};