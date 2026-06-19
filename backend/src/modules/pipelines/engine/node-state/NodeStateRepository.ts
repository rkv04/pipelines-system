import { and, eq, inArray } from "drizzle-orm";

import type { ICradle } from "../../../../container.js";
import { nodeStates } from "../../../../db/schema/nodeStates.js";
import { mapDbError } from "../../../../db/dbErrorMapper.js";
import type { DbClient, DbTransaction } from "../../../../db/db.js";


export class NodeStateRepository {
  private readonly db: ICradle['db'];

  public constructor({ db }: ICradle) {
    this.db = db;
  }

  private getQueryClient(tx?: DbTransaction): DbClient {
    return tx ?? this.db;
  }

  public async getState(nodeId: string, pipelineId: string): Promise<unknown | null> {
    try {
      const [row] = await this.db
        .select()
        .from(nodeStates)
        .where(
          and(
            eq(nodeStates.nodeId, nodeId),
            eq(nodeStates.pipelineId, pipelineId)
          ))
        .limit(1);

      return row?.state ?? null;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async upsertState(nodeId: string, pipelineId: string, state: unknown) {
    try {
      await this.db
        .insert(nodeStates)
        .values({
          nodeId,
          pipelineId,
          state
        })
        .onConflictDoUpdate({
          target: [nodeStates.nodeId, nodeStates.pipelineId],
          set: { state, updatedAt: new Date() }
        });
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async deleteState(nodeId: string, pipelineId: string) {
    try {
      await this.db
        .delete(nodeStates)
        .where(
          and(
            eq(nodeStates.nodeId, nodeId),
            eq(nodeStates.pipelineId, pipelineId)
          ));
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async deleteStatesByIds(nodeIds: string[], pipelineId: string, tx?: DbTransaction) {
    const queryClient = this.getQueryClient(tx);
    try {
      await queryClient
        .delete(nodeStates)
        .where(
          and(
            eq(nodeStates.pipelineId, pipelineId),
            inArray(nodeStates.nodeId, nodeIds)
          )
        );
    }
    catch (err) {
      throw mapDbError(err);
    }
  }
}