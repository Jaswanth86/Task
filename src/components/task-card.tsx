import type { Task } from '@/lib/types';
import { format, parseISO, isPast } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Clock, Star, AlertTriangle, GitBranch } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';


const getPriorityInfo = (score: number) => {
  if (score > 100) {
    return { label: 'Urgent', variant: 'destructive' as const, className: 'bg-red-500 text-white' };
  }
  if (score > 60) {
    return { label: 'High', variant: 'default' as const, className: 'bg-amber-500 text-white' };
  }
  if (score > 30) {
    return { label: 'Medium', variant: 'secondary' as const, className: 'bg-blue-500 text-white' };
  }
  return { label: 'Low', variant: 'outline' as const, className: 'bg-green-500 text-white' };
};

export function TaskCard({ task }: { task: Task }) {
  const { title, dueDate, estimatedHours, importance, score = 0, dependencies } = task;
  const priority = getPriorityInfo(score);
  const isOverdue = isPast(parseISO(dueDate));

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start gap-2">
          <CardTitle className="text-lg">{title}</CardTitle>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Badge variant={priority.variant} className={cn(priority.className, "whitespace-nowrap")}>
                  Score: {score}
                </Badge>
              </TooltipTrigger>
              <TooltipContent>
                <p>Priority: {priority.label}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar size={16} className={cn(isOverdue && 'text-destructive')} />
            <span className={cn(isOverdue && 'text-destructive font-semibold')}>
              {format(parseISO(dueDate), 'MMM dd, yyyy')}
              {isOverdue && <AlertTriangle size={14} className="inline ml-1" />}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={16} />
            <span>{estimatedHours} hr(s)</span>
          </div>
          <div className="flex items-center gap-2">
            <Star size={16} />
            <span>Importance: {importance}/10</span>
          </div>
        </div>
      </CardContent>
      {dependencies && dependencies.length > 0 && (
        <CardFooter>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <GitBranch size={14} />
                <span>Blocks {dependencies.length} task(s)</span>
            </div>
        </CardFooter>
      )}
    </Card>
  );
}
