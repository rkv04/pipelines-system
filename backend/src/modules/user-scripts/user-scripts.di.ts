import { asClass } from 'awilix';

import { UserScriptRepository } from './UserScriptRepository.js';
import { UserScriptService } from './UserScriptService.js';
import { UserScriptController } from './UserScriptController.js';
import { UserScriptRouter } from './UserScriptRouter.js';


export interface IUserScriptCradle {
  userScriptRepository: UserScriptRepository;
  userScriptService: UserScriptService;
  userScriptController: UserScriptController;
  userScriptRouter: UserScriptRouter;
};

export const userScriptModule = {
  userScriptRepository: asClass(UserScriptRepository).singleton(),
  userScriptService: asClass(UserScriptService).singleton(),
  userScriptController: asClass(UserScriptController).singleton(),
  userScriptRouter: asClass(UserScriptRouter).singleton(),
};