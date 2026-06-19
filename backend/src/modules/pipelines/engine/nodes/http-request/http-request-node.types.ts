import { z } from 'zod';

export const httpMethodSchema = z.enum([
  'GET',
  'POST',
  'PUT',
  'DELETE',
  'PATCH',
  'HEAD',
  'OPTIONS',
  'CONNECT',
  'TRACE'
]);

export const httpRequestNodeConfigSchema = z.object({
  url: z.string().min(1),
  method: httpMethodSchema,
  headers: z.record(z.string(), z.string()).optional(),
  queryParams: z.record(z.string(), z.string()).optional(),
  body: z.string().optional(),
  credentialId: z.uuid().optional(),
  outputField: z.string().min(1).optional(),
});

export type HttpRequestNodeConfig = z.infer<typeof httpRequestNodeConfigSchema>;