import { z } from 'zod';
import { isValidCron } from 'cron-validator';


export const triggerScheduleConfigSchema = z.object({
  cronExpression: z.string().refine((val) => isValidCron(val, { alias: true }), {
    message: "Invalid cron expression"
  }),
  timezone: z.string().min(1)
});

export type TriggerScheduleNodeConfig = z.infer<typeof triggerScheduleConfigSchema>;