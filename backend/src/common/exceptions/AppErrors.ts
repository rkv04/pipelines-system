export class AppError extends Error {
  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
  }
}

export class NodeError extends AppError {
  constructor(message: string) {
    super(message);
  }
}

export class PipelineExecutionError extends AppError {
  constructor(
    message: string,
    public readonly pipelineId: string
  ) {
    super(message);
  }
}

export class NodeExecutionError extends AppError {
  constructor(
    message: string,
    public readonly nodeId: string,
    public readonly pipelineId: string,
    public readonly inputSnapshot?: unknown,
  ) {
    super(message);
  }
}