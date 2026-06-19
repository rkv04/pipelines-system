import z from "zod";


export const emailNodeConfigSchema = z.object({
  to: z.string().min(1, 'Заполните поле'),
  subject: z.string().min(1, 'Заполните поле'),
  body: z.string().optional(),
});

export const emailNodeFormSchema = emailNodeConfigSchema;

export type EmailNodeConfig = z.infer<typeof emailNodeConfigSchema>;
export type EmailNodeFormValues = z.infer<typeof emailNodeFormSchema>;