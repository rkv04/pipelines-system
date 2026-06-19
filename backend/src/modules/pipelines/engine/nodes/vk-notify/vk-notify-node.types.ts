import { z } from 'zod';

export const vkNodeConfigSchema = z.object({
  peerId: z.coerce.number().int().refine(v => v !== 0, { message: 'peerId cannot be 0' }),
  message: z.string().min(1).max(9000)
});

export type VKNotifyNodeConfig = z.infer<typeof vkNodeConfigSchema>;