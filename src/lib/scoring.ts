import { differenceInDays, parseISO } from 'date-fns';
import type { Task, SortingStrategy } from '@/lib/types';

/**
 * Calculates a priority score for a single task based on multiple factors.
 * The higher the score, the higher the priority.
 * @param task The task to score.
 * @param allTasks The list of all tasks, used to check for dependencies.
 * @returns A numerical priority score.
 */
const calculateSmartScore = (task: Task, allTasks: Task[]): number => {
  let score = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // 1. Urgency: How close is the due date?
  try {
    const dueDate = parseISO(task.dueDate);
    const daysUntilDue = differenceInDays(dueDate, today);

    if (daysUntilDue < 0) {
      score += 100 + Math.abs(daysUntilDue) * 2; // Overdue tasks get a high score, increasing the longer they are overdue.
    } else if (daysUntilDue <= 3) {
      score += 60 - daysUntilDue * 10; // High score for tasks due within 3 days.
    } else {
      score += Math.max(0, 20 - daysUntilDue); // Gradual score for tasks due within 3 weeks.
    }
  } catch (e) {
    // If date is invalid, urgency is not factored in.
  }

  // 2. Importance: User-defined importance (1-10).
  // This is a significant factor, so we give it a high multiplier.
  score += task.importance * 10;

  // 3. Effort: Is it a "quick win"?
  // Small, easy tasks get a bonus to encourage clearing them out.
  if (task.estimatedHours <= 2) {
    score += 15;
  }

  // 4. Dependencies: Does this task block other tasks?
  // A task gets a significant score boost for each task that depends on it.
  const dependents = allTasks.filter(t => t.dependencies.includes(task.id));
  score += dependents.length * 20;

  return Math.round(score);
};

// Sorting functions for different strategies
const smartBalanceSort = (a: Task, b: Task) => (b.score ?? 0) - (a.score ?? 0);
const fastestWinsSort = (a: Task, b: Task) => a.estimatedHours - b.estimatedHours;
const highImpactSort = (a: Task, b: Task) => b.importance - a.importance;
const deadlineDrivenSort = (a: Task, b: Task) => {
  try {
    return parseISO(a.dueDate).getTime() - parseISO(b.dueDate).getTime();
  } catch {
    return 0;
  }
};

/**
 * Sorts a list of tasks based on a selected strategy.
 * @param tasks The array of tasks to sort.
 * @param strategy The sorting strategy to use.
 * @returns A new array of sorted tasks, with scores calculated.
 */
export const sortTasks = (tasks: Task[], strategy: SortingStrategy): Task[] => {
  const tasksWithScores = tasks.map(task => ({
    ...task,
    score: calculateSmartScore(task, tasks),
  }));

  const sortedTasks = [...tasksWithScores];

  switch (strategy) {
    case 'Smart Balance':
      return sortedTasks.sort(smartBalanceSort);
    case 'Fastest Wins':
      return sortedTasks.sort(fastestWinsSort);
    case 'High Impact':
      return sortedTasks.sort(highImpactSort);
    case 'Deadline Driven':
      return sortedTasks.sort(deadlineDrivenSort);
    default:
      return tasksWithScores;
  }
};
