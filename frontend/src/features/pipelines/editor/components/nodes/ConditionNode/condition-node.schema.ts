import { z } from 'zod';

const conditionSchema = z.object({
  left: z.string().min(1, 'Заполните поле'),
  operator: z.enum(['eq', 'neq', 'gt', 'gte', 'lt', 'lte', 'contains']),
  right: z.string().min(1, 'Заполните поле'),
});

export const conditionNodeConfigSchema = z.object({
  conditions: z.array(conditionSchema).min(1, 'Нужно указать минимум одно условие'),
  logic: z.enum(['and', 'or']).default('and'),
});

export const conditionNodeFormSchema = conditionNodeConfigSchema;

export type ConditionNodeConfig = z.infer<typeof conditionNodeConfigSchema>;
export type ConditionNodeFormValues = z.infer<typeof conditionNodeFormSchema>;