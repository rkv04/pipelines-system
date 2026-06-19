import { HttpErrorCode } from "../../../shared/lib/httpCodes";


export const storageErrors = {
  [HttpErrorCode.STORAGE_IN_USE]: 'Удаление невозможно. Хранилище используется в существующих конвейерах.'
};