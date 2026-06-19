import type { ICradle } from "../../../../container.js";


export class NodeStateService {
  private nodeStateRepository: ICradle['nodeStateRepository'];

  public constructor({ nodeStateRepository }: ICradle) {
    this.nodeStateRepository = nodeStateRepository;
  }

  public async getState(nodeId: string, pipelineId: string): Promise<unknown | null> {
    return await this.nodeStateRepository.getState(nodeId, pipelineId);
  }

  public async updateState(nodeId: string, pipelineId: string, state: unknown) {
    await this.nodeStateRepository.upsertState(nodeId, pipelineId, state);
  }

  public async deleteState(nodeId: string, pipelineId: string) {
    await this.nodeStateRepository.deleteState(nodeId, pipelineId);
  }
}