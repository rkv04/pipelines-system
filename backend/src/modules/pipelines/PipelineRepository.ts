import { eq, and, sql, SQL, inArray, desc } from 'drizzle-orm';

import { Pipeline, type PipelineIdType } from './engine/execution/Pipeline.js';
import { nodes, type DbNodeInsert, type DbNodeSelect } from '../../db/schema/nodes.js';
import { edges, type DbEdgeInsert } from '../../db/schema/edges.js';
import { pipelines, type DbPipelineInsert } from '../../db/schema/pipelines.js';
import type { ICradle } from '../../container.js';
import { mapDbError } from '../../db/dbErrorMapper.js';
import type { DbPipelineDataInsert, DbPipelineDataSelect } from './pipeline.types.js';
import type { DbClient, DbTransaction } from '../../db/db.js';
import { pipelineRuns } from '../../db/schema/pipelineRuns.js';
import { triggers } from '../../db/schema/triggers.js';


export type NodeRawData = DbNodeSelect;

export class PipelineRepository {
  private readonly db: ICradle['db'];
  private readonly pipelineFactory: ICradle['pipelineFactory'];

  public constructor({ db, pipelineFactory }: ICradle) {
    this.db = db;
    this.pipelineFactory = pipelineFactory;
  }

  private getQueryClient(tx?: DbTransaction): DbClient {
    return tx ?? this.db;

  }

  public async withTransaction<T>(cb: (tx: DbTransaction) => Promise<T>): Promise<T> {
    return await this.db.transaction(cb);
  }

  public async create(pipeline: DbPipelineInsert, tx?: DbTransaction) {
    const queryClient = this.getQueryClient(tx);
    try {
      await queryClient.insert(pipelines).values(pipeline);
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async getById(pipelineId: PipelineIdType): Promise<Pipeline | null> {
    try {
      const pipelineRawData = await this.getRawById(pipelineId)
      if (!pipelineRawData) return null;

      return this.pipelineFactory.create(pipelineRawData);
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async getRawById(pipelineId: string): Promise<DbPipelineDataSelect | null> {
    const [pipelineInfo] = await this.db
      .select()
      .from(pipelines)
      .where(eq(pipelines.id, pipelineId));

    if (!pipelineInfo) return null;

    const [pipelineNodes, pipelineEdges] = await Promise.all([
      this.db.select().from(nodes).where(eq(nodes.pipelineId, pipelineId)),
      this.db.select().from(edges).where(eq(edges.pipelineId, pipelineId))
    ]);

    return {
      pipelineInfo,
      nodes: pipelineNodes,
      edges: pipelineEdges
    };
  }

  public async getMetadataById(pipelineId: string, userId: string) {
    try {
      const [row] = await this.db
        .select({
          id: pipelines.id,
          name: pipelines.name
        })
        .from(pipelines)
        .where(
          and(
            eq(pipelines.id, pipelineId),
            eq(pipelines.userId, userId)
          )
        );

      return row ?? null;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async getPipelinesInfo(userId: string) {
    try {
      const rows = await this.db
        .selectDistinctOn([pipelines.id], {
          id: pipelines.id,
          name: pipelines.name,
          isActive: pipelines.isActive,
          lastRunAt: pipelineRuns.runAt,
          nextRunAt: triggers.nextRunAt,
          lastStatus: pipelineRuns.status,
          createdAt: pipelines.createdAt
        })
        .from(pipelines)
        .leftJoin(pipelineRuns, eq(pipelines.id, pipelineRuns.pipelineId))
        .leftJoin(triggers, eq(pipelines.id, triggers.pipelineId))
        .where(eq(pipelines.userId, userId))
        .orderBy(pipelines.id, desc(pipelineRuns.runAt));

      return rows;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async insertNodes(nodesToInsert: DbNodeInsert[], tx?: DbTransaction) {
    const queryClient = this.getQueryClient(tx);
    try {
      await queryClient.insert(nodes).values(nodesToInsert);
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async upsertNodes(nodesToUpsert: DbNodeInsert[], tx?: DbTransaction) {
    const queryClient = this.getQueryClient(tx);
    try {
      await queryClient
        .insert(nodes)
        .values(nodesToUpsert)
        .onConflictDoUpdate({
          target: nodes.id,
          set: {
            type: sql`excluded.type`,
            config: sql`excluded.config`,
            positionX: sql`excluded.position_x`,
            positionY: sql`excluded.position_y`,
          }
        });
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async updatePipelineMetadata(pipeline: DbPipelineInsert) {
    try {
      const [row] = await this.db
        .update(pipelines)
        .set(pipeline)
        .where(eq(pipelines.id, pipeline.id!))
        .returning({
          id: pipelines.id,
          name: pipelines.name,
        });

      return row!;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async updatePipelineStatus(pipelineId: string, status: boolean) {
    try {
      await this.db
        .update(pipelines)
        .set({
          isActive: status
        })
        .where(eq(pipelines.id, pipelineId));
    }
    catch (err) {
      throw mapDbError(err);
    }
  }
  
  public async insertEdges(edgesToInsert: DbEdgeInsert[], tx?: DbTransaction) {
    const queryClient = this.getQueryClient(tx);
    try {
      await queryClient.insert(edges).values(edgesToInsert);
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async deleteNodesByIds(nodeIds: string[], tx?: DbTransaction) {
    const queryClient = this.getQueryClient(tx);
    try {
      await queryClient.delete(nodes).where(inArray(nodes.id, nodeIds));
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async deleteEdgesByPipelineId(pipelineId: string, tx?: DbTransaction) {
    const queryClient = this.getQueryClient(tx);
    try {
      await queryClient.delete(edges).where(eq(edges.pipelineId, pipelineId));
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async deletePipelineById(pipelineId: string, userId: string) {
    try {
      await this.db.
        delete(pipelines)
        .where(
          and(
            eq(pipelines.id, pipelineId),
            eq(pipelines.userId, userId)
          )
        );
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async existsByUser(pipelineId: string, userId: string): Promise<boolean> {
    try {
      const rows = await this.db
        .select({ id: pipelines.id })
        .from(pipelines)
        .where(and(
          eq(pipelines.id, pipelineId),
          eq(pipelines.userId, userId)
        ))
        .limit(1);

      return rows.length > 0;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }
};