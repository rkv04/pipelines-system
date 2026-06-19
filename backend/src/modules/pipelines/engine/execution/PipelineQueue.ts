export interface PipelineQueue<T> {
  enqueue(item: T): Promise<void>;
  dequeue(): Promise<T>;
  isEmpty(): Promise<boolean>;
};