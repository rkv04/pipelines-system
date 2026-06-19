import type { Request, Response, NextFunction } from 'express';

import { type ICradle } from '../../container.js';


export class PipelineController {
  private pipelineService: ICradle['pipelineService'];
  private pipelineLogService: ICradle['pipelineLogService'];

  public constructor({ pipelineService, pipelineLogService }: ICradle) {
    this.pipelineService = pipelineService;
    this.pipelineLogService = pipelineLogService;
  }

  public getPipelinesInfo = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const result = await this.pipelineService.getPipelinesInfo(userId);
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
      const pipelineId = params.id as string;
      const result = await this.pipelineService.getRawById(pipelineId, userId);
      return res.status(200).json(result);
    }
    catch (err) {
      next(err);
    }
  }

  public getMetadataById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const { params } = res.locals.validated!;
      const pipelineId = params.id as string;
      const result = await this.pipelineService.getMetadataById(pipelineId, userId);
      return res.status(200).json(result);
    }
    catch (err) {
      next(err);
    }
  }

  public create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const { body: pipeline } = res.locals.validated!;
      const result = await this.pipelineService.create(pipeline, userId);
      res.status(201).json(result);
    }
    catch (err) {
      next(err);
    }
  }

  public update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const { body: pipeline, params } = res.locals.validated!;
      const pipelineId = params.id;
      const result = await this.pipelineService.update(pipelineId, userId, pipeline);
      res.status(200).json(result);
    }
    catch (err) {
      next(err);
    }
  }

  public updatePipelineMetadata = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const { body: pipeline, params } = res.locals.validated!;
      const pipelineId = params.id;
      const result = await this.pipelineService.updatePipelineMetadata(pipelineId, pipeline, userId);
      res.status(200).json(result);
    }
    catch (err) {
      next(err);
    }
  }

  public updatePipelineStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const { body: status, params } = res.locals.validated!;
      const pipelineId = params.id;
      await this.pipelineService.updatePipelineStatus(pipelineId, userId, status);
      res.sendStatus(204);
    }
    catch (err) {
      next(err);
    }
  }

  public delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const { params } = res.locals.validated!;
      const pipelineId = params.id as string;
      await this.pipelineService.delete(pipelineId, userId);
      res.sendStatus(204);
    }
    catch (err) {
      next(err);
    }
  }

  public runById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const { params } = res.locals.validated!;
      const pipelineId = params.id as string;
      await this.pipelineService.runPipelineManually(pipelineId, userId);
      res.sendStatus(202);
    }
    catch (err) {
      next(err);
    }
  }

  public getRunsByPipelineId = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const { params, query } = res.locals.validated!;
      const pipelineId = params.id as string;
      const queryParams = query as { limit: number, page: number };
      const result = await this.pipelineLogService.getRunsByPipelineId(pipelineId, userId, queryParams);
      return res.status(200).json(result);
    }
    catch (err) {
      next(err);
    }
  }

  public getNodeErrorsByRunId = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user.id;
      const { params } = res.locals.validated!;
      const pipelineId = params.pipelineId as string;
      const runId = params.runId as string;
      const result = await this.pipelineLogService.getNodeErrorsByRunId(pipelineId, runId, userId);
      return res.status(200).json(result);
    }
    catch (err) {
      next(err);
    }
  }
};