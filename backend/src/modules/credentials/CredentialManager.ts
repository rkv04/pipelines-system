import { type ICradle } from "../../container.js";

import type {
  ApiKeyCredential,
  ApiKeyMeta,
  ApiKeySecret,
  BasicAuthCredential,
  BearerAuthCredential,
  HttpAuthParams
} from "./credential.types.js";


export class CredentialManager {
  private credentialService: ICradle['credentialService'];

  public constructor({ credentialService }: ICradle) {
    this.credentialService = credentialService;
  }

  public async getHttpAuthConfig(credentialId: string, userId: string) {
    const credential = await this.credentialService.getById(credentialId, userId);

    switch (credential.type) {
      case 'api-key':
        return this.resolveApiKey(credential.metadata, credential.secret);
      case 'basic-auth':
        return this.resolveBasicAuth(credential.secret);
      case 'bearer':
        return this.resolveBearerAuth(credential.secret);
      default:
        throw new Error(`Unsupported credential type: ${(credential as any).type}`);
    }
  }

  private resolveApiKey(metadata: ApiKeyMeta, secret: ApiKeySecret): HttpAuthParams{
    if (metadata.placement === 'query') {
      return { headers: {}, query: { [metadata.parameterName]: secret.key } };
    }
    return { headers: { [metadata.parameterName]: secret.key } };
  }

  private resolveBasicAuth(secret: BasicAuthCredential): HttpAuthParams {
    const encoded = Buffer.from(`${secret.username}:${secret.password}`).toString('base64');
    return { headers: { Authorization: `Basic ${encoded}` } };
  }

  private resolveBearerAuth(secret: BearerAuthCredential): HttpAuthParams {
    return { headers: { Authorization: `Bearer ${secret.token}` } };
  }
};