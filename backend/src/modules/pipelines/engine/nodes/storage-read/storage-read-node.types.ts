import { z } from 'zod';


export const storageReadNodeConfigSchema = z.object({
  storageId: z.uuid(),
  mode: z.enum(['all', 'lastN', 'latest', 'unprocessed', 'lookback']),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
  dateFrom: z.iso.datetime().optional(),
  dateTo: z.iso.datetime().optional(),
  lookback: z.union([
    z.number().int().positive(),
    z.enum(['1h', '24h', '7d', '30d'])
  ]).optional(),
  outputField: z.string().min(1).optional(),
  limit: z.number().int().positive().optional(),
  page: z.number().int().positive().optional(),
});

export type StorageReadNodeConfig = z.infer<typeof storageReadNodeConfigSchema>;

export interface StorageReadNodeState {
  lastReadAt: string;
};