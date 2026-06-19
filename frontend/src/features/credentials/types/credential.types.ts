import { z } from 'zod';
import type { apiKeyFormValuesSchema, basicAuthFormValuesSchema, bearerAuthFormValuesSchema } from './credential.schemas';


export interface CredentialListItem {
  id: string;
  name: string;
  type: string;
  createdAt: Date;
};

export interface Credential extends CredentialListItem {
  metadata: unknown;
};

export type ApiKeyFormValues = z.infer<typeof apiKeyFormValuesSchema>;
export type BasicAuthFormValues = z.infer<typeof basicAuthFormValuesSchema>;
export type BearerAuthFirmValues = z.infer<typeof bearerAuthFormValuesSchema>;

export type CredentialType = 'api-key' | 'basic-auth' | 'bearer';

export interface CredentialFormValues {
  name: string;
  type: CredentialType;
  apiKey: ApiKeyFormValues;
  basicAuth: BasicAuthFormValues;
  bearer: BearerAuthFirmValues;
}

export interface CreateCredentialDto {
  name: string;
  type: CredentialType;
  metadata: ApiKeyMetadata | BasicAuthMetadata | BearerMetadata;
  secret: ApiKeySecret | BasicAuthSecret | BearerSecret;
}

export interface UpdateCredentialDto {
  name: string;
  type: CredentialType;
  metadata: ApiKeyMetadata | BasicAuthMetadata | BearerMetadata;
  secret?: ApiKeySecret | BasicAuthSecret | BearerSecret;
};

interface ApiKeyMetadata {
  placement: 'header' | 'query';
  parameterName: string;
}

interface ApiKeySecret {
  key: string;
};

interface BasicAuthMetadata {

}

interface BasicAuthSecret {
  username: string;
  password: string;
};

interface BearerMetadata {

}

interface BearerSecret {
  token: string;
};


interface ApiKeyCredential {
  id: string;
  name: string;
  type: 'api-key';
  metadata: ApiKeyMetadata
  createdAt: Date;
}

interface BasicAuthCredential {
  id: string;
  name: string;
  type: 'basic-auth';
  metadata: BasicAuthMetadata
  createdAt: Date;
}

interface BearerCredential {
  id: string;
  name: string;
  type: 'bearer';
  metadata: BearerMetadata;
  createdAt: Date;
}

export type CredentialDetails = ApiKeyCredential | BasicAuthCredential | BearerCredential;