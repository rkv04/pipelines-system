export interface PipelineContext {
  readonly pipelineId: string;
  readonly userId: string;
  readonly meta: {
    readonly timestamp: string;
    readonly date: string;
    readonly time: string;
    readonly datetime: string;
  }
};

export interface PipelineData {
  [key: string]: unknown;
};

export interface NodeExecutionResult {
  readonly data: PipelineData;
  readonly outPort: string;
  readonly newState?: unknown;
};