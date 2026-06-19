import { asClass } from 'awilix';

import { NodeFactory } from './NodeFactory.js';
import { PipelineFactory } from './PipelineFactory.js';


export interface IFactoryCradle {
  nodeFactory: NodeFactory;
  pipelineFactory: PipelineFactory;
}

export const factorySubmodule = {
  nodeFactory: asClass(NodeFactory).singleton(),
  pipelineFactory: asClass(PipelineFactory).singleton()
};