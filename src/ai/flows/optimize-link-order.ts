'use server';

/**
 * @fileOverview Optimizes the order of links based on visitor behavior.
 *
 * - optimizeLinkOrder - A function that optimizes the order of links based on visitor behavior.
 * - OptimizeLinkOrderInput - The input type for the optimizeLinkOrder function.
 * - OptimizeLinkOrderOutput - The return type for the optimizeLinkOrder function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeLinkOrderInputSchema = z.object({
  links: z.array(
    z.object({
      id: z.string().describe('The unique identifier of the link.'),
      url: z.string().url().describe('The URL the link points to.'),
      title: z.string().describe('The title of the link.'),
      clicks: z.number().int().nonnegative().describe('The number of clicks the link has received.'),
    })
  ).describe('An array of link objects with their IDs, URLs, titles, and click counts.'),
  visitorDemographics: z.string().optional().describe('Optional information about the demographics of the visitors.'),
  recentClickTimestamps: z.array(z.number().int().nonnegative()).optional().describe('Optional array of recent click timestamps (Unix epoch in seconds).'),
});

export type OptimizeLinkOrderInput = z.infer<typeof OptimizeLinkOrderInputSchema>;

const OptimizeLinkOrderOutputSchema = z.object({
  orderedLinkIds: z.array(z.string()).describe('An array of link IDs representing the optimized order of links.'),
  reasoning: z.string().describe('Explanation of why the links are in the order suggested.'),
});

export type OptimizeLinkOrderOutput = z.infer<typeof OptimizeLinkOrderOutputSchema>;

export async function optimizeLinkOrder(input: OptimizeLinkOrderInput): Promise<OptimizeLinkOrderOutput> {
  return optimizeLinkOrderFlow(input);
}

const optimizeLinkOrderPrompt = ai.definePrompt({
  name: 'optimizeLinkOrderPrompt',
  input: {schema: OptimizeLinkOrderInputSchema},
  output: {schema: OptimizeLinkOrderOutputSchema},
  prompt: `You are an AI assistant that optimizes the order of links on a webpage to maximize user engagement and conversion rates.

  Analyze the following link data and visitor behavior information to determine the optimal order of the links.

  Links:
  {{#each links}}
  - ID: {{this.id}}
    Title: {{this.title}}
    URL: {{this.url}}
    Clicks: {{this.clicks}}
  {{/each}}

  {{#if visitorDemographics}}
  Visitor Demographics: {{visitorDemographics}}
  {{/if}}

  {{#if recentClickTimestamps}}
  Recent Click Timestamps (Unix epoch seconds):
  {{#each recentClickTimestamps}}
  - {{this}}
  {{/each}}
  {{/if}}

  Based on this data, provide an optimized order of link IDs in the "orderedLinkIds" array, and explain your reasoning for the suggested order in the "reasoning" field.

  Consider factors such as click-through rates, link relevance, visitor demographics, and recent click patterns.

  Ensure that the "orderedLinkIds" array contains all link IDs from the input, and that the order is logical and well-justified.

  Output MUST be valid JSON that matches the following schema:
  ${JSON.stringify(OptimizeLinkOrderOutputSchema.describe(''))}
  `,
});

const optimizeLinkOrderFlow = ai.defineFlow(
  {
    name: 'optimizeLinkOrderFlow',
    inputSchema: OptimizeLinkOrderInputSchema,
    outputSchema: OptimizeLinkOrderOutputSchema,
  },
  async input => {
    const {output} = await optimizeLinkOrderPrompt(input);
    return output!;
  }
);
