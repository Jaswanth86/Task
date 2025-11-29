import type { z } from 'zod';
import type { taskSchema } from '@/lib/validators';

export type Task = z.infer<typeof taskSchema> & {
  score?: number;
};

export const sortingStrategies = [
  'Smart Balance',
  'Fastest Wins',
  'High Impact',
  'Deadline Driven',
] as const;

export type SortingStrategy = (typeof sortingStrategies)[number];

export type SuggestedTask = {
  title: string;
  explanation: string;
};
