import { Lightbulb } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

type AnalysisExplanationProps = {
  analysis: string;
  isLoading: boolean;
};

export function AnalysisExplanation({ analysis, isLoading }: AnalysisExplanationProps) {
  return (
    <Card className="bg-accent/20 border-accent/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-accent">
          <Lightbulb size={20} />
          <span>AI Strategy Analysis</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="text-foreground/80">
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ) : (
          <p>{analysis}</p>
        )}
      </CardContent>
    </Card>
  );
}
