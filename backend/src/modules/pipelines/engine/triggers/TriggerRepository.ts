import { and, eq, getTableColumns, lte } from "drizzle-orm";

import type { ICradle } from "../../../../container.js";
import { pipelines } from "../../../../db/schema/pipelines.js";
import { Trigger, triggers, type DbPipelineTriggerInsert, type DbPipelineTriggerSelect } from "../../../../db/schema/triggers.js";
import type { DbClient, DbTransaction } from "../../../../db/db.js";
import { mapDbError } from "../../../../db/dbErrorMapper.js";


export class TriggerRepository {
  private readonly db: ICradle['db'];

  public constructor({ db }: ICradle) {
    this.db = db;
  }

  private getQueryClient(tx?: DbTransaction): DbClient {
    return tx ?? this.db;
  }

  public async getScheduleTriggersByPipelineId(pipelineId: string) {
    try {
      const rows = await this.db
        .select()
        .from(triggers)
        .where(
          and(
            eq(triggers.pipelineId, pipelineId),
            eq(triggers.type, Trigger.SCHEDULE)
          )
        );

      return rows;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async create(trigger: DbPipelineTriggerInsert, tx?: DbTransaction) {
    const queryClient = this.getQueryClient(tx);
    try {
      await queryClient.insert(triggers).values(trigger);
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async deleteByPipelineId(pipelineId: string, tx?: DbTransaction) {
    const queryClient = this.getQueryClient(tx);
    try {
      await queryClient.delete(triggers).where(eq(triggers.pipelineId, pipelineId));
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async getScheduledReadyToRun(): Promise<DbPipelineTriggerSelect[]> {
    try {
      return await this.db
        .select({
          ...getTableColumns(triggers)
        })
        .from(triggers)
        .innerJoin(pipelines, eq(triggers.pipelineId, pipelines.id))
        .where(
          and(
            eq(pipelines.isActive, true),
            eq(triggers.type, Trigger.SCHEDULE),
            lte(triggers.nextRunAt, new Date()),
          )
        );
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async updateNextRunTime(triggerId: string, nextRunAt: Date) {
    try {
      await this.db
        .update(triggers)
        .set({ nextRunAt })
        .where(eq(triggers.id, triggerId));
    }
    catch (err) {
      throw mapDbError(err);
    }
  }
};