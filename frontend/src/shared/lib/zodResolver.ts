import { z } from 'zod';

export const zodResolver = (schema: z.ZodSchema) => (values: unknown) => {
  const result = schema.safeParse(values);
  if (result.success) return {};

  console.log(result.error.issues)

  const errors: Record<string, string> = {};
  result.error.issues.forEach((issue) => {
    const path = issue.path.join('.');
    if (!errors[path]) errors[path] = issue.message;
  });
  
  return errors;
};