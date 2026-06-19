import {
  pgTable,
  text,
  uuid,
  customType,
} from 'drizzle-orm/pg-core';

import { pipelineRuns } from './pipelineRuns.js';
import { nodes } from './nodes.js';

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

export const nodeExecutions = pgTable('node_executions', {
  id: uuid('id').primaryKey().defaultRandom(),
  runId: uuid('run_id').references(() => pipelineRuns.id, { onDelete: 'cascade' }).notNull(),
  nodeId: uuid('node_id').references(() => nodes.id, { onDelete: 'cascade' }).notNull(),
  error: text('error').notNull(),
  encryptedSnapshot: bytea('encrypted_snapshot').notNull(),
});

export type DbNodeExecutionSelect = typeof nodeExecutions.$inferSelect;
export type DbNodeExecutionInsert = typeof nodeExecutions.$inferInsert;