import { NotFoundError } from "../../../../common/exceptions/HttpErrors.js";
import { decrypt, encrypt } from "../../../../common/utils/crypto.utils.js";
import type { ICradle } from "../../../../container.js";


export class PipelineLogService {
  private pipelineLogRepository: ICradle['pipelineLogRepository'];
  private pipelineRepository: ICradle['pipelineRepository'];

  public constructor({ pipelineLogRepository, pipelineRepository }: ICradle) {
    this.pipelineLogRepository = pipelineLogRepository;
    this.pipelineRepository = pipelineRepository;
  }

  public async getRunsByPipelineId(
    pipelineId: string,
    userId: string,
    params: { limit: number, page: number }
  ) {
    const pipelineExists = await this.pipelineRepository.existsByUser(pipelineId, userId);
    if (!pipelineExists) {
      throw new NotFoundError('NOT_FOUND');
    }
    return this.pipelineLogRepository.getRunsByPipelineId(pipelineId, params.limit, params.page);
  }
  
  public async getNodeErrorsByRunId(pipelineId: string, runId: string, userId: string) {
    const pipelineExists = this.pipelineRepository.existsByUser(pipelineId, userId);
    if (!pipelineExists) {
      throw new NotFoundError('NOT_FOUND');
    }
    const nodeErrors = await this.pipelineLogRepository.getNodeErrorsByRunId(runId);

    const decryptedErrors = nodeErrors.map(nodeError => ({
      nodeId: nodeError.nodeId,
      error: nodeError.error,
      inputSnapshot: JSON.parse(decrypt(nodeError.encryptedSnapshot))
    }));

    return decryptedErrors;
  }

  public async createRunLog(
    pipelineId: string,
    status: 'success' | 'failed',
    runAt: Date
  ) {
    const runId = await this.pipelineLogRepository.createRunLog({
      pipelineId: pipelineId,
      status: status,
      runAt: runAt
    });

    return runId;
  }

  public async createNodeErrorLog(
    runId: string,
    nodeId: string,
    error: string,
    inputSnapshot?: unknown
  ) {
    const encryptedSnapshot = encrypt(JSON.stringify(inputSnapshot));
    await this.pipelineLogRepository.createNodeErrorLog({
      runId: runId,
      nodeId: nodeId,
      error: error,
      encryptedSnapshot
    });
  }
};