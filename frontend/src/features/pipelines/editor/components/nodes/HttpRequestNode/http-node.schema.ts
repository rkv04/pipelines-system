import z from "zod";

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
  method: httpMethodSchema.default('GET'),
  headers: z.record(z.string(), z.string()).optional(),
  queryParams: z.record(z.string(), z.string()).optional(),
  body: z.string().optional(),
  credentialId: z.uuid().optional(),
  outputField: z.string().min(1).optional(),
});

const keyValueStringSchema = z.string().refine(
  (str) => str.split('\n')
    .filter(line => line.trim())
    .every(line => /^[^:]+:\s*.+$/.test(line)),
  { message: 'Каждая строка должна быть в формате key: value' }
);

const keyValueSchema = z.array(z.object({
  key: z.string().min(1, 'Заполните поле'),
  value: z.string().min(1, 'Заполните поле'),
})).default([]);

export const httpRequestNodeFormSchema = z.object({
  url: z.string().min(1, 'Заполните поле'),
  method: httpMethodSchema,
  headers: keyValueStringSchema,
  queryParams: keyValueStringSchema,
  body: z.string().optional(),
  credentialId: z.string().optional(),
  outputField: z.string().optional(),
});

export type HttpRequestNodeConfig = z.infer<typeof httpRequestNodeConfigSchema>;
export type HttpRequestNodeFormValues = z.infer<typeof httpRequestNodeFormSchema>;