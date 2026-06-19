import { and, eq, sql } from "drizzle-orm";

import type { ICradle } from "../../container.js";
import { mapDbError } from "../../db/dbErrorMapper.js";

import {
  userExecutables,
  type DbUserExecutableInsert,
  type DbUserExecutableSelect,
  type DbUserExecutableUpdate
} from "../../db/schema/userExecutables.js";

import { runtimes } from "../../db/schema/runtimes.js";
import type { ScriptShortInfo } from "./script.types.js";
import { ServerError } from "../../common/exceptions/HttpErrors.js";
import { nodes } from "../../db/schema/nodes.js";


export class UserScriptRepository {
  private readonly db: ICradle['db'];

  public constructor({ db }: ICradle) {
    this.db = db;
  }

  public async getAll(userId: string): Promise<ScriptShortInfo[]> {
    try {
      const rows = await this.shortInfoBaseQuery()
        .where(eq(userExecutables.userId, userId));

      return rows;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async getById(id: string, userId: string): Promise<DbUserExecutableSelect | null> {
    try {
      const [row] = await this.db
        .select()
        .from(userExecutables)
        .where(and(eq(userExecutables.id, id), eq(userExecutables.userId, userId)));

      return row!;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async getShortInfoById(id: string, userId: string): Promise<ScriptShortInfo | null> {
    try {
      const [row] = await this.shortInfoBaseQuery()
        .where(and(eq(userExecutables.userId, userId), eq(userExecutables.id, id)));

      return row ?? null;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async create(script: DbUserExecutableInsert): Promise<ScriptShortInfo> {
    try {
      const [row] = await this.db
        .insert(userExecutables)
        .values(script)
        .returning({
          id: userExecutables.id,
          userId: userExecutables.userId
        });

      if (!row) {
        throw new ServerError('Insert failed');
      }
      const createdScript = await this.getShortInfoById(row.id, row.userId);

      return createdScript!;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async update(script: DbUserExecutableUpdate): Promise<ScriptShortInfo> {
    try {
      const [row] = await this.db
        .update(userExecutables)
        .set(script)
        .where(and(eq(userExecutables.id, script.id), eq(userExecutables.userId, script.userId)))
        .returning({
          id: userExecutables.id,
          userId: userExecutables.userId
        });

      if (!row) {
        throw new ServerError('Update failed');
      }
      const updatedScript = await this.getShortInfoById(row.id, row.userId);

      return updatedScript!;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async delete(id: string, userId: string) {
    try {
      const [row] = await this.db
        .delete(userExecutables)
        .where(and(eq(userExecutables.id, id), eq(userExecutables.userId, userId)))
        .returning({
          id: userExecutables.id,
          fileName: userExecutables.fileName,
          fileHash: userExecutables.fileHash
        });

      return row;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async checkScriptInUse(scriptId: string): Promise<boolean> {
    try {
      const rows = await this.db
        .select()
        .from(nodes)
        .where(sql`config->>'scriptId' = ${scriptId}`)
        .limit(1);

      return rows.length > 0;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }


  private shortInfoBaseQuery() {
    return this.db
      .select({
        id: userExecutables.id,
        name: userExecutables.name,
        displayFileName: userExecutables.displayFileName,
        runtimeName: runtimes.name,
        createdAt: userExecutables.createdAt
      })
      .from(userExecutables)
      .innerJoin(runtimes, eq(userExecutables.runtimeId, runtimes.id));
  }
};