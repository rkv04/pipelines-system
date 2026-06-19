import { z } from 'zod';

export const storageWriteNodeConfigSchema = z.object({
  data: z.record(z.string(), z.unknown()),
  storageId: z.uuid()
});

export const storageWriteNodeFormSchema = z.object({
  data: z.string().min(1, 'Заполните поле').refine((value) => {
    try {
      JSON.parse(value);
      return true;
    } catch {
      return false;
    }
  }, 'Введите корректный JSON'),
  storageId: z.uuid('Выберите хранилище'),
});

export type StorageWriteNodeConfig = z.infer<typeof storageWriteNodeConfigSchema>;
export type StorageWriteNodeFormValues = z.infer<typeof storageWriteNodeFormSchema>;