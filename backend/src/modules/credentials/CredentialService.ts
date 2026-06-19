import { ConflictError, NotFoundError } from "../../common/exceptions/HttpErrors.js";
import { decrypt, encrypt } from "../../common/utils/crypto.utils.js";
import type { ICradle } from "../../container.js";
import type { CreateCredentialDto, Credential, UpdateCredentialDto } from "./credential.types.js";


export class CredentialService {
  private credentialRepository: ICradle['credentialRepository'];

  public constructor({ credentialRepository }: ICradle) {
    this.credentialRepository = credentialRepository;
  }

  public async getAll(userId: string) {
    return await this.credentialRepository.getAll(userId);
  }

  public async getById(id: string, userId: string): Promise<Credential> {
    const credential = await this.credentialRepository.getById(id, userId);
    if (!credential) {
      throw new NotFoundError('NOT_FOUND');
    }
    const decryptedData = decrypt(credential.encryptedData);
    return {
      id: credential.id,
      name: credential.name,
      type: credential.type,
      metadata: credential.metadata,
      secret: JSON.parse(decryptedData)
    } as Credential;
  }

  public async getByIdWithoutSecretData(credentialId: string, userId: string) {
    const credential = await this.credentialRepository.getByIdWithoutSecretData(credentialId, userId);
    if (!credential) {
      throw new NotFoundError('NOT_FOUND');
    }
    return {
      id: credential.id,
      name: credential.name,
      type: credential.type,
      metadata: credential.metadata,
      createdAt: credential.createdAt
    };
  }

  public async create(credential: CreateCredentialDto, userId: string) {
    const encryptedData = encrypt(JSON.stringify(credential.secret));
    const createdCredential = await this.credentialRepository.create({
      name: credential.name,
      type: credential.type,
      metadata: credential.metadata,
      encryptedData: encryptedData,
      userId: userId
    });
    return createdCredential;
  }

  public async update(id: string, userId: string, credential: UpdateCredentialDto) {
    const encryptedData = credential.secret
      ? encrypt(JSON.stringify(credential.secret))
      : undefined;

    const updatedCredential = await this.credentialRepository.update({
      id: id,
      type: credential.type,
      name: credential.name,
      metadata: credential.metadata,
      encryptedData: encryptedData,
      userId: userId
    });
    return updatedCredential;
  }

  public async delete(credentialId: string, userId: string) {
    const credentialInUse = await this.credentialRepository.checkCredentialInUse(credentialId);
    if (credentialInUse) {
      throw new ConflictError('CREDENTIAL_IN_USE');
    }
    await this.credentialRepository.delete(credentialId, userId);
  }
};