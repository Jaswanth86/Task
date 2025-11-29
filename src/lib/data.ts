import type { Task } from './types';
import { format } from 'date-fns';

const today = new Date();
const tomorrow = new Date();
tomorrow.setDate(today.getDate() + 1);
const inThreeDays = new Date();
inThreeDays.setDate(today.getDate() + 3);
const nextWeek = new Date();
nextWeek.setDate(today.getDate() + 7);
const yesterday = new Date();
yesterday.setDate(today.getDate() - 1);

export const initialTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Deploy new feature to production',
    dueDate: format(tomorrow, 'yyyy-MM-dd'),
    estimatedHours: 4,
    importance: 9,
    dependencies: ['task-2', 'task-3'],
  },
  {
    id: 'task-2',
    title: 'Final round of testing for new feature',
    dueDate: format(today, 'yyyy-MM-dd'),
    estimatedHours: 3,
    importance: 8,
    dependencies: ['task-3'],
  },
  {
    id: 'task-3',
    title: 'Merge develop branch to main',
    dueDate: format(today, 'yyyy-MM-dd'),
    estimatedHours: 1,
    importance: 7,
    dependencies: [],
  },
  {
    id: 'task-4',
    title: 'Plan Q4 marketing campaign',
    dueDate: format(nextWeek, 'yyyy-MM-dd'),
    estimatedHours: 16,
    importance: 8,
    dependencies: [],
  },
  {
    id: 'task-5',
    title: 'Fix minor CSS bug on landing page',
    dueDate: format(inThreeDays, 'yyyy-MM-dd'),
    estimatedHours: 0.5,
    importance: 3,
    dependencies: [],
  },
  {
    id: 'task-6',
    title: 'Update team on project progress',
    dueDate: format(today, 'yyyy-MM-dd'),
    estimatedHours: 1,
    importance: 5,
    dependencies: [],
  },
  {
    id: 'task-7',
    title: 'Submit expense report for last month',
    dueDate: format(yesterday, 'yyyy-MM-dd'),
    estimatedHours: 1,
    importance: 2,
    dependencies: [],
  },
];
