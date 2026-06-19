import {
  pgTable,
  text,
  uuid,
  integer,
  timestamp
} from 'drizzle-orm/pg-core';

import { users } from './users.js';
import type { Prettify } from '../../common/types/utils.js';


export const userStorages = pgTable('user_storages', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  name: text('name').notNull(),
  description: text('description'),
  maxRecords: integer('max_records'),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
});

export type DbUserStorageSelect = typeof userStorages.$inferSelect;
export type DbUserStorageInsert = typeof userStorages.$inferInsert;
export type DbUserStorageUpdate = Prettify<
  Partial<DbUserStorageSelect> & Pick<DbUserStorageSelect, 'id' | 'userId'>
>;