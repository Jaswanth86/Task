import type { Task, SortingStrategy, SuggestedTask } from '@/lib/types';
import { sortingStrategies } from '@/lib/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SuggestedTasks } from './suggested-tasks';
import { AnalysisExplanation } from './analysis-explanation';
import { TaskList } from './task-list';
import { Separator } from './ui/separator';
import { Skeleton } from './ui/skeleton';

type ResultsDisplayProps = {
  tasks: Task[];
  strategy: SortingStrategy;
  onStrategyChange: (strategy: SortingStrategy) => void;
  analysis: string;
  suggestions: SuggestedTask[];
  isLoading: boolean;
};

export function ResultsDisplay({
  tasks,
  strategy,
  onStrategyChange,
  analysis,
  suggestions,
  isLoading,
}: ResultsDisplayProps) {
  const hasTasks = tasks.length > 0;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-2xl font-bold tracking-tight">Analysis Results</h2>
        <div className="flex items-center gap-2">
          <label htmlFor="strategy-select" className="text-sm font-medium text-muted-foreground">Sorting Strategy:</label>
          <Select value={strategy} onValueChange={(value) => onStrategyChange(value as SortingStrategy)}>
            <SelectTrigger id="strategy-select" className="w-[180px]">
              <SelectValue placeholder="Select strategy" />
            </SelectTrigger>
            <SelectContent>
              {sortingStrategies.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {!hasTasks && !isLoading ? (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <h3 className="text-lg font-medium text-muted-foreground">No tasks to analyze.</h3>
            <p className="text-sm text-muted-foreground">Add some tasks on the left to get started!</p>
        </div>
      ) : (
        <div className="space-y-8">
          <SuggestedTasks suggestions={suggestions} isLoading={isLoading} />
          <AnalysisExplanation analysis={analysis} isLoading={isLoading} />
          
          <div>
            <h3 className="text-xl font-semibold mb-4">Full Priority List</h3>
            <Separator className="mb-6" />
            {isLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-28 w-full" />)}
              </div>
            ) : (
              <TaskList tasks={tasks} />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
