import { Router } from "express";

import type { ICradle } from "../../container.js";
import { authenticate } from "../../common/middleware/authenticate.js";
import { validate } from "../../common/middleware/validate.js";

import {
  createCredentialSchema,
  deleteCredentialSchema,
  queryCredentialSchema,
  updateCredentialSchema
} from "./credential.types.js";


export class CredentialRouter {
  private router: Router = Router();
  private credentialController: ICradle['credentialController'];

  public constructor({ credentialController }: ICradle) {
    this.credentialController = credentialController;
    this.router.use(authenticate);
    this.setupRoutes();
  }

  private setupRoutes() {
    this.router.get('/', this.credentialController.getAll);
    this.router.get('/:id', validate(queryCredentialSchema), this.credentialController.getById);
    this.router.post('/', validate(createCredentialSchema), this.credentialController.create);
    this.router.put('/:id', validate(updateCredentialSchema), this.credentialController.update);
    this.router.delete('/:id', validate(deleteCredentialSchema), this.credentialController.delete);
  }

  public get(): Router {
    return this.router;
  }
};