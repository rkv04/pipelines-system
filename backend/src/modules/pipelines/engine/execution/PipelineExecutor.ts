import type { PipelineData, NodeExecutionResult, PipelineContext } from './PipelineContext.js';
import type { Pipeline } from './Pipeline.js';
import type { NodeIdType } from '../nodes/base/ExecutableNode.js';
import type { ICradle } from '../../../../container.js';
import { NodeError, NodeExecutionError } from '../../../../common/exceptions/AppErrors.js';


interface ExecutionTask {
  readonly nodeId: NodeIdType;
  readonly inputs: Record<string, PipelineData>;
};

interface ExecutionState {
  readonly inDegree: Map<string, number>;
  readonly pendingInputs: Map<string, Record<string, PipelineData>>;
  readonly pendingNodeStateUpdates: Map<string, unknown>;
  readonly readyQueue: ExecutionTask[];
};

export class PipelineExecutor {
  private readonly nodeStateService: ICradle['nodeStateService'];
  private readonly pipelineLogService: ICradle['pipelineLogService'];

  public constructor({ nodeStateService, pipelineLogService }: ICradle) {
    this.nodeStateService = nodeStateService;
    this.pipelineLogService = pipelineLogService;
  }

  public async execute(pipeline: Pipeline, data: PipelineData): Promise<void> {
    const now = new Date();

    const ctx: PipelineContext = {
      pipelineId: pipeline.id,
      userId: pipeline.userId,
      meta: {
        timestamp: now.toISOString(),
        date: now.toLocaleDateString('ru-RU'),
        time: now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
        datetime: now.toLocaleString('ru-RU', { dateStyle: 'short', timeStyle: 'short' })
      }
    };
    
    const state = this.initExecutionState(pipeline, data);

    try {
      while (state.readyQueue.length > 0) {
        const batch = state.readyQueue.splice(0, state.readyQueue.length);
        const results = await Promise.all(
          batch.map(task => this.executeTask(task, pipeline, ctx))
        );
        this.enqueueNextTasks(results, pipeline, state);
      }

      await this.updateNodeStates(state.pendingNodeStateUpdates, pipeline.id);
      await this.pipelineLogService.createRunLog(pipeline.id, 'success', now);
    }
    catch (err) {
      if (err instanceof NodeExecutionError) {
        const runId = await this.pipelineLogService.createRunLog(err.pipelineId, 'failed', now);
        await this.pipelineLogService.createNodeErrorLog(runId, err.nodeId, err.message, err.inputSnapshot);
      }
      throw err;
    }
  }

  private initExecutionState(pipeline: Pipeline, data: PipelineData): ExecutionState {
    const inDegree: Map<string, number> = new Map();

    for (const nodeId of pipeline.graph.nodeIds()) {
      const incomingConnections = pipeline.graph.getIncomingConnections(nodeId);
      inDegree.set(nodeId, incomingConnections.length);
    }

    const entryNodeId = pipeline.graph.nodeIds()
      .find(nodeId => pipeline.graph.getIncomingConnections(nodeId).length === 0)!;

    return {
      inDegree,
      pendingInputs: new Map(),
      pendingNodeStateUpdates: new Map(),
      readyQueue: [{
        nodeId: entryNodeId,
        inputs: { default: data }
      }]
    };
  }

  private async executeTask(
    task: ExecutionTask,
    pipeline: Pipeline,
    ctx: PipelineContext
  ): Promise<{ task: ExecutionTask; nodeResult: NodeExecutionResult }> {
    const node = pipeline.graph.getNode(task.nodeId);

    try {
      const nodeResult = await node.execute(task.inputs, ctx);
      return { task, nodeResult };
    }
    catch (err) {
      if (err instanceof NodeError) {
        throw new NodeExecutionError(err.message, task.nodeId, pipeline.id, task.inputs);
      }
      throw err;
    }
  }

  private enqueueNextTasks(
    results: { task: ExecutionTask; nodeResult: NodeExecutionResult }[],
    pipeline: Pipeline,
    state: ExecutionState
  ): void {
    for (const { task, nodeResult } of results) {
      if (nodeResult.newState !== undefined) {
        state.pendingNodeStateUpdates.set(task.nodeId, nodeResult.newState);
      }

      const outgoingConnections = pipeline.graph.getOutgoingConnections(task.nodeId, nodeResult.outPort);

      for (const connection of outgoingConnections) {
        const accumulated = state.pendingInputs.get(connection.targetId) ?? {};
        accumulated[connection.targetPort] = nodeResult.data;
        state.pendingInputs.set(connection.targetId, accumulated);

        const remaining = state.inDegree.get(connection.targetId)! - 1;
        state.inDegree.set(connection.targetId, remaining);

        if (remaining === 0) {
          state.readyQueue.push({
            nodeId: connection.targetId,
            inputs: accumulated
          });
        }
      }
    }
  }

  private async updateNodeStates(
    pendingNodeStateUpdates: Map<string, unknown>,
    pipelineId: string
  ): Promise<void> {
    for (const [nodeId, state] of pendingNodeStateUpdates) {
      await this.nodeStateService.updateState(nodeId, pipelineId, state);
    }
  }
};