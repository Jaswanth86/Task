'use server';

import { analyzeTasksWithExplanations } from '@/ai/flows/analyze-tasks-with-explanations';
import { explainSuggestedTasks } from '@/ai/flows/explain-suggested-tasks';
import type { Task, SortingStrategy } from '@/lib/types';
import type { ExplainSuggestedTasksInput } from '@/ai/flows/explain-suggested-tasks';

export async function getAnalysisExplanation(
  tasks: Task[],
  sortingStrategy: SortingStrategy
): Promise<string> {
  try {
    const analysis = await analyzeTasksWithExplanations({ tasks, sortingStrategy });
    return analysis.explanation;
  } catch (error) {
    console.error('Error getting analysis explanation:', error);
    return 'Could not generate an explanation for this sorting strategy at this time. Please try again.';
  }
}

export async function getSuggestedTasks(tasks: Task[]) {
  try {
    const topTasks: ExplainSuggestedTasksInput = tasks.slice(0, 3).map(task => ({
        title: task.title,
        dueDate: task.dueDate,
        estimatedHours: task.estimatedHours,
        importance: task.importance,
        dependencies: task.dependencies,
        score: task.score || 0,
    }));

    if (topTasks.length === 0) {
      return [];
    }
    
    const suggestions = await explainSuggestedTasks(topTasks);
    return suggestions;
  } catch (error) {
    console.error('Error getting suggested tasks:', error);
    return tasks.slice(0, 3).map(task => ({
        title: task.title,
        explanation: 'This task is one of the highest priority items based on the "Smart Balance" analysis, considering its urgency, importance, and effort.'
    }));
  }
}
