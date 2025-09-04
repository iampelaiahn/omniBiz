import { BrainCircuit } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import AiInsightsForm from '@/components/dashboard/ai-insights-form';

export default function AiInsightsPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                 <div className="p-3 rounded-md bg-primary/10">
                    <BrainCircuit className="w-8 h-8 text-primary" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold font-headline">AI-Powered Business Insights</h1>
                    <p className="text-muted-foreground">
                        Get actionable insights and recommendations for your businesses.
                    </p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Generate Insights</CardTitle>
                    <CardDescription>
                        Provide combined data from your businesses to get AI-powered insights. You can include KPIs, performance metrics, sales data, customer feedback, and more. The more data you provide, the better the insights.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <AiInsightsForm />
                </CardContent>
            </Card>
        </div>
    );
}
