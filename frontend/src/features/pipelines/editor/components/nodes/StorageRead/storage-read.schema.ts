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

export const storageReadNodeFormSchema = z.discriminatedUnion('mode', [
  z.object({
    mode: z.literal('all'),
    storageId: z.uuid('Выберите хранилище'),
    sortOrder: z.enum(['asc', 'desc']).default('desc'),
    dateFrom: z.string().nullable().optional(),
    dateTo: z.string().nullable().optional(),
    outputField: z.string().optional(),
  }),
  z.object({
    mode: z.literal('latest'),
    storageId: z.uuid('Выберите хранилище'),
    outputField: z.string().optional(),
  }),
  z.object({
    mode: z.literal('lastN'),
    storageId: z.uuid('Выберите хранилище'),
    sortOrder: z.enum(['asc', 'desc']).default('desc'),
    limit: z.number().int().positive('Укажите количество записей'),
    outputField: z.string().optional(),
  }),
  z.object({
    mode: z.literal('unprocessed'),
    storageId: z.uuid('Выберите хранилище'),
    sortOrder: z.enum(['asc', 'desc']).default('desc'),
    outputField: z.string().optional(),
  }),
  z.object({
    mode: z.literal('lookback'),
    storageId: z.uuid('Выберите хранилище'),
    sortOrder: z.enum(['asc', 'desc']).default('desc'),
    lookback: z.union([
      z.number().int().positive(),
      z.enum(['1h', '24h', '7d', '30d'])
    ], 'Выберите период'),
    outputField: z.string().optional(),
  })
]);

export type StorageReadNodeConfig = z.infer<typeof storageReadNodeConfigSchema>;
export type StorageReadFormValues = z.infer<typeof storageReadNodeFormSchema>;