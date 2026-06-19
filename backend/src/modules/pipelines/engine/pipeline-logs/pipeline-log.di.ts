import { asClass } from "awilix";
import { PipelineLogRepository } from "./PipelineLogRepository.js";
import { PipelineLogService } from "./PipelineLogService.js";


export interface IPipelineLogCradle {
  pipelineLogRepository: PipelineLogRepository;
  pipelineLogService: PipelineLogService;
}

export const pipelineLogSubmodule = {
  pipelineLogRepository: asClass(PipelineLogRepository).singleton(),
  pipelineLogService: asClass(PipelineLogService).singleton()
};