import { publicApi, privateApi } from "../../../shared/api/apiClient";

import {
  type PipelineResponse,
  type CreatePipelineDto,
  type CreatePipelineResponse,
  type PipelineListItem,
  type UpdatePipelineMetadataDto,
  type PipelineMetadataResponse,
  type UpdatePipelineDto,
  type PipelineRunsResponse,
  type NodeErrorResponse,
  type UpdatePipelineStatusDto
} from "../types/pipeline.types";


export const pipelinesApi = {
  getAll: async (): Promise<PipelineListItem[]> => {
    const response = await privateApi.get<PipelineListItem[]>('/pipelines');
    return response.data;
  },

  getById: async (id: string): Promise<PipelineResponse> => {
    const response = await privateApi.get<PipelineResponse>(`/pipelines/${id}`);
    return response.data;
  },

  getMetadataById: async (id: string): Promise<PipelineMetadataResponse> => {
    const response = await privateApi.get<PipelineMetadataResponse>(`/pipelines/${id}/metadata`);
    return response.data;
  },

  getRunsById: async (id: string, params: { page?: number, limit?: number }): Promise<PipelineRunsResponse> => {
    const response = await privateApi.get<PipelineRunsResponse>(`/pipelines/${id}/runs`, {
      params
    });
    return response.data;
  },

  getNodeErrorsByRunId: async (pipelineId: string, runId: string): Promise<NodeErrorResponse[]> => {
    const response = await privateApi.get<NodeErrorResponse[]>(`/pipelines/${pipelineId}/runs/${runId}/node-errors`);
    return response.data;
  },

  create: async (pipelineDto: CreatePipelineDto): Promise<CreatePipelineResponse> => {
    const response = await privateApi.post<CreatePipelineResponse>('/pipelines', pipelineDto);
    return response.data;
  },

  update: async ({ id, data }: { id: string, data: UpdatePipelineDto }): Promise<void> => {
    await privateApi.put(`/pipelines/${id}`, data);
  },

  updateMetadata: async ({ id, data }: { id: string, data: UpdatePipelineMetadataDto }): Promise<void> => {
    await privateApi.patch(`/pipelines/${id}`, data);
  },

  updateStatus: async ({ id, data }: { id: string, data: UpdatePipelineStatusDto }): Promise<void> => {
    await privateApi.patch(`pipelines/${id}/status`, data);
  },

  delete: async (id: string): Promise<void> => {
    await privateApi.delete(`/pipelines/${id}`);
  },

  runById: async (id: string): Promise<void> => {
    await privateApi.post(`/pipelines/${id}/run`);
  },
};