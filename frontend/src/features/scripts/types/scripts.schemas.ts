import z from "zod";


export const scriptFormValuesSchema = z.object({
  name: z.string().min(1),
  runtimeId: z.enum(['python', 'bash', 'elf'])
});