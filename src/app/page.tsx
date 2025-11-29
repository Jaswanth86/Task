"use client";

import { useState, useEffect, useTransition } from 'react';
import type { Task, SortingStrategy, SuggestedTask } from '@/lib/types';
import { initialTasks } from '@/lib/data';
import { sortTasks } from '@/lib/scoring';
import { getAnalysisExplanation, getSuggestedTasks } from '@/app/actions';
import { TaskForm } from '@/components/task-form';
import { ResultsDisplay } from '@/components/results-display';
import { Logo } from '@/components/logo';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [sortedTasks, setSortedTasks] = useState<Task[]>([]);
  const [strategy, setStrategy] = useState<SortingStrategy>('Smart Balance');
  const [analysis, setAnalysis] = useState<string>('');
  const [suggestions, setSuggestions] = useState<SuggestedTask[]>([]);
  const [isAnalyzing, startTransition] = useTransition();

  const handleAnalyzeTasks = (newTasks: Task[], newStrategy: SortingStrategy = strategy) => {
    setStrategy(newStrategy);
    setTasks(newTasks);
    
    startTransition(async () => {
      const sorted = sortTasks(newTasks, newStrategy);
      setSortedTasks(sorted);

      const [analysisRes, suggestionsRes] = await Promise.all([
        getAnalysisExplanation(sorted, newStrategy),
        getSuggestedTasks(sorted),
      ]);
      
      setAnalysis(analysisRes);
      setSuggestions(suggestionsRes);
    });
  };

  useEffect(() => {
    // Initial analysis on load
    handleAnalyzeTasks(initialTasks, 'Smart Balance');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="p-4 border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto">
          <Logo />
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          <div className="xl:col-span-4">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Add & Analyze Tasks</CardTitle>
              </CardHeader>
              <CardContent>
                <TaskForm
                  onAnalyze={handleAnalyzeTasks}
                  currentTasks={tasks}
                  isAnalyzing={isAnalyzing}
                />
              </CardContent>
            </Card>
          </div>

          <div className="xl:col-span-8">
            <ResultsDisplay
              tasks={sortedTasks}
              strategy={strategy}
              onStrategyChange={(newStrategy) => handleAnalyzeTasks(tasks, newStrategy)}
              analysis={analysis}
              suggestions={suggestions}
              isLoading={isAnalyzing}
            />
          </div>
        </div>
      </main>

       <footer className="mt-12 py-6 border-t border-border">
          <div className="container mx-auto text-center text-muted-foreground text-sm">
            <p>&copy; {new Date().getFullYear()} TaskWise. All rights reserved.</p>
          </div>
       </footer>
    </div>
  );
}
