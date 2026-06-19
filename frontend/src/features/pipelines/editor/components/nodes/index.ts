import { IconBrandVk, IconClock, IconCode, IconDatabaseExport, IconDatabaseImport, IconGitBranch, IconGitMerge, IconHandStop, IconMail, IconWorldWww } from "@tabler/icons-react";
import { ConditionNode } from "./ConditionNode/ConditionNode";
import { EmailNode } from "./EmailNode/EmailNode";
import { httpRequestNodeConfigSchema, httpRequestNodeFormSchema } from "./HttpRequestNode/http-node.schema";
import { HttpNodeConfigForm } from "./HttpRequestNode/HttpNodeConfigForm";
import { HttpRequestNode } from "./HttpRequestNode/HttpRequestNode";
import { ManualTriggerNode } from "./ManualTriggerNode/ManualTriggerNode";
import { ScheduleTriggerNode } from "./ScheduleTriggerNode/ScheduleTriggerNode";
import { ScriptNode } from "./ScriptNode/ScriptNode";
import { StorageReadNode } from "./StorageRead/StorageRead";
import { StorageWriteNode } from "./StorageWrite/StorageWrite";
import { emailNodeConfigSchema, emailNodeFormSchema } from "./EmailNode/email-node.schema";
import { EmailNodeConfigForm } from "./EmailNode/EmailNodeConfigForm";
import { scriptNodeConfigSchema, scriptNodeFormSchema } from "./ScriptNode/script-node.schema";
import { ScriptNodeConfigForm } from "./ScriptNode/ScriptNodeConfigForm";
import { storageWriteNodeConfigSchema, storageWriteNodeFormSchema } from "./StorageWrite/storage-write.schema";
import { StorageWriteNodeConfigForm } from "./StorageWrite/StorageWriteNodeForm";
import { conditionNodeConfigSchema, conditionNodeFormSchema } from "./ConditionNode/condition-node.schema";
import { ConditionNodeConfigForm } from "./ConditionNode/ConditionNodeConfigForm";
import { ScheduleTriggerConfigForm } from "./ScheduleTriggerNode/ScheduleTriggerConfigForm";
import { storageReadNodeConfigSchema, storageReadNodeFormSchema } from "./StorageRead/storage-read.schema";
import { StorageReadNodeConfigForm } from "./StorageRead/StorageReadNodeConfigForm";
import { scheduleTriggerConfigSchema } from "./ScheduleTriggerNode/schedule-trigger.schema";
import { MergeNode } from "./MergeNode/MergeNode";
import { mergeNodeConfigSchema } from "./MergeNode/merge-node.schema";
import { VKNotifyNode } from "./VKNotifyNode/VKNotifyNode";
import { vkNotifyNodeConfigSchema, vkNotifyNodeFormSchema } from "./VKNotifyNode/vk-notify-node.schema";
import { VKNotifyNodeConfigForm } from "./VKNotifyNode/VKNotifyNodeConfigForm";


export const nodeTypes = {
  'http': HttpRequestNode,
  'storage-read': StorageReadNode,
  'storage-write': StorageWriteNode,
  'email': EmailNode,
  'vk-notify': VKNotifyNode,
  'script': ScriptNode,
  'condition': ConditionNode,
  'merge': MergeNode,
  'trigger-manual': ManualTriggerNode,
  'trigger-schedule': ScheduleTriggerNode,
};

export const NODE_REGISTRY = {
  'trigger-manual': {
    label: 'Manual Trigger',
    description: null,
    icon: IconHandStop,
    flowComponent: ManualTriggerNode,
    configSchema: null,
    configForm: null,
  },

  'trigger-schedule': {
    label: 'Schedule Trigger',
    description: null,
    icon: IconClock,
    flowComponent: ScheduleTriggerNode,
    configSchema: scheduleTriggerConfigSchema,
    configForm: ScheduleTriggerConfigForm
  },

  'http': {
    label: 'HTTP Request',
    description: `Возвращает объект с кодом ответа, данными и заголовками { status, body, headers }`,
    icon: IconWorldWww,
    flowComponent: HttpRequestNode,
    formSchema: httpRequestNodeFormSchema,
    configSchema: httpRequestNodeConfigSchema,
    configForm: HttpNodeConfigForm,
  },

  'email': {
    label: 'Email',
    description: null,
    icon: IconMail,
    flowComponent: EmailNode,
    formSchema: emailNodeFormSchema,
    configSchema: emailNodeConfigSchema,
    configForm: EmailNodeConfigForm,
  },

  'vk-notify': {
    label: 'VK Notify',
    description: null,
    icon: IconBrandVk,
    flowComponent: VKNotifyNode,
    formSchema: vkNotifyNodeFormSchema,
    configSchema: vkNotifyNodeConfigSchema,
    configForm: VKNotifyNodeConfigForm
  },

  'script': {
    label: 'Script',
    description: `Скрипт принимает JSON-объект с данными конвейера через stdin и должен вернуть JSON-строку в stdout.
      Ограничение времени выполнения: 30 секунд
      Максимальный размер результата: 10 МБ`,
    icon: IconCode,
    flowComponent: ScriptNode,
    formSchema: scriptNodeFormSchema,
    configSchema: scriptNodeConfigSchema,
    configForm: ScriptNodeConfigForm
  },

  'storage-write': {
    label: 'Storage Write',
    description: null,
    icon: IconDatabaseImport,
    flowComponent: StorageWriteNode,
    formSchema: storageWriteNodeFormSchema,
    configSchema: storageWriteNodeConfigSchema,
    configForm: StorageWriteNodeConfigForm
  },

  'storage-read': {
    label: 'Storage Read',
    description: null,
    icon: IconDatabaseExport,
    flowComponent: StorageReadNode,
    formSchema: storageReadNodeFormSchema,
    configSchema: storageReadNodeConfigSchema,
    configForm: StorageReadNodeConfigForm
  },

  'condition': {
    label: 'Condition',
    description: null,
    icon: IconGitBranch,
    flowComponent: ConditionNode,
    formSchema: conditionNodeFormSchema,
    configSchema: conditionNodeConfigSchema,
    configForm: ConditionNodeConfigForm
  },

  'merge': {
    label: 'Merge',
    description: `Объединяет входные объекты с данными в один`,
    icon: IconGitMerge,
    flowComponent: MergeNode,
    formSchema: null,
    configSchema: null,
    configForm: null
  }
};