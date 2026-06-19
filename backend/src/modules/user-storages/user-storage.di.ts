import { asClass } from "awilix";

import { UserStorageRepository } from "./UserStorageRepository.js";
import { UserStorageService } from "./UserStorageService.js";
import { UserStorageController } from "./UserStorageController.js";
import { UserStorageRouter } from "./UserStorageRouter.js";


export interface IUserStorageCradle {
  userStorageRepository: UserStorageRepository;
  userStorageService: UserStorageService;
  userStorageController: UserStorageController;
  userStorageRouter: UserStorageRouter;
}

export const userStorageModule = {
  userStorageRepository: asClass(UserStorageRepository).singleton(),
  userStorageService: asClass(UserStorageService).singleton(),
  userStorageController: asClass(UserStorageController).singleton(),
  userStorageRouter: asClass(UserStorageRouter).singleton()
};