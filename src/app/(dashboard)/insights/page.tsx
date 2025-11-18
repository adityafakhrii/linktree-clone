import InsightsList from '@/components/insights/insights-list';
import { mockInsights } from '@/lib/data';

export default function InsightsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">
          AI Notifications & Insights
        </h2>
        <p className="text-muted-foreground">
          Discover optimization suggestions and performance reports from our AI.
        </p>
      </div>
      <InsightsList insights={mockInsights} />
    </div>
  );
}
