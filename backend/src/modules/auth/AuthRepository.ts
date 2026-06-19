import { eq } from "drizzle-orm";
import type { ICradle } from "../../container.js";
import { refreshTokens, type DbTokenInsert, type DbTokenSelect } from "../../db/schema/refreshTokens.js";


export class AuthRepository {
  private readonly db: ICradle['db'];

  public constructor({ db }: ICradle) {
    this.db = db;
  }

  public async addRefreshToken(tokenEntry: DbTokenInsert) {
    await this.db.insert(refreshTokens).values(tokenEntry);
  }

  public async getRefreshTokenEntry(tokenHash: string): Promise<DbTokenSelect | null> {
    const rows = await this.db.select().from(refreshTokens).where(eq(refreshTokens.tokenHash, tokenHash));
    return rows[0] ?? null;
  }

  public async deleteRefreshToken(tokenHash: string) {
    await this.db.delete(refreshTokens).where(eq(refreshTokens.tokenHash, tokenHash));
  }

  public async deleteRefreshTokensByUserId(userId: string) {
    await this.db.delete(refreshTokens).where(eq(refreshTokens.userId, userId));
  }
};