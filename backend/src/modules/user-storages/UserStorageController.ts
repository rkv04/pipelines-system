import type { NextFunction, Request, Response } from 'express';

import type { ICradle } from "../../container.js";
import type { QueryFilter } from './user-storage.types.js';


export class UserStorageController {
  private userStorageService: ICradle['userStorageService'];

  public constructor({ userStorageService }: ICradle) {
    this.userStorageService = userStorageService;
  }

  public getAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const result = await this.userStorageService.getAll(userId);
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
      const storageId = params.id as string;
      const result = await this.userStorageService.getById(storageId, userId);
      res.status(200).json(result);
    }
    catch (err) {
      next(err);
    }
  }

  public create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const { body: storage } = res.locals.validated!;
      const result = await this.userStorageService.create(userId, storage);
      res.status(201).json(result);
    }
    catch (err) {
      next(err);
    }
  }

  public update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const { body: storage, params } = res.locals.validated!;
      const storageId = params.id as string;
      const result = await this.userStorageService.update(storageId, userId, storage);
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
      const storageId = params.id as string;
      await this.userStorageService.delete(storageId, userId);
      res.sendStatus(204);
    }
    catch (err) {
      next(err);
    }
  }

  public clearStorage = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const { params } = res.locals.validated!;
      const storageId = params.id as string;
      await this.userStorageService.clearStorage(storageId, userId);
      res.sendStatus(204);
    }
    catch (err) {
      next(err);
    }
  }

  public deleteRecord = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const { params } = res.locals.validated!;
      const storageId = params.storageId as string;
      const recordId = params.recordId as string;
      await this.userStorageService.deleteRecord(storageId, recordId);
      res.sendStatus(204);
    }
    catch (err) {
      next(err);
    }
  } 
  
  public getStorageData = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const { params, query } = res.locals.validated!;
      const storageId = params.id;
      const queryFilter = query as QueryFilter;
      const result = await this.userStorageService.getStorageData(storageId, userId, queryFilter);
      res.status(200).json(result);
    }
    catch (err) {
      next(err);
    }
  }

  public exportData = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const { params, query } = res.locals.validated!;
      const storageId = params.id;
      const queryFilter = query as QueryFilter;
      const result = await this.userStorageService.getExportData(storageId, userId, queryFilter);
      res.attachment(result.fileName);
      res.send(result);
    }
    catch (err) {
      next(err);
    }
  }
};