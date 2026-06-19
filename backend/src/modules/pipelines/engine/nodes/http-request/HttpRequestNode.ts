import type { ExecutableNode, NodeIdType } from '../base/ExecutableNode.js';
import type { PipelineData, NodeExecutionResult, PipelineContext } from '../../execution/PipelineContext.js';
import { HttpRequestNodePorts, HttpRequestNodeDefinition } from './http-request-node.definition.js';

import type { HttpRequestNodeConfig } from './http-request-node.types.js';
import { resolveConfig } from '../../config-resolvers/config-resolver.js';
import type { ICradle } from '../../../../../container.js';
import type { HttpResponse } from '../../../../../infrastructure/http/HttpClient.js';
import { NodeError } from '../../../../../common/exceptions/AppErrors.js';


export class HttpRequestNode implements ExecutableNode {
  public static readonly Type = HttpRequestNodeDefinition.type;
  public static readonly Ports = HttpRequestNodePorts;

  public constructor(
    public readonly id: NodeIdType,
    public readonly config: HttpRequestNodeConfig,
    public readonly credentialManager: ICradle['credentialManager'],
    public readonly httpClient: ICradle['httpClient'],
    public readonly type: string = HttpRequestNode.Type,
  ) { }

  public async execute(inputs: Record<string, PipelineData>, ctx: PipelineContext): Promise<NodeExecutionResult> {
    const data = inputs[HttpRequestNode.Ports.In.Data]!;
    const resolvedConfig = this.resolveNodeConfig(data, ctx);
    const { headers, queryParams } = await this.addAuthParams(resolvedConfig, ctx);

    let response: HttpResponse;

    try {
      response = await this.httpClient.request({
        url: resolvedConfig.url,
        method: resolvedConfig.method,
        headers,
        queryParams,
        body: resolvedConfig.body
      });
    }
    catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      throw new NodeError(`HTTP request failed: ${message}`);
    }

    if (!response.ok) {
      throw new NodeError(`HTTP request failed with status code ${response.status}`);
    }

    const outputField = resolvedConfig.outputField || 'payload';

    return {
      data: {
        ...data,
        [outputField]: {
          status: response.status,
          body: response.body,
          headers: response.headers
        }
      },
      outPort: HttpRequestNode.Ports.Out.Result
    };
  }

  private resolveNodeConfig(data: PipelineData, ctx: PipelineContext): HttpRequestNodeConfig {
    return resolveConfig(
      this.config as Record<string, unknown>,
      data,
      ctx
    ) as HttpRequestNodeConfig;
  }

  private async addAuthParams(config: HttpRequestNodeConfig, ctx: PipelineContext) {
    let headers = { ...config.headers };
    let queryParams = { ...config.queryParams };

    if (config.credentialId) {
      const authConfig = await this.credentialManager.getHttpAuthConfig(config.credentialId, ctx.userId);
      headers = { ...headers, ...authConfig.headers };
      queryParams = { ...queryParams, ...(authConfig.query ?? {}) };
    }

    return { headers, queryParams };
  }
}