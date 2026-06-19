// storageReadNode.mappers.ts
import dayjs from 'dayjs';

import type { StorageReadFormValues, StorageReadNodeConfig } from "./storage-read.schema";

export function mapFormToConfig(values: StorageReadFormValues): StorageReadNodeConfig {
  const base = {
    storageId: values.storageId,
    mode: values.mode,
    sortOrder: 'desc' as const,
    outputField: values.outputField || undefined,
  };

  switch (values.mode) {
    case 'all':
      return {
        ...base,
        sortOrder: values.sortOrder,
        dateFrom: values.dateFrom ? dayjs(values.dateFrom).toISOString() : undefined,
        dateTo: values.dateTo ? dayjs(values.dateTo).toISOString() : undefined,
      };

    case 'latest':
      return base;

    case 'lastN':
      return {
        ...base,
        sortOrder: values.sortOrder,
        limit: values.limit,
      };

    case 'unprocessed':
      return {
        ...base,
        sortOrder: values.sortOrder,
      };

    case 'lookback':
      return {
        ...base,
        sortOrder: values.sortOrder,
        lookback: values.lookback,
      };
  }
}