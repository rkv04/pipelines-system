import { z } from 'zod';


const conditionSchema = z.object({
  left: z.string(),
  operator: z.enum(['eq', 'neq', 'gt', 'gte', 'lt', 'lte', 'contains']),
  right: z.string(),
});

export const conditionNodeConfigSchema = z.object({
  conditions: z.array(conditionSchema),
  logic: z.enum(['and', 'or']).default('and'),
});

export type ConditionNodeConfig = z.infer<typeof conditionNodeConfigSchema>;
export type Condition = ConditionNodeConfig['conditions'][number];