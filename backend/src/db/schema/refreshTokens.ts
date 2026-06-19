import {
  pgTable,
  text,
  uuid,
  timestamp
} from 'drizzle-orm/pg-core';

import { users } from './users.js';


export const refreshTokens = pgTable('refresh_tokens', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  tokenHash: text('token_hash').notNull(),
  expiresAt: timestamp('expires_at', { withTimezone: true, mode: 'date' }).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
});

export type DbTokenInsert = typeof refreshTokens.$inferInsert;
export type DbTokenSelect = typeof refreshTokens.$inferSelect;