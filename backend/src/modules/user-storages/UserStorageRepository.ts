import { and, asc, count, desc, eq, getTableColumns, gte, lte, notInArray, sql, SQL } from "drizzle-orm";

import type { ICradle } from "../../container.js";
import { mapDbError } from "../../db/dbErrorMapper.js";
import type { StorageRecordsQueryParams, StorageShortInfo } from "./user-storage.types.js";
import { userStorageData, type DbUserStorageDataSelect } from "../../db/schema/userStorageData.js";
import type { DbClient, DbTransaction } from "../../db/db.js";

import {
  userStorages,
  type DbUserStorageInsert,
  type DbUserStorageSelect,
  type DbUserStorageUpdate
} from "../../db/schema/userStorages.js";
import { nodes } from "../../db/schema/nodes.js";


export class UserStorageRepository {
  private readonly db: ICradle['db'];

  public constructor({ db }: ICradle) {
    this.db = db;
  }

  private getQueryClient(tx?: DbTransaction): DbClient {
    return tx ?? this.db;
  }

  public async withTransaction<T>(cb: (tx: DbTransaction) => Promise<T>): Promise<T> {
    return await this.db.transaction(cb);
  }

  public async getAll(userId: string): Promise<StorageShortInfo[]> {
    try {
      const rows = await this.db
        .select({
          id: userStorages.id,
          name: userStorages.name,
          description: userStorages.description,
          createdAt: userStorages.createdAt
        })
        .from(userStorages)
        .where(eq(userStorages.userId, userId));

      return rows;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async getById(id: string, userId: string, tx?: DbTransaction): Promise<DbUserStorageSelect | null> {
    const queryClient = this.getQueryClient(tx);
    try {
      const [row] = await queryClient
        .select()
        .from(userStorages)
        .where(and(eq(userStorages.id, id), eq(userStorages.userId, userId)));

      return row ?? null;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async create(storage: DbUserStorageInsert): Promise<StorageShortInfo> {
    try {
      const [row] = await this.db
        .insert(userStorages)
        .values(storage)
        .returning({
          id: userStorages.id,
          name: userStorages.name,
          description: userStorages.description,
          createdAt: userStorages.createdAt
        });

      return row!;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async update(storage: DbUserStorageUpdate): Promise<StorageShortInfo> {
    try {
      const [row] = await this.db
        .update(userStorages)
        .set(storage)
        .where(
          and(
            eq(userStorages.id, storage.id),
            eq(userStorages.userId, storage.userId)
          )
        )
        .returning({
          id: userStorages.id,
          name: userStorages.name,
          description: userStorages.description,
          createdAt: userStorages.createdAt
        });

      return row!;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async delete(id: string, userId: string): Promise<void> {
    try {
      await this.db
        .delete(userStorages)
        .where(and(eq(userStorages.id, id), eq(userStorages.userId, userId)));
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async clearStorage(storageId: string) {
    try {
      await this.db
        .delete(userStorageData)
        .where(eq(userStorageData.storageId, storageId));
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async checkStorageInUse(storageId: string): Promise<boolean> {
    try {
      const rows = await this.db
        .select()
        .from(nodes)
        .where(sql`config->>'storageId' = ${storageId}`)
        .limit(1);

      return rows.length > 0;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async deleteOldestRecords(storageId: string, keepRecords: number, tx?: DbTransaction) {
    const client = this.getQueryClient(tx);
    try {
      const keepRecordsIds = client
        .select({ id: userStorageData.id })
        .from(userStorageData)
        .where(eq(userStorageData.storageId, storageId))
        .orderBy(desc(userStorageData.createdAt))
        .limit(keepRecords);

      await client
        .delete(userStorageData)
        .where(
          and(
            eq(userStorageData.storageId, storageId),
            notInArray(userStorageData.id, keepRecordsIds)
          )
        );
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async createRecord(storageId: string, data: unknown, tx?: DbTransaction) {
    const queryClient = this.getQueryClient(tx);
    try {
      await queryClient
        .insert(userStorageData)
        .values({
          storageId: storageId,
          data: data
        });
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async deleteRecord(storageId: string, recordId: string) {
    try {
      await this.db
        .delete(userStorageData)
        .where(
          and(
            eq(userStorageData.id, recordId),
            eq(userStorageData.storageId, storageId)
          )
        );
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async getRecords(
    storageId: string,
    userId: string,
    params: StorageRecordsQueryParams
  ) {
    try {
      const filters: SQL[] = [
        eq(userStorageData.storageId, storageId),
        eq(userStorages.userId, userId)
      ];

      if (params.dateFrom) filters.push(gte(userStorageData.createdAt, params.dateFrom));
      if (params.dateTo) filters.push(lte(userStorageData.createdAt, params.dateTo));

      let query = this.db
        .select({
          ...getTableColumns(userStorageData)
        })
        .from(userStorageData)
        .innerJoin(userStorages, eq(userStorageData.storageId, userStorages.id))
        .where(and(...filters))
        .$dynamic();

      const orderColumn = userStorageData.createdAt;
      query = query.orderBy(params.sortOrder === 'asc' ? asc(orderColumn) : desc(orderColumn));

      if (params.mode === 'latest') {
        query = query.limit(1);
      }
      else if (params.mode === 'lastN' && params.limit) {
        query = query.limit(params.limit);
        if (params.page) {
          const offset = (params.page - 1) * params.limit;
          query = query.offset(offset);
        }
      }

      const storageData = await query.execute();

      const [row] = await this.db
        .select({ count: count() })
        .from(userStorageData)
        .innerJoin(userStorages, eq(userStorageData.storageId, userStorages.id))
        .where(and(...filters))
        .execute();

      const total = row?.count ?? 0;

      return {
        records: storageData,
        total
      };
    }
    catch (err) {
      throw mapDbError(err);
    }
  }
};