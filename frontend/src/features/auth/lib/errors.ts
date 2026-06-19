import { HttpErrorCode } from "../../../shared/lib/httpCodes";

export const authErrors = {
  [HttpErrorCode.INVALID_CREDENTIALS]: 'Неверный email или пароль',
  [HttpErrorCode.EMAIL_TAKEN]: 'Пользователь уже существует',
};