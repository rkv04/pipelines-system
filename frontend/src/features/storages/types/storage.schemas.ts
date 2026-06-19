import { z } from 'zod';


export const storageFormValuesSchema = z.object({
  name: z.string().min(1, 'Заполните поле'),
  description: z.string().optional(),
  maxRecords: z.number().int().positive('Число должно быть больше 0').optional()
});