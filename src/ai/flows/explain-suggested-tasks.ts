'use server';
/**
 * @fileOverview Explains the top 3 suggested tasks based on their priority.
 *
 * - explainSuggestedTasks - A function that explains the top 3 suggested tasks.
 * - ExplainSuggestedTasksInput - The input type for the explainSuggestedTasks function.
 * - ExplainSuggestedTasksOutput - The return type for the explainSuggestedTasks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainSuggestedTasksInputSchema = z.array(z.object({
  title: z.string().describe('The title of the task.'),
  dueDate: z.string().describe('The due date of the task in ISO format (YYYY-MM-DD).'),
  estimatedHours: z.number().describe('The estimated hours to complete the task.'),
  importance: z.number().describe('The importance of the task on a scale of 1 to 10.'),
  dependencies: z.array(z.string()).describe('A list of task IDs that this task depends on.'),
  score: z.number().describe('The calculated priority score for the task.'),
}));
export type ExplainSuggestedTasksInput = z.infer<typeof ExplainSuggestedTasksInputSchema>;

const ExplainSuggestedTasksOutputSchema = z.array(z.object({
  title: z.string().describe('The title of the task.'),
  explanation: z.string().describe('The explanation of why the task was suggested.'),
}));
export type ExplainSuggestedTasksOutput = z.infer<typeof ExplainSuggestedTasksOutputSchema>;

export async function explainSuggestedTasks(input: ExplainSuggestedTasksInput): Promise<ExplainSuggestedTasksOutput> {
  return explainSuggestedTasksFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainSuggestedTasksPrompt',
  input: {schema: ExplainSuggestedTasksInputSchema},
  output: {schema: ExplainSuggestedTasksOutputSchema},
  prompt: `You are a helpful task management assistant. You are given a list of the top 3 tasks to work on today, sorted by priority score. For each task, explain why it was chosen, considering its title, due date, estimated hours, importance, dependencies, and score.

Tasks:
{{#each this}}
- Title: {{title}}
  Due Date: {{dueDate}}
  Estimated Hours: {{estimatedHours}}
  Importance: {{importance}}
  Dependencies: {{dependencies}}
  Score: {{score}}
{{/each}}

Explanations (in JSON format):
[
  {{#each this}}
  {
    "title": "{{title}}",
    "explanation": ""
  }}{{#unless @last}},{{/unless}}
  {{/each}}
]


`,
});

const explainSuggestedTasksFlow = ai.defineFlow(
  {
    name: 'explainSuggestedTasksFlow',
    inputSchema: ExplainSuggestedTasksInputSchema,
    outputSchema: ExplainSuggestedTasksOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
