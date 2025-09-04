'use client';

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getInsightsAction } from '@/app/dashboard/ai-insights/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles } from 'lucide-react';
import { type GenerateBusinessInsightsOutput } from '@/ai/flows/generate-business-insights';
import { Skeleton } from '../ui/skeleton';

type Inputs = {
  businessData: string;
};

export default function AiInsightsForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<Inputs>();
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GenerateBusinessInsightsOutput | null>(null);
  const { toast } = useToast();

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setIsLoading(true);
    setResult(null);
    const response = await getInsightsAction(data.businessData);
    if ('error' in response) {
      toast({
        variant: 'destructive',
        title: 'Error Generating Insights',
        description: response.error,
      });
    } else {
      setResult(response);
    }
    setIsLoading(false);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Textarea
          placeholder="Paste your combined business data here. e.g., Freight: 500 deliveries, 95% on-time. Restaurant: $15k revenue, 4.5 star rating..."
          rows={10}
          className="text-base"
          {...register('businessData', { required: 'Business data is required to generate insights.' })}
        />
        {errors.businessData && <p className="text-sm font-medium text-destructive">{errors.businessData.message}</p>}
        <Button type="submit" disabled={isLoading} size="lg">
          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
          Generate Insights
        </Button>
      </form>

      {isLoading && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-muted-foreground">
              <Sparkles className="w-5 h-5" />
              Generating Insights...
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-4 w-[250px]" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-[80%]" />
          </CardContent>
        </Card>
      )}

      {result && (
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Sparkles className="w-6 h-6" />
              Your Business Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap font-sans text-sm">{result.insights}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
