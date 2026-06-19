import { DrizzleError, DrizzleQueryError } from 'drizzle-orm';
import { PostgresError } from 'pg-error-enum';
import { ConflictError } from "../common/exceptions/HttpErrors.js";
import { DatabaseError } from 'pg';
import { CONSTRAINT_ERROR_MAP } from './dbConstraints.js';


export const mapDbError = (err: any): Error => {
  const dbError = err instanceof DrizzleQueryError ? err.cause : err;

  if (dbError instanceof DatabaseError) {
    console.log(dbError);
    const constraintName = dbError.constraint;

    if (constraintName) {
      const stringErrorCode = CONSTRAINT_ERROR_MAP[constraintName];

      switch (dbError.code) {
        case PostgresError.UNIQUE_VIOLATION:
          return new ConflictError(stringErrorCode ?? 'UNIQUE_VIOLATION');
      }
    }
  }
  
  return err instanceof Error ? err : new Error(String(err));
};