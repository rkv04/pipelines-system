import { type PipelineQueue } from "./PipelineQueue.js";


export class InMemoryPipelineQueue<T> implements PipelineQueue<T> {
  private queue: T[] = [];
  private resolvers: ((value: T) => void)[] = [];

  public async enqueue(item: T): Promise<void> {
    const resolve = this.resolvers.shift();
    if (resolve) {
      resolve(item);
    }
    else {
      this.queue.push(item);
    }
  }

  public async dequeue(): Promise<T> {
    if (this.queue.length > 0) {
      return this.queue.shift()!;
    }
    return new Promise<T>((resolve, reject) => {
      this.resolvers.push(resolve);
    });
  }

  public async isEmpty(): Promise<boolean> {
    return this.queue.length === 0;
  }

  public async size(): Promise<number> {
    return this.queue.length;
  }
};