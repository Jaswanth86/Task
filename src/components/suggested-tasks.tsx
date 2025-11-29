import { Star } from 'lucide-react';
import type { SuggestedTask } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from './ui/skeleton';

type SuggestedTasksProps = {
  suggestions: SuggestedTask[];
  isLoading: boolean;
};

export function SuggestedTasks({ suggestions, isLoading }: SuggestedTasksProps) {
  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Top 3 Suggestions for Today</h3>
       <div className="grid gap-4 md:grid-cols-3">
        {isLoading ? (
          [...Array(3)].map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-5 w-3/4" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-5/6" />
              </CardContent>
            </Card>
          ))
        ) : (
          suggestions.map((task, index) => (
            <Card key={index} className="flex flex-col">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Star className="text-amber-400 fill-amber-400" size={20} />
                  {task.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{task.explanation}</CardDescription>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
