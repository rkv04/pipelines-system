import type { CreateCredentialDto, CredentialDetails, CredentialFormValues, UpdateCredentialDto } from "../types/credential.types";


export const CREDENTIAL_TYPES = [
  { value: 'api-key', label: 'API Key' },
  { value: 'basic-auth', label: 'Basic Auth' },
  { value: 'bearer', label: 'Bearer Token' }
] as const;

export const getCredentialTypeLabel = (value: string) =>
  CREDENTIAL_TYPES.find(t => t.value === value)?.label ?? value;

export const mapFormValuesToDto = (formValues: CredentialFormValues): CreateCredentialDto => {
  const { name, type } = formValues;
  switch (type) {
    case 'api-key':
      return {
        name,
        type,
        metadata: {
          placement: formValues.apiKey.placement,
          parameterName: formValues.apiKey.parameterName
        },
        secret: {
          key: formValues.apiKey.key
        }
      };

    case 'basic-auth':
      return {
        name,
        type,
        metadata: {},
        secret: {
          username: formValues.basicAuth.username,
          password: formValues.basicAuth.password
        }
      };
    case 'bearer':
      return {
        name,
        type,
        metadata: {},
        secret: {
          token: formValues.bearer.token
        }
      };
    default:
      throw new Error(`Unsupported credential type`);
  }
};

export const mapFormValuesToUpdateDto = (formValues: CredentialFormValues): UpdateCredentialDto => {
  const { name, type } = formValues;
  switch (type) {
    case 'api-key':
      return {
        name,
        type,
        metadata: {
          placement: formValues.apiKey.placement,
          parameterName: formValues.apiKey.parameterName
        },
        secret: formValues.apiKey.key
          ? { key: formValues.apiKey.key }
          : undefined
      };
    case 'basic-auth':
      return {
        name,
        type,
        metadata: {},
        secret: formValues.basicAuth.password
          ? { username: formValues.basicAuth.username, password: formValues.basicAuth.password }
          : undefined
      };
    case 'bearer':
      return {
        name,
        type,
        metadata: {},
        secret: formValues.bearer.token
          ? { token: formValues.bearer.token }
          : undefined
      };
    default:
      throw new Error(`Unsupported credential type`);
  }
};

export const mapDtoToFormValues = (dto: CredentialDetails): CredentialFormValues => {
  const base = {
    name: dto.name ?? '',
    apiKey: { placement: 'header' as const, parameterName: '', key: '' },
    basicAuth: { username: '', password: '' },
    bearer: { token: '' }
  };

  if (dto.type === 'api-key') {
    return {
      ...base,
      type: 'api-key',
      apiKey: {
        placement: dto.metadata.placement,
        parameterName: dto.metadata.parameterName,
        key: ''
      }
    };
  }

  if (dto.type === 'basic-auth') {
    return {
      ...base,
      type: 'basic-auth',
      basicAuth: {
        username: '',
        password: ''
      }
    };
  }

  return { ...base, type: 'bearer' };
};