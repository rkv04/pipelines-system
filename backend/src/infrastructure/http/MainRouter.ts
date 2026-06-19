import { Router } from 'express';

import { type ICradle } from '../../container.js';


export class MainRouter {
  private router: Router = Router();

  private pipelineRouter: ICradle['pipelineRouter'];
  private authRouter: ICradle['authRouter'];
  private credentialRouter: ICradle['credentialRouter'];
  private userScriptRouter: ICradle['userScriptRouter'];
  private userStorageRouter: ICradle['userStorageRouter'];

  public constructor({
    pipelineRouter,
    authRouter,
    credentialRouter,
    userScriptRouter,
    userStorageRouter
  }: ICradle) {
    this.pipelineRouter = pipelineRouter;
    this.authRouter = authRouter;
    this.credentialRouter = credentialRouter;
    this.userScriptRouter = userScriptRouter;
    this.userStorageRouter = userStorageRouter;

    this.setupRouters();
  }

  private setupRouters() {
    this.router.use('/auth', this.authRouter.get());
    this.router.use('/pipelines', this.pipelineRouter.get());
    this.router.use('/credentials', this.credentialRouter.get());
    this.router.use('/scripts', this.userScriptRouter.get());
    this.router.use('/storages', this.userStorageRouter.get());
  }

  private setupMiddleware() {

  }

  public get(): Router {
    return this.router;
  }
};