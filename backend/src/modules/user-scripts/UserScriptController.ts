import type { NextFunction, Request, Response } from 'express';

import type { ICradle } from '../../container.js';


export class UserScriptController {
  private userScriptService: ICradle['userScriptService'];

  public constructor({ userScriptService }: ICradle) {
    this.userScriptService = userScriptService;
  }

  public getAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const result = await this.userScriptService.getAll(userId);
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
      const scriptId = params.id as string;
      const result = await this.userScriptService.getById(scriptId, userId);
      res.status(200).json(result);
    }
    catch (err) {
      next(err);
    }
  }

  public getFile = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const { params } = res.locals.validated!;
      const scriptId = params.id as string;
      const { path, displayFileName } = await this.userScriptService.getFile(scriptId, userId);
      res.attachment(displayFileName);
      console.log(displayFileName);
      res.sendFile(path);
    }
    catch (err) {
      next(err);
    }
  }

  public create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const { body: scriptInfo, file: fileInfo } = res.locals.validated!;
      const result = await this.userScriptService.create(scriptInfo, fileInfo, userId);
      res.status(201).json(result);
    }
    catch (err) {
      next(err);
    }
  }

  public update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const { params, body: scriptInfo, file } = res.locals.validated!;
      const scriptId = params.id as string;
      const result = await this.userScriptService.update(scriptId, userId, scriptInfo, file);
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
      const scriptId = params.id as string;
      await this.userScriptService.delete(scriptId, userId);
      res.sendStatus(204);
    }
    catch (err) {
      next(err);
    }
  }
};