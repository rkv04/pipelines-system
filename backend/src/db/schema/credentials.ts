import {
  pgTable,
  text,
  uuid,
  customType,
  unique,
  timestamp,
  jsonb
} from 'drizzle-orm/pg-core';

import type { Prettify } from '../../common/types/utils.js';
import { users } from './users.js';


const bytea = customType<{ data: Buffer }>({
  dataType() {
    return "bytea";
  },
  toDriver(value: Buffer) {
    return value;
  },
  fromDriver(value: unknown) {
    return value as Buffer;
  },
});

export const credentials = pgTable('credentials', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  type: text('type').notNull(),
  metadata: jsonb('metadata'),
  encryptedData: bytea('encrypted_data').notNull(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).defaultNow().notNull()
});

export type DbCredentialSelect = typeof credentials.$inferSelect;
export type DbCredentialInsert = typeof credentials.$inferInsert;
export type DbCredentialUpdate = Prettify<
  Partial<DbCredentialSelect> & Pick<DbCredentialSelect, 'id' | 'userId'>
>;