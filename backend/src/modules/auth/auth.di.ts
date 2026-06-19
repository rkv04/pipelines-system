import { asClass } from 'awilix';
import { AuthRepository } from './AuthRepository.js';
import { AuthService } from './AuthService.js';
import { AuthController } from './AuthController.js';
import { AuthRouter } from './AuthRouter.js';
import { UserRepository } from '../users/UserRepository.js';
import { UserService } from '../users/UserService.js';


export interface IAuthCradle {
  authRepository: AuthRepository;
  authService: AuthService;
  authController: AuthController;
  authRouter: AuthRouter;
  userRepository: UserRepository;
  userService: UserService;
}

export const authModule = {
  authRepository: asClass(AuthRepository).singleton(),
  authService: asClass(AuthService).singleton(),
  authController: asClass(AuthController).singleton(),
  authRouter: asClass(AuthRouter).singleton(),
  userRepository: asClass(UserRepository).singleton(),
  userService: asClass(UserService).singleton(),
};