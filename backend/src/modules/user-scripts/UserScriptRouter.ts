import { Router } from "express";

import type { ICradle } from "../../container.js";
import { authenticate } from "../../common/middleware/authenticate.js";
import { validate } from "../../common/middleware/validate.js";
import { uploadScript } from "../../common/middleware/uploadScript.js";
import { createScriptSchema, deleteScriptSchema, downloadScriptSchema, queryScriptSchema, updateScriptSchema } from "./script.types.js";


export class UserScriptRouter {
  private router: Router = Router();
  private userScriptController: ICradle['userScriptController'];

  public constructor({ userScriptController }: ICradle) {
    this.userScriptController = userScriptController;
    this.router.use(authenticate);
    this.setupRoutes();
  }

  private setupRoutes() {
    this.router.get('/', this.userScriptController.getAll);
    this.router.get('/:id', validate(queryScriptSchema), this.userScriptController.getById);
    this.router.get('/:id/file', validate(downloadScriptSchema), this.userScriptController.getFile);
    this.router.post('/', uploadScript.single('file'), validate(createScriptSchema), this.userScriptController.create);
    this.router.put('/:id', uploadScript.single('file'), validate(updateScriptSchema), this.userScriptController.update);
    this.router.delete('/:id', validate(deleteScriptSchema), this.userScriptController.delete);
  }

  public get(): Router {
    return this.router;
  }
};