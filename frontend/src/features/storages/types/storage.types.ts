import { z } from 'zod';
import type { storageFormValuesSchema } from './storage.schemas';


export type StorageFormValues = z.infer<typeof storageFormValuesSchema>;

export interface StorageListItem {
  id: string;
  name: string;
  description: string | null;
  createdAt: Date;
};

export interface CreateStorageDto {
  name: string;
  description?: string;
  maxRecords?: number;
};

export interface UpdateStorageDto extends CreateStorageDto {
  id: string;
};

export interface StorageDataResponse {
  records: {
    id: string;
    data: Record<string, unknown>;
    createdAt: Date;
  }[];
  total: number;
};

export interface StorageDataQueryParams {
  mode: 'all' | 'lastN';
  dateFrom?: string;
  dateTo?: string;
  sortOrder: 'asc' | 'desc';
  limit: number;
  page: number;
}