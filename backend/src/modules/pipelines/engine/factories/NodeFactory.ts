import type { ExecutableNode, NodeIdType } from '../nodes/base/ExecutableNode.js';
import { HttpRequestNode } from '../nodes/http-request/HttpRequestNode.js';
import { type HttpRequestNodeConfig } from '../nodes/http-request/http-request-node.types.js';
import { type NodeRawData } from '../../PipelineRepository.js';

import type { ICradle } from '../../../../container.js';
import { StorageWriteNode } from '../nodes/storage-write/StorageWriteNode.js';
import type { StorageWriteNodeConfig } from '../nodes/storage-write/storage-write-node.types.js';
import { StorageReadNode } from '../nodes/storage-read/StorageReadNode.js';
import type { StorageReadNodeConfig } from '../nodes/storage-read/storage-read-node.types.js';
import { ConditionNode } from '../nodes/condition/ConditionNode.js';
import type { ConditionNodeConfig } from '../nodes/condition/condition-node.types.js';
import { EmailNode } from '../nodes/email/EmailNode.js';
import type { EmailNodeConfig } from '../nodes/email/email-node.types.js';
import { ScriptNode } from '../nodes/script/ScriptNode.js';
import type { ScriptNodeConfig } from '../nodes/script/script-node.types.js';
import { TriggerManualNode } from '../nodes/trigger-manual/TriggerManualNode.js';
import type { TriggerManualNodeConfig } from '../nodes/trigger-manual/trigger-manual.types.js';
import { TriggerScheduleNode } from '../nodes/trigger-schedule/TriggerScheduleNode.js';
import type { TriggerScheduleNodeConfig } from '../nodes/trigger-schedule/trigger-schedule.types.js';
import { MergeNode } from '../nodes/merge/MergeNode.js';
import type { MergeNodeConfig } from '../nodes/merge/merge-node.types.js';
import { VKNotifyNode } from '../nodes/vk-notify/VKNotifyNode.js';
import type { VKNotifyNodeConfig } from '../nodes/vk-notify/vk-notify-node.types.js';


export class NodeFactory {
  private readonly credentialManager: ICradle['credentialManager'];
  private readonly userStorageService: ICradle['userStorageService'];
  private readonly nodeStateService: ICradle['nodeStateService'];
  private readonly userScriptService: ICradle['userScriptService'];
  private readonly httpClient: ICradle['httpClient'];
  private readonly emailService: ICradle['emailService'];

  public constructor({
    credentialManager,
    userStorageService,
    nodeStateService,
    userScriptService,
    httpClient,
    emailService
  }: ICradle) {
    this.credentialManager = credentialManager;
    this.userStorageService = userStorageService;
    this.nodeStateService = nodeStateService;
    this.httpClient = httpClient;
    this.emailService = emailService;
    this.userScriptService = userScriptService;
  }

  public create(nodeRawData: NodeRawData): ExecutableNode {
    switch (nodeRawData.type) {
      case HttpRequestNode.Type:
        return new HttpRequestNode(
          nodeRawData.id,
          nodeRawData.config as HttpRequestNodeConfig,
          this.credentialManager,
          this.httpClient,
        );
      case StorageWriteNode.Type:
        return new StorageWriteNode(
          nodeRawData.id,
          nodeRawData.config as StorageWriteNodeConfig,
          this.userStorageService
        );
      case StorageReadNode.Type:
        return new StorageReadNode(
          nodeRawData.id,
          nodeRawData.config as StorageReadNodeConfig,
          this.userStorageService,
          this.nodeStateService
        );
      case ConditionNode.Type:
        return new ConditionNode(
          nodeRawData.id,
          nodeRawData.config as ConditionNodeConfig,
        );
      case EmailNode.Type:
        return new EmailNode(
          nodeRawData.id,
          nodeRawData.config as EmailNodeConfig,
          this.emailService
        );
      case VKNotifyNode.Type:
        return new VKNotifyNode(
          nodeRawData.id,
          nodeRawData.config as VKNotifyNodeConfig,
          this.httpClient
        );
      case ScriptNode.Type:
        return new ScriptNode(
          nodeRawData.id,
          nodeRawData.config as ScriptNodeConfig,
          this.userScriptService
        );
      case MergeNode.Type:
        return new MergeNode(
          nodeRawData.id,
          nodeRawData.config as MergeNodeConfig,
        );
      case TriggerManualNode.Type:
        return new TriggerManualNode(
          nodeRawData.id,
          nodeRawData.config as TriggerManualNodeConfig,
        );
      case TriggerScheduleNode.Type:
        return new TriggerScheduleNode(
          nodeRawData.id,
          nodeRawData.config as TriggerScheduleNodeConfig,
        );
      default:
        throw new Error(`Unknown node type ${nodeRawData.type}`);
    };
  }
};