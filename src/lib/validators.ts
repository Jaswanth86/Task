import { z } from 'zod';

export const taskSchema = z.object({
  id: z.string(),
  title: z.string().min(3, { message: 'Title must be at least 3 characters long.' }),
  dueDate: z.string().refine((val) => !isNaN(Date.parse(val)), { message: 'Please enter a valid date.' }),
  estimatedHours: z.coerce.number().positive({ message: 'Estimated hours must be greater than 0.' }),
  importance: z.coerce.number().min(1, "Min is 1").max(10, "Max is 10"),
  dependencies: z.array(z.string()).default([]),
});

export type TaskInput = z.infer<typeof taskSchema.omit({ id: true })>;
