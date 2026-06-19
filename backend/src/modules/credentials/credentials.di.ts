import { asClass } from 'awilix';
import { CredentialRepository } from './CredentialRepository.js';
import { CredentialService } from './CredentialService.js';
import { CredentialController } from './CredentialController.js';
import { CredentialRouter } from './CredentialRouter.js';
import { CredentialManager } from './CredentialManager.js';


export interface ICredentialCradle {
  credentialRepository: CredentialRepository;
  credentialService: CredentialService;
  credentialController: CredentialController;
  credentialRouter: CredentialRouter;
  credentialManager: CredentialManager;
}

export const credentialModule = {
  credentialRepository: asClass(CredentialRepository).singleton(),
  credentialService: asClass(CredentialService).singleton(),
  credentialController: asClass(CredentialController).singleton(),
  credentialRouter: asClass(CredentialRouter).singleton(),
  credentialManager: asClass(CredentialManager).singleton()
};