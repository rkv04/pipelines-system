import z from "zod";


export const mergeNodeConfigSchema = z.object({
  inputCount: z.number().int().positive()
});

export type MergeNodeConfig = z.infer<typeof mergeNodeConfigSchema>;