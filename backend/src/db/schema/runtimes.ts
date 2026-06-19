import {
  pgTable,
  text,
  uuid
} from 'drizzle-orm/pg-core';


export const RuntimeId = {
  PYTHON: 'python',
  ELF: 'elf'
} as const;

export type RuntimeIdType = typeof RuntimeId[keyof typeof RuntimeId];

export const runtimes = pgTable('runtimes', {
  id: text('id').$type<RuntimeIdType>().primaryKey(),
  name: text('name').notNull()
});

export type DbRuntimeSelect = typeof runtimes.$inferSelect;