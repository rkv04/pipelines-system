import {
  pgTable,
  text,
  uuid
} from 'drizzle-orm/pg-core';

import { pipelines } from './pipelines.js';
import { nodes } from './nodes.js';


export const edges = pgTable('edges', {
  pipelineId: uuid('pipeline_id').references(() => pipelines.id, { onDelete: 'cascade' }).notNull(),
  sourceNodeId: uuid('source_node_id').references(() => nodes.id, { onDelete: 'cascade' }).notNull(),
  sourcePort: text('source_port').notNull(),
  targetNodeId: uuid('target_node_id').references(() => nodes.id, { onDelete: 'cascade' }).notNull(),
  targetPort: text('target_port').notNull()
});

export type DbEdgeSelect = typeof edges.$inferSelect;
export type DbEdgeInsert = typeof edges.$inferInsert;