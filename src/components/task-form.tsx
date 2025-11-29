"use client";

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format } from 'date-fns';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Loader2 } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import type { Task } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

const singleTaskFormSchema = z.object({
  title: z.string().min(3, { message: 'Title must be at least 3 characters.' }),
  dueDate: z.date({ required_error: 'A due date is required.' }),
  estimatedHours: z.coerce.number().positive({ message: 'Must be greater than 0.' }),
  importance: z.coerce.number().min(1).max(10),
});

type SingleTaskFormValues = z.infer<typeof singleTaskFormSchema>;

const bulkTaskFormSchema = z.object({
  json: z.string().refine(
    (val) => {
      try {
        const parsed = JSON.parse(val);
        return Array.isArray(parsed);
      } catch {
        return false;
      }
    },
    { message: 'Please provide a valid JSON array.' }
  ),
});

type BulkTaskFormValues = z.infer<typeof bulkTaskFormSchema>;

type TaskFormProps = {
  onAnalyze: (tasks: Task[]) => void;
  currentTasks: Task[];
  isAnalyzing: boolean;
};

export function TaskForm({ onAnalyze, currentTasks, isAnalyzing }: TaskFormProps) {
  const { toast } = useToast();

  const singleTaskForm = useForm<SingleTaskFormValues>({
    resolver: zodResolver(singleTaskFormSchema),
    defaultValues: {
      title: '',
      estimatedHours: 1,
      importance: 5,
    },
  });

  const bulkTaskForm = useForm<BulkTaskFormValues>({
    resolver: zodResolver(bulkTaskFormSchema),
    defaultValues: {
      json: JSON.stringify(
        [
          { title: 'Example Task', dueDate: '2024-12-31', estimatedHours: 2, importance: 8, dependencies: [] },
        ],
        null,
        2
      ),
    },
  });

  const handleAddSingleTask = (values: SingleTaskFormValues) => {
    const newTask: Task = {
      id: `task-${crypto.randomUUID()}`,
      ...values,
      dueDate: format(values.dueDate, 'yyyy-MM-dd'),
      dependencies: [],
    };
    onAnalyze([ ...currentTasks, newTask]);
    singleTaskForm.reset();
    toast({ title: "Task Added & Analyzed", description: `"${newTask.title}" has been added.` });
  };
  
  const handleBulkAdd = (values: BulkTaskFormValues) => {
    try {
      const newTasksRaw = JSON.parse(values.json);
      const newTasks: Task[] = newTasksRaw.map((task: any) => ({
        ...task,
        id: task.id || `task-${crypto.randomUUID()}`,
      }));
      onAnalyze(newTasks);
      toast({ title: "Tasks Analyzed", description: `${newTasks.length} tasks have been analyzed.` });
    } catch (e) {
      toast({ variant: 'destructive', title: 'Invalid JSON', description: 'Could not parse the provided JSON data.'});
    }
  };

  return (
    <Tabs defaultValue="single" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="single">Single Task</TabsTrigger>
        <TabsTrigger value="bulk">Bulk JSON</TabsTrigger>
      </TabsList>
      <TabsContent value="single">
        <Form {...singleTaskForm}>
          <form onSubmit={singleTaskForm.handleSubmit(handleAddSingleTask)} className="space-y-4 pt-4">
            <FormField
              control={singleTaskForm.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Task Title</FormLabel>
                  <FormControl><Input placeholder="e.g., Design new homepage" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={singleTaskForm.control}
              name="dueDate"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Due Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => date < new Date("1900-01-01")}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
               <FormField
                control={singleTaskForm.control}
                name="estimatedHours"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Est. Hours</FormLabel>
                    <FormControl><Input type="number" step="0.5" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={singleTaskForm.control}
                name="importance"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Importance (1-10)</FormLabel>
                    <FormControl><Input type="number" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit" className="w-full" disabled={isAnalyzing}>
              {isAnalyzing ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</> : 'Add & Analyze'}
            </Button>
          </form>
        </Form>
      </TabsContent>
      <TabsContent value="bulk">
        <Form {...bulkTaskForm}>
          <form onSubmit={bulkTaskForm.handleSubmit(handleBulkAdd)} className="space-y-4 pt-4">
              <FormField
                control={bulkTaskForm.control}
                name="json"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Task JSON Array</FormLabel>
                    <FormControl><Textarea className="font-code h-48" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            <Button type="submit" className="w-full" disabled={isAnalyzing}>
              {isAnalyzing ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</> : 'Analyze Bulk Tasks'}
            </Button>
          </form>
        </Form>
      </TabsContent>
    </Tabs>
  );
}
