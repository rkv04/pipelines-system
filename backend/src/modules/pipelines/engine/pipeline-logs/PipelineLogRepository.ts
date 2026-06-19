import { count, desc, eq } from "drizzle-orm";
import type { ICradle } from "../../../../container.js";
import { nodeExecutions, type DbNodeExecutionInsert } from "../../../../db/schema/nodeExecutions.js";
import { pipelineRuns, type DbPipelineRunInsert } from "../../../../db/schema/pipelineRuns.js";
import { mapDbError } from "../../../../db/dbErrorMapper.js";


export class PipelineLogRepository {
  private readonly db: ICradle['db'];

  public constructor({ db }: ICradle) {
    this.db = db;
  }

  public async createRunLog(pipelineRun: DbPipelineRunInsert) {
    try {
      const [row] = await this.db
        .insert(pipelineRuns)
        .values(pipelineRun)
        .returning({ id: pipelineRuns.id });

      return row!.id;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async createNodeErrorLog(nodeError: DbNodeExecutionInsert) {
    await this.db.insert(nodeExecutions).values(nodeError);
  }

  public async getNodeErrorsByRunId(runId: string) {
    try {
      const rows = await this.db
        .select({
          nodeId: nodeExecutions.nodeId,
          error: nodeExecutions.error,
          encryptedSnapshot: nodeExecutions.encryptedSnapshot
        })
        .from(nodeExecutions)
        .where(eq(nodeExecutions.runId, runId));

      return rows;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async getRunsByPipelineId(pipelineId: string, limit: number, page: number) {
    try {
      const offset = (page - 1) * limit;
      const rows = await this.db
        .select({
          id: pipelineRuns.id,
          status: pipelineRuns.status,
          runAt: pipelineRuns.runAt
        })
        .from(pipelineRuns)
        .where(eq(pipelineRuns.pipelineId, pipelineId))
        .orderBy(desc(pipelineRuns.runAt))
        .limit(limit)
        .offset(offset);

      const [row] = await this.db
        .select({ total: count() })
        .from(pipelineRuns)
        .where(eq(pipelineRuns.pipelineId, pipelineId))

      return { data: rows, total: row!.total };
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async getLastRunStatusByPipelineId(pipelineId: string) {
    
  }
};