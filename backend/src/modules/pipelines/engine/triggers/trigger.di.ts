import { asClass } from 'awilix';
import { TriggerRepository } from './TriggerRepository.js';
import { TriggerService } from './TriggerService.js';


export interface ITriggerCradle {
  triggerRepository: TriggerRepository;
  triggerService: TriggerService;
};

export const triggerSubmodule = {
  triggerRepository: asClass(TriggerRepository).singleton(),
  triggerService: asClass(TriggerService).singleton()
};