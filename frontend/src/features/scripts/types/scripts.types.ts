import type z from "zod";
import type { scriptFormValuesSchema } from "./scripts.schemas";


// export type ScriptFormValues = z.infer<typeof scriptFormValuesSchema>;


export interface ScriptFormValues {
  name: string;
  runtimeId: string;
  file: File | null;
};

export interface CreateScriptDto {
  name: string;
  runtimeId: string;
  file: File;
};

export interface UpdateScriptDto {
  id: string;
  name: string;
  runtimeId: string;
  file: File | null;
};

export interface ScriptListItem {
  id: string;
  name: string;
  displayFileName: string;
  runtimeName: string;
  createdAt: Date;
};

export interface ScriptDetails {
  id: string;
  name: string;
  displayFileName: string;
  runtimeId: string;
  createdAt: Date;
};