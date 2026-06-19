import { and, eq, sql } from "drizzle-orm";

import type { ICradle } from "../../container.js";

import {
  credentials,
  type DbCredentialInsert,
  type DbCredentialSelect,
  type DbCredentialUpdate
} from "../../db/schema/credentials.js";

import { mapDbError } from "../../db/dbErrorMapper.js";
import { nodes } from "../../db/schema/nodes.js";


export type CredentialShortInfo = Omit<DbCredentialSelect, 'encryptedData' | 'userId' | 'metadata'>;
export type CredentialWithEncryptedData = Omit<DbCredentialSelect, 'userId'>;
export type CredentialWithoutSecretData = Omit<DbCredentialSelect, 'encryptedData' | 'userId'>;

export class CredentialRepository {
  private readonly db: ICradle['db'];

  public constructor({ db }: ICradle) {
    this.db = db;
  }

  public async getAll(userId: string): Promise<CredentialShortInfo[]> {
    try {
      const rows = await this.db
        .select({
          id: credentials.id,
          name: credentials.name,
          type: credentials.type,
          createdAt: credentials.createdAt
        })
        .from(credentials)
        .where(eq(credentials.userId, userId));

      return rows;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async getById(id: string, userId: string): Promise<CredentialWithEncryptedData | null> {
    try {
      const [row] = await this.db
        .select({
          id: credentials.id,
          name: credentials.name,
          type: credentials.type,
          metadata: credentials.metadata,
          encryptedData: credentials.encryptedData,
          createdAt: credentials.createdAt
        })
        .from(credentials)
        .where(and(eq(credentials.id, id), eq(credentials.userId, userId)))
        .limit(1);

      return row ?? null;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async getByIdWithoutSecretData(id: string, userId: string): Promise<CredentialWithoutSecretData | null> {
    try {
      const [row] = await this.db
        .select({
          id: credentials.id,
          name: credentials.name,
          type: credentials.type,
          metadata: credentials.metadata,
          createdAt: credentials.createdAt
        })
        .from(credentials)
        .where(and(eq(credentials.id, id), eq(credentials.userId, userId)))
        .limit(1);

      return row ?? null;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async create(credential: DbCredentialInsert): Promise<CredentialShortInfo> {
    try {
      const [row] = await this.db
        .insert(credentials)
        .values(credential)
        .returning({
          id: credentials.id,
          name: credentials.name,
          type: credentials.type,
          createdAt: credentials.createdAt
        });

      return row!;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async delete(id: string, userId: string) {
    try {
      await this.db
        .delete(credentials)
        .where(and(eq(credentials.id, id), eq(credentials.userId, userId)));
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async update(credential: DbCredentialUpdate): Promise<CredentialShortInfo> {
    try {
      const [row] = await this.db
        .update(credentials)
        .set(credential)
        .where(and(eq(credentials.id, credential.id), eq(credentials.userId, credential.userId)))
        .returning({
          id: credentials.id,
          name: credentials.name,
          type: credentials.type,
          createdAt: credentials.createdAt
        });

      return row!
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async existsCredentialName(credentialName: string, userId: string): Promise<boolean> {
    try {
      const rows = await this.db
        .select({
          id: credentials.id
        })
        .from(credentials)
        .where(
          and(
            eq(credentials.name, credentialName),
            eq(credentials.userId, userId)
          )
        )
        .limit(1);
      
      return rows.length > 0;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }

  public async checkCredentialInUse(credentialId: string): Promise<boolean> {
    try {
      const rows = await this.db
        .select()
        .from(nodes)
        .where(sql`config->>'credentialId' = ${credentialId}`)
        .limit(1);

      return rows.length > 0;
    }
    catch (err) {
      throw mapDbError(err);
    }
  }
};