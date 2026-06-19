import { z } from 'zod';
import type { Prettify } from '../../common/types/utils.js';


const apiKeyMetaSchema = z.object({
  placement: z.enum(['header', 'query']).default('header'),
  parameterName: z.string().default('X-API-KEY'),
});

const apiKeySecretSchema = z.object({
  key: z.string().min(1),
});

const basicAuthSecretSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

const bearerSecretSchema = z.object({
  token: z.string().min(1),
});

const createCredentialDataSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('api-key'),
    name: z.string().min(1),
    metadata: apiKeyMetaSchema,
    secret: apiKeySecretSchema,
  }),
  z.object({
    type: z.literal('basic-auth'),
    name: z.string().min(1),
    metadata: z.object({}).optional(),
    secret: basicAuthSecretSchema,
  }),
  z.object({
    type: z.literal('bearer'),
    name: z.string().min(1),
    metadata: z.object({}).optional(),
    secret: bearerSecretSchema,
  }),
]);

const updateCredentialDataSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('api-key'),
    name: z.string().min(1),
    metadata: apiKeyMetaSchema,
    secret: apiKeySecretSchema.optional(),
  }),
  z.object({
    type: z.literal('basic-auth'),
    name: z.string().min(1),
    metadata: z.object({}).optional(),
    secret: basicAuthSecretSchema.optional(),
  }),
  z.object({
    type: z.literal('bearer'),
    name: z.string().min(1),
    metadata: z.object({}).optional(),
    secret: bearerSecretSchema.optional(),
  }),
]);

export const createCredentialSchema = z.object({
  body: createCredentialDataSchema
});

export const updateCredentialSchema = z.object({
  params: z.object({ id: z.uuid() }),
  body: updateCredentialDataSchema
});

export const deleteCredentialSchema = z.object({
  params: z.object({ id: z.uuid() })
});

export const queryCredentialSchema = z.object({
  params: z.object({ id: z.uuid() })
});

export type CreateCredentialDto = z.infer<typeof createCredentialSchema>['body'];
export type UpdateCredentialDto = z.infer<typeof updateCredentialSchema>['body'];


// Domain
export const credentialDomainSchema = z.intersection(
  z.object({
    id: z.uuid()
  }),
  createCredentialDataSchema
);

export type Credential = Prettify<z.infer<typeof credentialDomainSchema>>;

export type ApiKeyMeta = z.infer<typeof apiKeyMetaSchema>;
export type ApiKeySecret = z.infer<typeof apiKeySecretSchema>;
export type ApiKeyCredential = Prettify<ApiKeyMeta & ApiKeySecret>;

export type BasicAuthCredential = z.infer<typeof basicAuthSecretSchema>;
export type BearerAuthCredential = z.infer<typeof bearerSecretSchema>;

export interface HttpAuthParams {
  headers: Record<string, string>;
  query?: Record<string, string>;
};