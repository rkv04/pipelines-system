import { z } from 'zod';


export const ScriptNodeConfigSchema = z.object({
  scriptId: z.uuid()
});

export type ScriptNodeConfig = z.infer<typeof ScriptNodeConfigSchema>;