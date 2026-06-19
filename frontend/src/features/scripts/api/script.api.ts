import { privateApi } from "../../../shared/api/apiClient";
import type { CreateScriptDto, ScriptDetails, ScriptListItem, UpdateScriptDto } from "../types/scripts.types";


export const scriptsApi = {
  getAll: async (): Promise<ScriptListItem[]> => {
    const response = await privateApi.get<ScriptListItem[]>('/scripts');
    return response.data;
  },

  getById: async (id: string): Promise<ScriptDetails> => {
    const response = await privateApi.get(`/scripts/${id}`);
    return response.data;
  },

  getFile: async (id: string): Promise<void> => {
    const response = await privateApi.get(`/scripts/${id}/file`, {
      responseType: 'blob'
    });

    const disposition = response.headers['content-disposition'];
    const filename = disposition
      ?.match(/filename="?([^"]+)"?/)?.[1]
      ?? `script-${id}`;

    const url = URL.createObjectURL(response.data);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  },

  create: async (scriptDto: CreateScriptDto): Promise<void> => {
    const formData = new FormData();
    formData.append('name', scriptDto.name);
    formData.append('runtimeId', scriptDto.runtimeId);
    formData.append('file', scriptDto.file ?? '');

    await privateApi.post('/scripts', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  },

  update: async (scriptDto: UpdateScriptDto): Promise<void> => {
    const formData = new FormData();
    formData.append('name', scriptDto.name);
    formData.append('runtimeId', scriptDto.runtimeId);
    formData.append('file', scriptDto.file ?? '');

    await privateApi.put(`/scripts/${scriptDto.id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  },

  delete: async (id: string): Promise<void> => {
    await privateApi.delete(`/scripts/${id}`);
  },

}