import type { NextFunction, Request, Response } from 'express';

import type { ICradle } from '../../container.js';


export class CredentialController {
  private credentialService: ICradle['credentialService'];

  public constructor({ credentialService }: ICradle) {
    this.credentialService = credentialService;
  }

  public getAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const result = await this.credentialService.getAll(userId);
      res.status(200).json(result);
    }
    catch (err) {
      next(err);
    }
  }

  public getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const { params } = res.locals.validated!;
      const credentialId = params.id as string;
      const result = await this.credentialService.getByIdWithoutSecretData(credentialId, userId);
      res.status(200).json(result);
    }
    catch (err) {
      next(err);
    }
  }

  public create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const { body } = res.locals.validated!;
      const result = await this.credentialService.create(body, userId);
      res.status(201).json(result);
    }
    catch (err) {
      next(err);
    }
  }

  public update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const { body, params } = res.locals.validated!;
      const credentialId = params.id as string;
      const result = await this.credentialService.update(credentialId, userId, body);
      res.status(200).json(result);
    }
    catch (err) {
      next(err);
    }
  }

  public delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const { params } = res.locals.validated!;
      const credentialId = params.id as string;
      await this.credentialService.delete(credentialId, userId);
      res.sendStatus(204);
    }
    catch (err) {
      next(err);
    }
  }
};