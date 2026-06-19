import z from "zod";

export const vkNotifyNodeConfigSchema = z.object({
  peerId: z.number().min(1, 'Заполните поле'),
  message: z.string().min(1, 'Заполните поле')
});

export const vkNotifyNodeFormSchema = vkNotifyNodeConfigSchema;

export type VKNotifyNodeConfig = z.infer<typeof vkNotifyNodeConfigSchema>;
export type VKNotifyNodeFormValues = z.infer<typeof vkNotifyNodeFormSchema>;