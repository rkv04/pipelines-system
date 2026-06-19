import { createContainer, asValue, asClass } from 'awilix';

import { db, type DbInstance } from './db/db.js';
import { HttpServer } from './infrastructure/http/HttpServer.js';
import { MainRouter } from './infrastructure/http/MainRouter.js';
import { LocalStorageProvider } from './infrastructure/storage/LocalStorageProvider.js';
import { authModule, type IAuthCradle } from './modules/auth/auth.di.js';
import { pipelineModule, type IPipelineCradle } from './modules/pipelines/pipelines.di.js';
import { credentialModule, type ICredentialCradle } from './modules/credentials/credentials.di.js';
import { userScriptModule, type IUserScriptCradle } from './modules/user-scripts/user-scripts.di.js';
import { userStorageModule, type IUserStorageCradle } from './modules/user-storages/user-storage.di.js';
import { nodeStateSubmodule, type INodeStateCradle } from './modules/pipelines/engine/node-state/node-state.di.js';
import { triggerSubmodule, type ITriggerCradle } from './modules/pipelines/engine/triggers/trigger.di.js';
import { factorySubmodule, type IFactoryCradle } from './modules/pipelines/engine/factories/factories.di.js';
import { HttpClient } from './infrastructure/http/HttpClient.js';
import { EmailService } from './infrastructure/email/EmailService.js';
import { pipelineLogSubmodule, type IPipelineLogCradle } from './modules/pipelines/engine/pipeline-logs/pipeline-log.di.js';


export interface ICradle extends
  IAuthCradle,
  IPipelineCradle,
  ICredentialCradle,
  IUserScriptCradle,
  IUserStorageCradle,
  INodeStateCradle,
  ITriggerCradle,
  IFactoryCradle,
  IPipelineLogCradle
{
  db: DbInstance;
  mainRouter: MainRouter;
  httpServer: HttpServer;
  httpClient: HttpClient;
  emailService: EmailService;
  storageProvider: LocalStorageProvider;
}

export const setupContainer = () => {
  const container = createContainer<ICradle>();

  container.register({
    db: asValue(db),
    mainRouter: asClass(MainRouter).singleton(),
    httpServer: asClass(HttpServer).singleton(),
    httpClient: asClass(HttpClient).singleton(),
    emailService: asClass(EmailService).singleton(),
    storageProvider: asClass(LocalStorageProvider).singleton(),

    ...authModule,

    ...pipelineModule,
    ...nodeStateSubmodule,
    ...triggerSubmodule,
    ...factorySubmodule,
    ...pipelineLogSubmodule,

    ...credentialModule,
    ...userScriptModule,
    ...userStorageModule,
  });

  return container;
};