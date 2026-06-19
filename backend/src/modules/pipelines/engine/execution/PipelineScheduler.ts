import cron from 'node-cron';
import type { ICradle } from '../../../../container.js';


export class PipelineScheduler {
  private pipelineService: ICradle['pipelineService'];

  public constructor({ pipelineService }: ICradle) {
    this.pipelineService = pipelineService;
  }

  public async start() {
    cron.schedule('* * * * *', async () => {
      await this.pipelineService.runScheduledPipelines();
    });
  }
};