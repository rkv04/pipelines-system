import { HttpErrorCode } from "../../../shared/lib/httpCodes";


export const scriptErrors = {
  [HttpErrorCode.SCRIPT_IN_USE]: 'Удаление невозможно. Скрипт используется в существующих конвейерах.'
};