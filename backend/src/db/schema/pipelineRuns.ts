import {
  pgTable,
  text,
  uuid,
  timestamp
} from 'drizzle-orm/pg-core';

import { pipelines } from './pipelines.js';


export const pipelineRuns = pgTable('pipeline_runs', {
  id: uuid('id').primaryKey().defaultRandom(),
  pipelineId: uuid('pipeline_id').references(() => pipelines.id, { onDelete: 'cascade' }).notNull(),
  status: text('status').$type<'success' | 'failed'>().notNull(),
  runAt: timestamp('run_at', { withTimezone: true, mode: 'date' }).notNull(),
});

export type DbPipelineRunSelect = typeof pipelineRuns.$inferSelect;
export type DbPipelineRunInsert = typeof pipelineRuns.$inferInsert;