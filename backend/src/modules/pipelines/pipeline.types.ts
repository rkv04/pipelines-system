import { z } from 'zod';

import type { DbEdgeInsert, DbEdgeSelect } from "../../db/schema/edges.js";
import type { DbNodeInsert, DbNodeSelect } from "../../db/schema/nodes.js";
import type { DbPipelineInsert, DbPipelineSelect } from "../../db/schema/pipelines.js";
import { httpRequestNodeConfigSchema } from './engine/nodes/http-request/http-request-node.types.js';
import { storageReadNodeConfigSchema } from './engine/nodes/storage-read/storage-read-node.types.js';
import { storageWriteNodeConfigSchema } from './engine/nodes/storage-write/storage-write-node.types.js';
import { EmailNodeConfigSchema } from './engine/nodes/email/email-node.types.js';
import { conditionNodeConfigSchema } from './engine/nodes/condition/condition-node.types.js';
import { ScriptNodeConfigSchema } from './engine/nodes/script/script-node.types.js';
import { triggerScheduleConfigSchema } from './engine/nodes/trigger-schedule/trigger-schedule.types.js';
import { triggerManualConfigSchema } from './engine/nodes/trigger-manual/trigger-manual.types.js';
import { mergeNodeConfigSchema } from './engine/nodes/merge/merge-node.types.js';
import { vkNodeConfigSchema } from './engine/nodes/vk-notify/vk-notify-node.types.js';


const baseNodeSchema = z.object({
  id: z.uuidv7(),
  positionX: z.number(),
  positionY: z.number()
});

const nodeSchema = z.discriminatedUnion('type', [
  baseNodeSchema.extend({
    type: z.literal('http'),
    config: httpRequestNodeConfigSchema
  }),
  baseNodeSchema.extend({
    type: z.literal('storage-read'),
    config: storageReadNodeConfigSchema
  }),
  baseNodeSchema.extend({
    type: z.literal('storage-write'),
    config: storageWriteNodeConfigSchema
  }),
  baseNodeSchema.extend({
    type: z.literal('email'),
    config: EmailNodeConfigSchema
  }),
  baseNodeSchema.extend({
    type: z.literal('vk-notify'),
    config: vkNodeConfigSchema
  }),
  baseNodeSchema.extend({
    type: z.literal('script'),
    config: ScriptNodeConfigSchema
  }),
  baseNodeSchema.extend({
    type: z.literal('condition'),
    config: conditionNodeConfigSchema
  }),
  baseNodeSchema.extend({
    type: z.literal('merge'),
    config: mergeNodeConfigSchema
  }),
  baseNodeSchema.extend({
    type: z.literal('trigger-schedule'),
    config: triggerScheduleConfigSchema
  }),
  baseNodeSchema.extend({
    type: z.literal('trigger-manual'),
    config: triggerManualConfigSchema
  })
]);

const nodesSchema = z.array(nodeSchema);

const edgesSchema = z.array(z.object({
  sourceNodeId: z.string().min(1),
  sourcePort: z.string(),
  targetNodeId: z.string().min(1),
  targetPort: z.string()
}));

const pipelineGraphSchema = z.object({
  nodes: nodesSchema,
  edges: edgesSchema
});

export const pipelineMetadataSchema = z.object({
  name: z.string().min(1)
});

export const createPipelineSchema = z.object({
  body: pipelineMetadataSchema
});

export const updatePipelineMetadataSchema = z.object({
  params: z.object({ id: z.uuid() }),
  body: pipelineMetadataSchema
});

export const updatePipelineStatusSchema = z.object({
  params: z.object({ id: z.uuid() }),
  body: z.object({
    active: z.boolean()
  })
});

export const updatePipelineSchema = z.object({
  params: z.object({ id: z.uuid() }),
  body: pipelineGraphSchema
});

export const runPipelineManuallySchema = z.object({
  params: z.object({ id: z.uuid() })
});

export const pipelineRunsQuerySchema = z.object({
  params: z.object({ id: z.uuid() }),
  query: z.object({
    limit: z.coerce.number().positive().default(20),
    page: z.coerce.number().int().positive().default(1)
  })
});

export const pipelineQuerySchema = z.object({
  params: z.object({ id: z.uuid() })
});

export const pipelineDeleteSchema = z.object({
  params: z.object({ id: z.uuid() })
});

export const nodeErrorsQuerySchema = z.object({
  params: z.object({
    pipelineId: z.uuid(),
    runId: z.uuid()
  })
});

export type CreatePipelineDto = z.infer<typeof createPipelineSchema>['body'];
export type UpdatePipelineDto = z.infer<typeof updatePipelineSchema>['body'];
export type UpdatePipelineMetadata = z.infer<typeof updatePipelineMetadataSchema>['body'];
export type UpdatePipelineStatusDto = z.infer<typeof updatePipelineStatusSchema>['body'];

export interface DbPipelineDataSelect {
  pipelineInfo: DbPipelineSelect;
  nodes: DbNodeSelect[];
  edges: DbEdgeSelect[];
};

export interface DbPipelineDataInsert {
  pipelineInfo: DbPipelineInsert,
  nodes: DbNodeInsert[],
  edges: DbEdgeInsert[]
};