import type { ExecutableNode, NodeIdType } from '../base/ExecutableNode.js';
import type { PipelineData, NodeExecutionResult, PipelineContext } from '../../execution/PipelineContext.js';
import { resolveConfig } from '../../config-resolvers/config-resolver.js';
import type { ICradle } from '../../../../../container.js';
import { NodeError } from '../../../../../common/exceptions/AppErrors.js';
import { VKNotifyNodeDefinition, VKNotifyNodePorts } from './vk-notify-node.definition.js';
import type { VKNotifyNodeConfig } from './vk-notify-node.types.js';
import { AppConfig } from '../../../../../common/AppConfig.js';
import type { HttpResponse } from '../../../../../infrastructure/http/HttpClient.js';


export class VKNotifyNode implements ExecutableNode {
  public static readonly Type = VKNotifyNodeDefinition.type;
  public static readonly Ports = VKNotifyNodePorts;

  public constructor(
    public readonly id: NodeIdType,
    public readonly config: VKNotifyNodeConfig,
    public readonly httpClient: ICradle['httpClient'],
    public readonly type: string = VKNotifyNode.Type,
  ) { };

  public async execute(inputs: Record<string, PipelineData>, ctx: PipelineContext): Promise<NodeExecutionResult> {
    const data = inputs[VKNotifyNode.Ports.In.Data]!;
    const resolvedConfig = this.resolveNodeConfig(data, ctx);

    let response: HttpResponse;

    try {
      response = await this.httpClient.request({
        url: 'https://api.vk.ru/method/messages.send',
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: this.buildRequestBody(resolvedConfig)
      });
    }
    catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      throw new NodeError(`Failed to send VK notification: ${message}`);
    }

    if (!response.ok) {
      throw new NodeError(`VK API request failed with status ${response.status}`);
    }

    const body = response.body as Record<string, unknown>;
    if (body.error) {
      const error = body.error as Record<string, unknown>;
      throw new NodeError(`VK API error ${error.error_code}: ${error.error_msg}`);
    }

    return {
      data,
      outPort: VKNotifyNode.Ports.Out.Data
    };
  }

  private buildRequestBody(config: VKNotifyNodeConfig): string {
    const params = new URLSearchParams({
      access_token: AppConfig.Vk.VK_ACCESS_TOKEN,
      peer_id: String(config.peerId),
      message: config.message,
      random_id: '0',
      v: '5.131',
    });

    return params.toString();
  }

  private resolveNodeConfig(data: PipelineData, ctx: PipelineContext): VKNotifyNodeConfig {
    return resolveConfig(
      this.config as Record<string, unknown>,
      data,
      ctx
    ) as VKNotifyNodeConfig;
  }
};