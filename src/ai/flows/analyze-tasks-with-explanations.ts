'use server';
/**
 * @fileOverview Analyzes tasks and provides explanations for different sorting strategies.
 *
 * - analyzeTasksWithExplanations - A function that analyzes tasks and provides explanations for sorting strategies.
 * - AnalyzeTasksWithExplanationsInput - The input type for the analyzeTasksWithExplanations function.
 * - AnalyzeTasksWithExplanationsOutput - The return type for the analyzeTasksWithExplanations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeTasksWithExplanationsInputSchema = z.object({
  tasks: z.array(
    z.object({
      title: z.string(),
      dueDate: z.string(),
      estimatedHours: z.number(),
      importance: z.number(),
      dependencies: z.array(z.string()).optional(),
    })
  ),
  sortingStrategy: z.enum([
    'Fastest Wins',
    'High Impact',
    'Deadline Driven',
    'Smart Balance',
  ]),
});
export type AnalyzeTasksWithExplanationsInput = z.infer<typeof AnalyzeTasksWithExplanationsInputSchema>;

const AnalyzeTasksWithExplanationsOutputSchema = z.object({
  explanation: z.string().describe('Explanation of the sorting strategy and its outcome.'),
});
export type AnalyzeTasksWithExplanationsOutput = z.infer<typeof AnalyzeTasksWithExplanationsOutputSchema>;

export async function analyzeTasksWithExplanations(
  input: AnalyzeTasksWithExplanationsInput
): Promise<AnalyzeTasksWithExplanationsOutput> {
  return analyzeTasksWithExplanationsFlow(input);
}

const analyzeTasksWithExplanationsPrompt = ai.definePrompt({
  name: 'analyzeTasksWithExplanationsPrompt',
  input: {schema: AnalyzeTasksWithExplanationsInputSchema},
  output: {schema: AnalyzeTasksWithExplanationsOutputSchema},
  prompt: `You are an AI task analyzer that explains the pros and cons of different task sorting strategies.

You are provided with a list of tasks, and a sorting strategy.

Tasks:
{{#each tasks}}
- Title: {{this.title}}, Due Date: {{this.dueDate}}, Estimated Hours: {{this.estimatedHours}}, Importance: {{this.importance}}, Dependencies: {{this.dependencies}}
{{/each}}

Sorting Strategy: {{sortingStrategy}}

Explain how the tasks will be sorted, what are the pros of sorting in this way, and what are the cons.
`,
});

const analyzeTasksWithExplanationsFlow = ai.defineFlow(
  {
    name: 'analyzeTasksWithExplanationsFlow',
    inputSchema: AnalyzeTasksWithExplanationsInputSchema,
    outputSchema: AnalyzeTasksWithExplanationsOutputSchema,
  },
  async input => {
    const {output} = await analyzeTasksWithExplanationsPrompt(input);
    return output!;
  }
);
