import { privateApi } from "../../../shared/api/apiClient";
import type { CreateStorageDto, StorageDataQueryParams, StorageDataResponse, StorageListItem, UpdateStorageDto } from "../types/storage.types";


export const storagesApi = {
  getAll: async (): Promise<StorageListItem[]> => {
    const response = await privateApi.get<StorageListItem[]>('/storages');
    return response.data;
  },

  getById: async (id: string): Promise<any> => {
    const response = await privateApi.get(`/storages/${id}`);
    return response.data;
  },

  getStorageDataById: async (id: string, params: StorageDataQueryParams): Promise<StorageDataResponse> => {
    const response = await privateApi.get<StorageDataResponse>(`/storages/${id}/data`, {
      params
    });
    return response.data;
  },

  create: async (storageDto: CreateStorageDto): Promise<void> => {
    await privateApi.post('/storages', storageDto);
  },

  update: async (storageDto: UpdateStorageDto): Promise<void> => {
    await privateApi.put(`/storages/${storageDto.id}`, storageDto);
  },

  delete: async (id: string): Promise<void> => {
    await privateApi.delete(`/storages/${id}`);
  },

  clearStorageById: async (id: string): Promise<void> => {
    await privateApi.delete(`/storages/${id}/data`);
  },

  deleteRecordById: async ({ storageId, recordId }: { storageId: string, recordId: string }): Promise<void> => {
    await privateApi.delete(`/storages/${storageId}/${recordId}`);
  },

  export: async (id: string): Promise<void> => {
    const response = await privateApi.get(`/storages/${id}/export`, {
      responseType: 'blob'
    });

    const disposition = response.headers['content-disposition'];
    const filename = disposition
      ?.match(/filename="?([^"]+)"?/)?.[1]
      ?? `storage-${id}`;

    const url = URL.createObjectURL(response.data);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  },

};