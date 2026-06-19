import { Router } from "express";

import type { ICradle } from "../../container.js";
import { authenticate } from "../../common/middleware/authenticate.js";
import { validate } from "../../common/middleware/validate.js";

import {
  clearStorageSchema,
  createStorageSchema,
  deleteRecordSchema,
  deleteStorageSchema,
  storageDataQuerySchema,
  storageQuerySchema,
  updateStorageSchema
} from "./user-storage.types.js";


export class UserStorageRouter {
  private router: Router = Router();
  private userStorageController: ICradle['userStorageController'];

  public constructor({ userStorageController }: ICradle) {
    this.userStorageController = userStorageController;
    this.router.use(authenticate);
    this.setupRoutes();
  }

  private setupRoutes() {
    this.router.get('/', this.userStorageController.getAll);
    this.router.get('/:id', validate(storageQuerySchema), this.userStorageController.getById);
    this.router.get('/:id/data', validate(storageDataQuerySchema), this.userStorageController.getStorageData);
    this.router.get('/:id/export', validate(storageDataQuerySchema), this.userStorageController.exportData);
    this.router.post('/', validate(createStorageSchema), this.userStorageController.create);
    this.router.put('/:id', validate(updateStorageSchema), this.userStorageController.update);
    this.router.delete('/:id', validate(deleteStorageSchema), this.userStorageController.delete);
    this.router.delete('/:id/data', validate(clearStorageSchema), this.userStorageController.clearStorage);
    this.router.delete('/:storageId/:recordId', validate(deleteRecordSchema), this.userStorageController.deleteRecord);
  }

  public get(): Router {
    return this.router;
  }
};