import { z } from 'zod';
import type { DbUserExecutableSelect } from '../../db/schema/userExecutables.js';
import type { DbRuntimeSelect } from '../../db/schema/runtimes.js';
import type { Prettify } from '../../common/types/utils.js';

// API types
const scriptInfoSchema = z.object({
  name: z.string().min(1),
  runtimeId: z.enum(['python', 'bash', 'elf'])
});

const fileInfoSchema = z.object({
  path: z.string(),
  size: z.number().positive()
}).passthrough();

export const createScriptSchema = z.object({
  body: scriptInfoSchema,
  file: fileInfoSchema
});

export const updateScriptSchema = z.object({
  params: z.object({ id: z.uuid() }),
  body: scriptInfoSchema,
  file: fileInfoSchema.optional()
});

export const deleteScriptSchema = z.object({
  params: z.object({ id: z.uuid() })
});

export const queryScriptSchema = z.object({
  params: z.object({ id: z.uuid() })
});

export const downloadScriptSchema = z.object({
  params: z.object({ id: z.uuid() })
});

export type CreateScriptInfoDto = z.infer<typeof createScriptSchema>['body'];
export type UpdateScriptDto = z.infer<typeof updateScriptSchema>['body'];

// Inferred types
export interface ScriptShortInfo {
  id: string;
  name: string;
  displayFileName: string;
  runtimeName: string;
  createdAt: Date;
};