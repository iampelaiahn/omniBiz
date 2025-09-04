// src/ai/flows/generate-business-insights.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating business insights and recommendations based on combined business data.
 *
 * - generateBusinessInsights - A function that triggers the business insights generation flow.
 * - GenerateBusinessInsightsInput - The input type for the generateBusinessInsights function.
 * - GenerateBusinessInsightsOutput - The return type for the generateBusinessInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBusinessInsightsInputSchema = z.object({
  businessData: z.string().describe('Combined data from all businesses, including KPIs and performance metrics.'),
});
export type GenerateBusinessInsightsInput = z.infer<typeof GenerateBusinessInsightsInputSchema>;

const GenerateBusinessInsightsOutputSchema = z.object({
  insights: z.string().describe('AI-generated insights and recommendations for business improvement and growth.'),
});
export type GenerateBusinessInsightsOutput = z.infer<typeof GenerateBusinessInsightsOutputSchema>;

export async function generateBusinessInsights(input: GenerateBusinessInsightsInput): Promise<GenerateBusinessInsightsOutput> {
  return generateBusinessInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBusinessInsightsPrompt',
  input: {schema: GenerateBusinessInsightsInputSchema},
  output: {schema: GenerateBusinessInsightsOutputSchema},
  prompt: `You are an AI-powered business consultant. Analyze the following combined business data and provide actionable insights and recommendations for improvement and growth across all ventures.

Data: {{{businessData}}}

Consider business-specific KPIs such as Average Delivery Time (for freight), Table Turnover Rate (for food outlets), and Herd Growth Rate (for livestock). Also incorporate information about sales, expenses, customer data from the CRM, and financial reports, and cross-reference data and provide insights relevant to the combination of all the business.

Provide specific and measurable recommendations that the business owner can implement immediately.`,
});

const generateBusinessInsightsFlow = ai.defineFlow(
  {
    name: 'generateBusinessInsightsFlow',
    inputSchema: GenerateBusinessInsightsInputSchema,
    outputSchema: GenerateBusinessInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
