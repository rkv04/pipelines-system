import {
  pgTable,
  uuid,
  jsonb,
  timestamp
} from 'drizzle-orm/pg-core';

import { userStorages } from './userStorages.js';


export const userStorageData = pgTable('user_storage_data', {
  id: uuid('id').primaryKey().defaultRandom(),
  storageId: uuid('storage_id').references(() => userStorages.id, { onDelete: 'cascade' }).notNull(),
  data: jsonb('data').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
});

export type DbUserStorageDataSelect = typeof userStorageData.$inferSelect;
export type DbUserStorageDataInsert = typeof userStorageData.$inferInsert;