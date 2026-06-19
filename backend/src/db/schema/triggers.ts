import {
  pgTable,
  text,
  uuid,
  timestamp
} from 'drizzle-orm/pg-core';

import { pipelines } from './pipelines.js';


export const Trigger = {
  MANUAL: 'trigger-manual',
  SCHEDULE: 'trigger-schedule'
} as const;

export type TriggerType = typeof Trigger[keyof typeof Trigger];

export const triggers = pgTable('triggers', {
  id: uuid('id').primaryKey().defaultRandom(),
  pipelineId: uuid('pipeline_id').references(() => pipelines.id, { onDelete: 'cascade' }).notNull(),
  type: text('type').$type<TriggerType>().notNull(),
  cronExpression: text('cron_expression'),
  timezone: text('timezone').default('UTC').notNull(),
  nextRunAt: timestamp('next_run_at', { withTimezone: true, mode: 'date' })
});

export type DbPipelineTriggerSelect = typeof triggers.$inferSelect;
export type DbPipelineTriggerInsert = typeof triggers.$inferInsert;