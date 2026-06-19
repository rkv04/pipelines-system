import { publicApi, privateApi } from "../../../shared/api/apiClient";
import type { CreateCredentialDto, CredentialDetails, CredentialListItem, UpdateCredentialDto } from "../types/credential.types";


export const credentialsApi = {
  getShortInfo: async (): Promise<CredentialListItem[]> => {
    const response = await privateApi.get<CredentialListItem[]>('/credentials');
    return response.data;
  },

  getById: async (id: string): Promise<CredentialDetails> => {
    const response = await privateApi.get<CredentialDetails>(`/credentials/${id}`);
    return response.data;
  },

  create: async (credentialDto: CreateCredentialDto): Promise<void> => {
    await privateApi.post('/credentials', credentialDto);
  },

  update: async ({id, data}: {id: string, data: UpdateCredentialDto}): Promise<void> => {
    await privateApi.put(`/credentials/${id}`, data);
  },

  delete: async (id: string): Promise<void> => {
    await privateApi.delete(`/credentials/${id}`);
  }
};