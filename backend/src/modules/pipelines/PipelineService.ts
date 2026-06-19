import { v7 as uuidv7 } from 'uuid'
import { MultiDirectedGraph } from 'graphology';
import { hasCycle } from 'graphology-dag';
import { countConnectedComponents } from 'graphology-components';
import isEqual from 'lodash/isEqual.js';

import type { ICradle } from "../../container.js";
import type { Pipeline, PipelineIdType } from "./engine/execution/Pipeline.js";
import type { CreatePipelineDto, UpdatePipelineDto, UpdatePipelineMetadata, UpdatePipelineStatusDto } from "./pipeline.types.js";
import { type DbNodeInsert } from '../../db/schema/nodes.js';
import { NotFoundError, ValidationError } from '../../common/exceptions/HttpErrors.js';


export class PipelineService {
  private pipelineQueue: ICradle['pipelineQueue'];
  private pipelineRepository: ICradle['pipelineRepository'];
  private triggerRepository: ICradle['triggerRepository'];
  private nodeStateRepository: ICradle['nodeStateRepository'];
  private triggerService: ICradle['triggerService'];

  public constructor({
    pipelineQueue,
    pipelineRepository,
    triggerRepository,
    triggerService,
    nodeStateRepository
  }: ICradle) {
    this.pipelineQueue = pipelineQueue;
    this.pipelineRepository = pipelineRepository;
    this.triggerRepository = triggerRepository;
    this.nodeStateRepository = nodeStateRepository;
    this.triggerService = triggerService;
  }

  public async getById(id: PipelineIdType): Promise<Pipeline | null> {
    return this.pipelineRepository.getById(id);
  }

  public async getMetadataById(pipelineId: string, userId: string) {
    const pipelineMetadata = await this.pipelineRepository.getMetadataById(pipelineId, userId);
    if (!pipelineMetadata) {
      throw new NotFoundError();
    }
    return pipelineMetadata;
  }

  public async getPipelinesInfo(userId: string) {
    return await this.pipelineRepository.getPipelinesInfo(userId);
  }

  public async getRawById(pipelineId: string, userId: string) {
    const pipeline = await this.pipelineRepository.getRawById(pipelineId);
    if (!pipeline) {
      throw new NotFoundError('NOT_FOUND');
    }
    const { pipelineInfo, nodes, edges } = pipeline;
    return {
      pipelineInfo: {
        name: pipelineInfo.name,
        isActive: pipelineInfo.isActive
      },
      nodes,
      edges
    };
  }

  public async create(pipeline: CreatePipelineDto, userId: string) {
    const pipelineId = uuidv7();

    await this.pipelineRepository.create({
      id: pipelineId,
      name: pipeline.name,
      userId
    });

    return { id: pipelineId };
  }

  public async updatePipelineMetadata(pipelineId: string, pipeline: UpdatePipelineMetadata, userId: string) {
    const updatedMetadata = await this.pipelineRepository.updatePipelineMetadata({
      id: pipelineId,
      name: pipeline.name,
      userId
    });
    return updatedMetadata;
  }

  public async updatePipelineStatus(pipelineId: string, userId: string, status: UpdatePipelineStatusDto) {
    await this.pipelineRepository.updatePipelineStatus(pipelineId, status.active);
    if (status.active) {
      await this.triggerService.refreshScheduleTriggers(pipelineId);
    }
  }

  public async update(pipelineId: string, userId: string, pipeline: UpdatePipelineDto) {
    this.validatePipeline(pipeline);

    const existingPipeline = await this.pipelineRepository.getRawById(pipelineId);
    if (!existingPipeline) {
      throw new NotFoundError('NOT_FOUND');
    }

    const existingNodeIds = new Set(existingPipeline.nodes.map(node => node.id));
    const incomingNodeIds = new Set(pipeline.nodes.map(node => node.id));

    const nodesIdsToDelete = [...existingNodeIds].filter(id => !incomingNodeIds.has(id));
    const nodesIdsToResetState: string[] = [];
    for (const node of pipeline.nodes) {
      const existingNode = existingPipeline.nodes.find(e => e.id === node.id);
      if (existingNode && !this.configMatch(node.config, existingNode.config)) {
        nodesIdsToResetState.push(node.id);
      }
    }

    const nodesToUpsert = pipeline.nodes.map(node => ({ ...node, pipelineId }));
    const edgesToInsert = pipeline.edges.map(edge => ({ ...edge, pipelineId }));
    const triggerNode = this.getTriggerNode(nodesToUpsert);

    await this.pipelineRepository.withTransaction(async (tx) => {
      if (nodesIdsToDelete.length) {
        await this.pipelineRepository.deleteNodesByIds(nodesIdsToDelete, tx);
      }
      if (nodesIdsToResetState.length) {
        await this.nodeStateRepository.deleteStatesByIds(nodesIdsToResetState, pipelineId, tx);
      }

      await this.pipelineRepository.upsertNodes(nodesToUpsert, tx);

      await this.pipelineRepository.deleteEdgesByPipelineId(pipelineId, tx);
      await this.pipelineRepository.insertEdges(edgesToInsert, tx);

      await this.triggerRepository.deleteByPipelineId(pipelineId, tx);
      const triggerEntry = this.triggerService.buildTriggerEntry(pipelineId, triggerNode!);
      await this.triggerRepository.create(triggerEntry, tx);
    });

    return { id: pipelineId };
  }

  public async delete(pipelineId: string, userId: string) {
    await this.pipelineRepository.deletePipelineById(pipelineId, userId);
  }

  private getTriggerNode(nodes: DbNodeInsert[]): DbNodeInsert | null {
    const triggerNode = nodes.find(node => node.type.includes('trigger'));
    if (!triggerNode) return null;
    return triggerNode;
  }

  private configMatch(newConfig: unknown, oldConfig: unknown): boolean {
    return isEqual(newConfig, oldConfig);
  }

  private validatePipeline(pipeline: UpdatePipelineDto) {
    const graph = new MultiDirectedGraph({ allowSelfLoops: false });

    for (const node of pipeline.nodes) {
      graph.addNode(node.id);
    }

    for (const edge of pipeline.edges) {
      graph.addEdge(edge.sourceNodeId, edge.targetNodeId);
    }

    const triggerNodes = pipeline.nodes.filter(n => n.type.includes('trigger'));
    if (triggerNodes.length !== 1) {
      throw new ValidationError({ graph: ['A pipeline must contain only one trigger'] });
    }

    const triggerNode = triggerNodes[0];

    const triggerHasOutgoing = pipeline.edges.some(e => e.sourceNodeId === triggerNode!.id);
    if (!triggerHasOutgoing) {
      throw new ValidationError({ graph: ['Trigger node must have at least one outgoing connection'] });
    }

    const nodesWithoutIncoming = pipeline.nodes.filter(node => {
      if (node.id === triggerNode!.id) return false;
      return !pipeline.edges.some(e => e.targetNodeId === node.id);
    });

    if (nodesWithoutIncoming.length > 0) {
      throw new ValidationError({ graph: ['All nodes except trigger must have at least one incoming connection'] });
    }

    if (countConnectedComponents(graph) !== 1) {
      throw new ValidationError({ graph: ['The pipeline must be a connected graph'] });
    }

    if (hasCycle(graph)) {
      throw new ValidationError({ graph: ['The pipeline must not contain loops'] });
    }
  }

  public async runScheduledPipelines() {
    const scheduledTriggers = await this.triggerRepository.getScheduledReadyToRun();
    if (scheduledTriggers.length === 0) return;

    for (const trigger of scheduledTriggers) {
      await this.pipelineQueue.enqueue(trigger.pipelineId);
      await this.triggerService.updateNextRunTime(trigger.id, trigger.cronExpression!, trigger.timezone);
    }
  }

  public async runPipelineManually(id: PipelineIdType, userId: string) {
    const exists = await this.pipelineRepository.existsByUser(id, userId);
    if (!exists) {
      throw new NotFoundError('NOT_FOUND');
    }
    await this.pipelineQueue.enqueue(id);
  }
};