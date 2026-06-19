import type { NextFunction, Request, Response } from 'express';
import { ZodObject } from 'zod'

import { ValidationError } from '../exceptions/HttpErrors.js';

declare global {
  namespace Express {
    interface Locals {
      validated?: Record<string, any>;
    }
  }
}

export const validate = (schema: ZodObject) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse({
      body: req.body ?? undefined,
      query: req.query ?? undefined,
      params: req.params ?? undefined,
      file: (req as any).file ?? undefined
    });

    if (!result.success) {
      return next(new ValidationError(result.error));
    }

    res.locals.validated = result.data;

    next();
  };
};