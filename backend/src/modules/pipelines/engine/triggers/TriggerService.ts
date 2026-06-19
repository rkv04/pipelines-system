import { CronExpressionParser } from 'cron-parser';
import type { DbNodeInsert } from "../../../../db/schema/nodes.js";
import { Trigger, type DbPipelineTriggerInsert, type TriggerType } from "../../../../db/schema/triggers.js";
import type { ICradle } from '../../../../container.js';
import type { TriggerScheduleNodeConfig } from '../nodes/trigger-schedule/trigger-schedule.types.js';
import { TriggerManualNode } from '../nodes/trigger-manual/TriggerManualNode.js';
import { TriggerScheduleNode } from '../nodes/trigger-schedule/TriggerScheduleNode.js';


export class TriggerService {
  private readonly triggerRepository: ICradle['triggerRepository'];

  public constructor({ triggerRepository }: ICradle) {
    this.triggerRepository = triggerRepository;
  }

  public async updateNextRunTime(triggerId: string, cronExpression: string, timezone: string): Promise<void> {
    const nextRunAt = this.calculateNextRunAt(cronExpression, timezone);
    await this.triggerRepository.updateNextRunTime(triggerId, nextRunAt);
  }

  public async refreshScheduleTriggers(pipelineId: string) {
    const triggers = await this.triggerRepository.getScheduleTriggersByPipelineId(pipelineId);
    for (const trigger of triggers) {
      await this.updateNextRunTime(trigger.id, trigger.cronExpression!, trigger.timezone);
    }
  }

  public buildTriggerEntry(pipelineId: string, triggerNode: DbNodeInsert): DbPipelineTriggerInsert {
    switch (triggerNode.type) {
      case TriggerScheduleNode.Type:
        const config = triggerNode.config as TriggerScheduleNodeConfig;
        return {
          pipelineId,
          type: triggerNode.type as TriggerType,
          cronExpression: config.cronExpression,
          timezone: config.timezone,
          nextRunAt: this.calculateNextRunAt(config.cronExpression, config.timezone)
        };
      case TriggerManualNode.Type:
        return {
          pipelineId,
          type: triggerNode.type as TriggerType
        };
      default:
        throw new Error(`Unknown trigger type: ${triggerNode.type}`);
    }
  }

  public calculateNextRunAt(cronExpression: string, timezone: string): Date {
    return CronExpressionParser.parse(cronExpression, { tz: timezone }).next().toDate();
  }
};