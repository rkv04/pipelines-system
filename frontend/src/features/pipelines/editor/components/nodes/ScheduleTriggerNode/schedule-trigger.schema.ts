import { z } from 'zod';
import { isValidCron } from 'cron-validator';


export const scheduleTriggerConfigSchema = z.object({
  cronExpression: z.string().refine((val) => isValidCron(val, { alias: true }), {
    message: "Введите корректное cron-выражение"
  }),
  timezone: z.string().min(1)
});

export const scheduleTriggerFormValuesSchema = z.object({
  cronExpression: z.string().refine((val) => isValidCron(val, { alias: true }), {
    message: "Введите корректное cron-выражение"
  })
});

export type ScheduleTriggerConfig = z.infer<typeof scheduleTriggerConfigSchema>;
export type ScheduleTriggerFormValues = z.infer<typeof scheduleTriggerFormValuesSchema>;