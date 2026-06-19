import { asClass } from 'awilix';

import { PipelineRepository } from './PipelineRepository.js';
import { PipelineService } from './PipelineService.js';
import { PipelineController } from './PipelineController.js';
import { PipelineRouter } from './PipelineRouter.js';
import { InMemoryPipelineQueue } from './engine/execution/InMemoryPipelineQueue.js';
import { PipelineExecutor } from './engine/execution/PipelineExecutor.js';
import { PipelineDispatcher } from './engine/execution/PipelineDispatcher.js';
import { PipelineScheduler } from './engine/execution/PipelineScheduler.js';
import type { PipelineIdType } from './engine/execution/Pipeline.js';
import type { PipelineQueue } from './engine/execution/PipelineQueue.js';


export interface IPipelineCradle {
  pipelineRepository: PipelineRepository;
  pipelineService: PipelineService;
  pipelineController: PipelineController;
  pipelineRouter: PipelineRouter;
  pipelineQueue: PipelineQueue<PipelineIdType>;
  pipelineExecutor: PipelineExecutor;
  pipelineDispatcher: PipelineDispatcher;
  pipelineScheduler: PipelineScheduler;
}

export const pipelineModule = {
  pipelineRepository: asClass(PipelineRepository).singleton(),
  pipelineService: asClass(PipelineService).singleton(),
  pipelineController: asClass(PipelineController).singleton(),
  pipelineRouter: asClass(PipelineRouter).singleton(),
  pipelineQueue: asClass(InMemoryPipelineQueue).singleton(),
  pipelineExecutor: asClass(PipelineExecutor).singleton(),
  pipelineDispatcher: asClass(PipelineDispatcher).singleton(),
  pipelineScheduler: asClass(PipelineScheduler).singleton(),
};