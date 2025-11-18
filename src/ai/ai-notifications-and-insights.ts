'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing AI-powered notifications and insights related to link optimization and performance.
 *
 * - provideAINotificationsAndInsights - A function that generates AI-driven notifications and insights.
 * - AINotificationsAndInsightsInput - The input type for the provideAINotificationsAndInsights function.
 * - AINotificationsAndInsightsOutput - The return type for the provideAINotificationsAndInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AINotificationsAndInsightsInputSchema = z.object({
  linkAnalytics: z.string().describe('Aggregated link analytics data, including click counts, geographic data, and referring sources.'),
  linkOrder: z.string().describe('Current link order on the user profile.'),
  userPreferences: z.string().describe('User preferences related to link presentation and content.'),
});
export type AINotificationsAndInsightsInput = z.infer<typeof AINotificationsAndInsightsInputSchema>;

const AINotificationsAndInsightsOutputSchema = z.object({
  summary: z.string().describe('A summary of optimization suggestions and daily performance reports.'),
  optimizationSuggestions: z.array(z.string()).describe('Specific suggestions for optimizing link titles, descriptions, or order.'),
  performanceReport: z.string().describe('A daily performance report highlighting key metrics and trends.'),
});
export type AINotificationsAndInsightsOutput = z.infer<typeof AINotificationsAndInsightsOutputSchema>;

export async function provideAINotificationsAndInsights(input: AINotificationsAndInsightsInput): Promise<AINotificationsAndInsightsOutput> {
  return aiNotificationsAndInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiNotificationsAndInsightsPrompt',
  input: {schema: AINotificationsAndInsightsInputSchema},
  output: {schema: AINotificationsAndInsightsOutputSchema},
  prompt: `You are an AI assistant providing notifications and insights to content creators and business owners to optimize their links. Analyze the provided data and generate a summary, optimization suggestions, and a performance report.

Link Analytics Data: {{{linkAnalytics}}}
Current Link Order: {{{linkOrder}}}
User Preferences: {{{userPreferences}}}

Instructions:
1.  Provide a concise summary of key insights, including overall performance and potential areas for improvement.
2.  Generate specific, actionable suggestions for optimizing link titles, descriptions, or order, to increase click-through rates and engagement.
3.  Create a daily performance report highlighting key metrics, trends, and significant changes in visitor behavior.

Summary:
{{summary}}

Optimization Suggestions:
{{#each optimizationSuggestions}}- {{{this}}}
{{/each}}

Performance Report:
{{performanceReport}}`,
});

const aiNotificationsAndInsightsFlow = ai.defineFlow(
  {
    name: 'aiNotificationsAndInsightsFlow',
    inputSchema: AINotificationsAndInsightsInputSchema,
    outputSchema: AINotificationsAndInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
