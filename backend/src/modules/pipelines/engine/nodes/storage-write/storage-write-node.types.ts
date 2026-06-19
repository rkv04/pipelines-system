import { z } from 'zod';


export const storageWriteNodeConfigSchema = z.object({
  data: z.record(z.string(), z.unknown()),
  storageId: z.uuid()
});

export type StorageWriteNodeConfig = z.infer<typeof storageWriteNodeConfigSchema>;