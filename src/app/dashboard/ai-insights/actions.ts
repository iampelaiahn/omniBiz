"use server";

import { generateBusinessInsights, type GenerateBusinessInsightsOutput } from "@/ai/flows/generate-business-insights";

export async function getInsightsAction(businessData: string): Promise<GenerateBusinessInsightsOutput | { error: string }> {
  if (!businessData) {
    return { error: 'Business data cannot be empty.' };
  }
  
  try {
    const result = await generateBusinessInsights({ businessData });
    return result;
  } catch (e) {
    console.error(e);
    return { error: 'Failed to generate insights. Please try again later.' };
  }
}
