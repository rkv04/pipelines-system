import { z } from 'zod';

import type { DbUserStorageSelect } from '../../db/schema/userStorages.js';


// API types
const userStorageSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  maxRecords: z.number().positive().optional(),
});

const storageDataQueryFilterSchema = z.object({
  mode: z.enum(['all', 'lastN']),
  dateFrom: z.coerce.date().optional(),
  dateTo: z.coerce.date().optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
  limit: z.coerce.number().positive().default(20),
  page: z.coerce.number().int().positive().default(1)
});

export const storageQuerySchema = z.object({
  params: z.object({ id: z.uuid() }),
});

export const createStorageSchema = z.object({
  body: userStorageSchema
});

export const updateStorageSchema = z.object({
  params: z.object({ id: z.uuid() }),
  body: userStorageSchema
});

export const deleteStorageSchema = z.object({
  params: z.object({ id: z.uuid() })
});

export const clearStorageSchema = z.object({
  params: z.object({ id: z.uuid() })
});

export const deleteRecordSchema = z.object({
  params: z.object({
    storageId: z.uuid(),
    recordId: z.uuid()
  })
});

export const storageDataQuerySchema = z.object({
  params: z.object({ id: z.uuid() }),
  query: storageDataQueryFilterSchema
});

export type CreateStorageDto = z.infer<typeof userStorageSchema>;
export type UpdateStorageDto = z.infer<typeof userStorageSchema>;
export type QueryFilter = z.infer<typeof storageDataQueryFilterSchema>;

// Inferred types
type StorageShortInfoFields = 'id' | 'name' | 'description' | 'createdAt';
export type StorageShortInfo = Pick<DbUserStorageSelect, StorageShortInfoFields>;

export interface StorageRecordsQueryParams {
  mode: 'all' | 'lastN' | 'latest';
  dateFrom?: Date;
  dateTo?: Date;
  limit?: number;
  page?: number;
  sortOrder?: 'asc' | 'desc';
};