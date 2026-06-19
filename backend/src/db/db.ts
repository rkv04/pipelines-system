  import { drizzle, type NodePgQueryResultHKT } from 'drizzle-orm/node-postgres';
  import { Pool } from 'pg';
  import * as schema from './schema/index.js';
  import type { PgDatabase, PgTransaction } from 'drizzle-orm/pg-core';
  import type { ExtractTablesWithRelations } from 'drizzle-orm';

  export const pool = new Pool({
    connectionString: process.env.DATABASE_URL!,
  });

  export const db = drizzle(pool, { schema });
  export type DbInstance = typeof db;

  export type DbTransaction = PgTransaction<
    NodePgQueryResultHKT,
    typeof schema,
    ExtractTablesWithRelations<typeof schema>
  >;

  export type DbClient = DbInstance | DbTransaction;