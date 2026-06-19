import { z } from 'zod';


export const EmailNodeConfigSchema = z.object({
  to: z.string().min(1),
  subject: z.string().min(1),
  body: z.string().optional(),
});

export type EmailNodeConfig = z.infer<typeof EmailNodeConfigSchema>;