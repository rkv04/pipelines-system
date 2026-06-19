import {
  pgTable,
  text,
  uuid,
  jsonb,
  real
} from 'drizzle-orm/pg-core';

import { pipelines } from './pipelines.js';


export const nodes = pgTable('nodes', {
  id: uuid('id').primaryKey().defaultRandom(),
  type: text('type').notNull(),
  config: jsonb('config').notNull(),
  positionX: real('position_x').notNull(),
  positionY: real('position_y').notNull(),
  pipelineId: uuid('pipeline_id').references(() => pipelines.id, { onDelete: 'cascade' }).notNull()
});

export type DbNodeSelect = typeof nodes.$inferSelect;
export type DbNodeInsert = typeof nodes.$inferInsert;