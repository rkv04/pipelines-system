import { z } from 'zod';

export const scriptNodeConfigSchema = z.object({
  scriptId: z.uuid()
});

export const scriptNodeFormSchema = scriptNodeConfigSchema;

export type ScriptNodeConfig = z.infer<typeof scriptNodeConfigSchema>;
export type ScriptNodeFormValues = z.infer<typeof scriptNodeFormSchema>;