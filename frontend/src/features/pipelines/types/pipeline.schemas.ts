import z from "zod";


export const pipelineFormValuesSchema = z.object({
  name: z.string().min(1, 'Заполните поле')
});