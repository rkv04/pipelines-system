import type { ICradle } from "../../container.js";
import type { CreateUserParams } from "./user.types.js";


export class UserService {
  private userRepository: ICradle['userRepository'];

  public constructor({ userRepository }: ICradle) {
    this.userRepository = userRepository;
  }

  
};