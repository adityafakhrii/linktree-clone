import { format } from 'date-fns';
import type { AiInsight } from '@/lib/definitions';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface InsightsListProps {
  insights: AiInsight[];
}

export default function InsightsList({ insights }: InsightsListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Insights</CardTitle>
        <CardDescription>Here's what our AI has been up to.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-8">
          {insights.map((insight) => (
            <div key={insight.id} className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 p-3 text-primary">
                <insight.icon className="h-6 w-6" />
              </div>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">
                  {insight.title}
                </p>
                <p className="text-sm text-muted-foreground">
                  {insight.description}
                </p>
                <p className="text-xs text-muted-foreground">
                  {format(new Date(insight.date), 'MMMM d, yyyy')}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
