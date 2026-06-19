import {
  pgTable,
  text,
  uuid,
  timestamp
} from 'drizzle-orm/pg-core';

import { users } from './users.js';
import { runtimes, type RuntimeIdType } from './runtimes.js';
import type { Prettify } from '../../common/types/utils.js';


export const userExecutables = pgTable('user_executables', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  displayFileName: text('display_file_name').notNull(),
  fileName: text('file_name').notNull(),
  fileHash: text('file_hash').notNull(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  runtimeId: text('runtime_id').references(() => runtimes.id).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
});

export type DbUserExecutableSelect = typeof userExecutables.$inferSelect;
export type DbUserExecutableInsert = typeof userExecutables.$inferInsert;
export type DbUserExecutableUpdate = Prettify<
  Partial<DbUserExecutableSelect> & Pick<DbUserExecutableSelect, 'id' | 'userId'>
>;