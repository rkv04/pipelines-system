import { Router } from 'express';

import { type ICradle } from '../../container.js';
import { authenticate } from '../../common/middleware/authenticate.js';
import { validate } from '../../common/middleware/validate.js';

import {
  createPipelineSchema,
  nodeErrorsQuerySchema,
  pipelineDeleteSchema,
  pipelineQuerySchema,
  pipelineRunsQuerySchema,
  runPipelineManuallySchema,
  updatePipelineMetadataSchema,
  updatePipelineSchema,
  updatePipelineStatusSchema
} from './pipeline.types.js';


export class PipelineRouter {
  private router: Router = Router();
  private pipelineController: ICradle['pipelineController'];

  public constructor({ pipelineController }: ICradle) {
    this.pipelineController = pipelineController;
    this.router.use(authenticate);
    this.setupRoutes();
  }

  private setupRoutes() {
    this.router.get('/', this.pipelineController.getPipelinesInfo);
    this.router.get('/:id', validate(pipelineQuerySchema), this.pipelineController.getById);
    this.router.get('/:id/metadata', validate(pipelineQuerySchema), this.pipelineController.getMetadataById);
    this.router.get('/:id/runs', validate(pipelineRunsQuerySchema), this.pipelineController.getRunsByPipelineId);
    this.router.get('/:pipelineId/runs/:runId/node-errors', validate(nodeErrorsQuerySchema), this.pipelineController.getNodeErrorsByRunId);
    this.router.post('/', validate(createPipelineSchema), this.pipelineController.create);
    this.router.post('/:id/run', validate(runPipelineManuallySchema), this.pipelineController.runById);
    this.router.put('/:id', validate(updatePipelineSchema), this.pipelineController.update);
    this.router.patch('/:id', validate(updatePipelineMetadataSchema), this.pipelineController.updatePipelineMetadata);
    this.router.patch('/:id/status', validate(updatePipelineStatusSchema), this.pipelineController.updatePipelineStatus);
    this.router.delete('/:id', validate(pipelineDeleteSchema), this.pipelineController.delete);
  }

  public get(): Router {
    return this.router;
  }
};