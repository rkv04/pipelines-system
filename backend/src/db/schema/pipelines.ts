import {
  pgTable,
  text,
  uuid,
  timestamp,
  boolean,
  type AnyPgColumn
} from 'drizzle-orm/pg-core';

import { users } from './users.js';


export const pipelines = pgTable('pipelines', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  isActive: boolean('is_active').default(true).notNull(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).defaultNow().notNull()
});

export type DbPipelineSelect = typeof pipelines.$inferSelect;
export type DbPipelineInsert = typeof pipelines.$inferInsert;