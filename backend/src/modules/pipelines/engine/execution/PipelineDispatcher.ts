import type { PipelineData } from './PipelineContext.js';
import type { ICradle } from '../../../../container.js';
import { NodeExecutionError } from '../../../../common/exceptions/AppErrors.js';


export class PipelineDispatcher {
  private pipelineQueue: ICradle['pipelineQueue'];
  private pipelineService: ICradle['pipelineService'];
  private pipelineExecutor: ICradle['pipelineExecutor'];

  private readonly MAX_CONCURRENT = 5;
  private activeCount = 0;

  public constructor({ pipelineQueue, pipelineService, pipelineExecutor }: ICradle) {
    this.pipelineQueue = pipelineQueue;
    this.pipelineService = pipelineService;
    this.pipelineExecutor = pipelineExecutor;
  }

  public async start() {
    while (true) {

      while (this.activeCount >= this.MAX_CONCURRENT) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }

      let pipelineId: string;
      try {
        pipelineId = await this.pipelineQueue.dequeue();
      } catch (err) {
        console.error('[Queue error]', err);
        continue;
      }

      this.runPipeline(pipelineId);
    }
  }

  private async runPipeline(pipelineId: string) {
    this.activeCount += 1;
    try {
      const pipeline = await this.pipelineService.getById(pipelineId);
      if (!pipeline) {
        console.error(`Pipeline ${pipelineId} not found`);
        return;
      }

      const initialData: PipelineData = {};
      await this.pipelineExecutor.execute(pipeline, initialData);
    }
    catch (err) {
      if (err instanceof NodeExecutionError) return;
      console.error(`[System error] Pipeline ${pipelineId}:`, err);
    }
    finally {
      this.activeCount -= 1;
    }
  }
}