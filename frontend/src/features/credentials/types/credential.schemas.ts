import { z } from 'zod';


export const apiKeyFormValuesSchema = z.object({
  placement: z.enum(['header', 'query']),
  parameterName: z.string().min(1, 'Заполните поле'),
  key: z.string().min(1, 'Заполните поле')
});

export const apiKeyUpdateFormValuesSchema = z.object({
  placement: z.enum(['header', 'query']),
  parameterName: z.string().min(1, 'Заполните поле'),
  key: z.string().optional()
});

export const basicAuthFormValuesSchema = z.object({
  username: z.string().min(1, 'Заполните поле'),
  password: z.string().min(1, 'Заполните поле')
});

export const basicAuthUpdateFormValuesSchema = z.object({
  username: z.string().min(1, 'Заполните поле'),
  password: z.string().optional()
});

export const bearerAuthFormValuesSchema = z.object({
  token: z.string().min(1, 'Заполните поле')
});

export const bearerAuthUpdateFormValuesSchema = z.object({
  token: z.string().optional()
});

const baseSchema = z.object({ name: z.string().min(1, 'Заполните поле') });

export const createCredentialFormValuesSchema = z.discriminatedUnion('type', [
  baseSchema.extend({ type: z.literal('api-key'), apiKey: apiKeyFormValuesSchema }),
  baseSchema.extend({ type: z.literal('basic-auth'), basicAuth: basicAuthFormValuesSchema }),
  baseSchema.extend({ type: z.literal('bearer'), bearer: bearerAuthFormValuesSchema })
]);

export const updateCredentialFormValuesSchema = z.discriminatedUnion('type', [
  baseSchema.extend({ type: z.literal('api-key'), apiKey: apiKeyUpdateFormValuesSchema }),
  baseSchema.extend({ type: z.literal('basic-auth'), basicAuth: basicAuthUpdateFormValuesSchema }),
  baseSchema.extend({ type: z.literal('bearer'), bearer: bearerAuthUpdateFormValuesSchema })
]);