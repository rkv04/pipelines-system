import { HttpErrorCode } from "../common/exceptions/HttpErrors.js";

export const DB_CONSTRAINTS = {
  CREDENTIALS_NAME_USER: 'credentials_name_user_unique',
  USERS_EMAIL: 'users_email_unique'
};

export const CONSTRAINT_ERROR_MAP: Record<string, string> = {
  [DB_CONSTRAINTS.CREDENTIALS_NAME_USER]: HttpErrorCode.CREDENTIAL_NAME_TAKEN,
  [DB_CONSTRAINTS.USERS_EMAIL]: HttpErrorCode.EMAIL_TAKEN
};