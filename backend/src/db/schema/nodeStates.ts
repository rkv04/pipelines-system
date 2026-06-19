import {
  pgTable,
  uuid,
  timestamp,
  jsonb,
  primaryKey
} from 'drizzle-orm/pg-core';
import { nodes } from './nodes.js';
import { pipelines } from './pipelines.js';


export const nodeStates = pgTable('node_states', {
  nodeId: uuid('node_id').references(() => nodes.id, { onDelete: 'cascade' }).notNull(),
  pipelineId: uuid('pipeline_id').references(() => pipelines.id, { onDelete: 'cascade' }).notNull(),
  state: jsonb('state').notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
}, (table) => [
  primaryKey({ columns: [table.nodeId, table.pipelineId] })
]);