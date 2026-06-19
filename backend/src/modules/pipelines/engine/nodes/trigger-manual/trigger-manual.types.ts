import z from "zod";


export const triggerManualConfigSchema = z.object({});

export type TriggerManualNodeConfig = z.infer<typeof triggerManualConfigSchema>;