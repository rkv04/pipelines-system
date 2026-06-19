export interface PipelineListItem {
  id: string;
  name: string;
  isActive: boolean;
  lastRunAt: string | null;
  nextRunAt: string | null;
  lastStatus: "success" | "failed" | null;
  createdAt: string;
};

export interface PipelineFormValues {
  name: string;
};

export interface CreatePipelineDto {
  name: string;
};

export interface CreatePipelineResponse {
  id: string;
};

export interface UpdatePipelineMetadataDto {
  name: string;
};

export interface UpdatePipelineStatusDto {
  active: boolean;
};

export interface PipelineMetadataResponse {
  id: string;
  name: string;
};

export interface PipelineResponse {
  pipelineInfo: {
    name: string;
    isActive: boolean;
  };
  nodes: {
    id: string;
    positionX: number;
    positionY: number;
    type: string;
    config: Record<string, unknown>;
    pipelineId: string;
  }[];
  edges: {
    sourceNodeId: string;
    sourcePort: string;
    targetNodeId: string;
    targetPort: string;
    pipelineId: string;
  }[]
};

export interface UpdatePipelineDto {
  nodes: {
    id: string;
    positionX: number;
    positionY: number;
    type: string;
    config: unknown;
  }[];
  edges: {
    sourceNodeId: string;
    sourcePort: string;
    targetNodeId: string;
    targetPort: string;
  }[];
};

export interface PipelineRunsResponse {
  data: {
    id: string;
    status: "success" | "failed";
    runAt: Date;
  }[];
  total: number;
};

export interface NodeErrorResponse {
  nodeId: string;
  error: string;
  inputSnapshot: unknown;
};