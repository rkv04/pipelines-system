import { eq } from "drizzle-orm";
import type { ICradle } from "../../container.js";
import { users } from "../../db/schema/users.js";
import type { DbUserInsert, DbUserSelect } from "../../db/schema/users.js";


export type UserEntity = Omit<DbUserSelect, 'passwordHash'>;
export type UserEntityWithPassword = DbUserSelect;

export class UserRepository {
  private readonly db: ICradle['db'];

  public constructor({ db }: ICradle) {
    this.db = db;
  }

  public async getById(id: string): Promise<UserEntityWithPassword | null> {
    const [row] = await this.db.select().from(users).where(eq(users.id, id));
    return row ?? null;
  }

  public async getByEmail(email: string): Promise<UserEntityWithPassword | null> {
    const [row] = await this.db.select().from(users).where(eq(users.email, email));
    return row ?? null;
  }

  public async create(user: DbUserInsert): Promise<UserEntity> {
    const [row] = await this.db
      .insert(users)
      .values(user)
      .returning({
        id: users.id,
        name: users.name,
        email: users.email
      });

    return row!;
  }
};