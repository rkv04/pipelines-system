import z from "zod";

export const mergeNodeConfigSchema = z.object({
  inputCount: z.number().int().positive().optional()
});

export type MergeNodeConfig = z.infer<typeof mergeNodeConfigSchema>;