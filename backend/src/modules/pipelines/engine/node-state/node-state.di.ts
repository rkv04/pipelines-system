import { asClass } from "awilix";

import { NodeStateRepository } from "./NodeStateRepository.js";
import { NodeStateService } from "./NodeStateService.js";


export interface INodeStateCradle {
  nodeStateRepository: NodeStateRepository;
  nodeStateService: NodeStateService;
}

export const nodeStateSubmodule = {
  nodeStateRepository: asClass(NodeStateRepository).singleton(),
  nodeStateService: asClass(NodeStateService).singleton()
};