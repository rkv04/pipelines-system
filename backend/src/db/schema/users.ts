import {
  pgTable,
  text,
  uuid
} from 'drizzle-orm/pg-core';

import { DB_CONSTRAINTS } from '../dbConstraints.js';


export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  email: text('email').unique(DB_CONSTRAINTS.USERS_EMAIL).notNull(),
  passwordHash: text('password_hash').notNull(),
});

export type DbUserSelect = typeof users.$inferSelect;
export type DbUserInsert = typeof users.$inferInsert;