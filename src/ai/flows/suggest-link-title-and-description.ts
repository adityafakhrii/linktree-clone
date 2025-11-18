'use server';
/**
 * @fileOverview AI tool to suggest compelling link titles and descriptions when a link is pasted.
 *
 * - suggestLinkTitleAndDescriptionFlow - The Genkit flow for this functionality.
 * - SuggestLinkTitleAndDescriptionInput - The input type for the flow.
 * - SuggestLinkTitleAndDescriptionOutput - The return type for the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestLinkTitleAndDescriptionInputSchema = z.object({
  link: z.string().url().describe('The link to analyze.'),
});
export type SuggestLinkTitleAndDescriptionInput = z.infer<typeof SuggestLinkTitleAndDescriptionInputSchema>;

const SuggestLinkTitleAndDescriptionOutputSchema = z.object({
  title: z.string().describe('The suggested title for the link.'),
  description: z.string().describe('The suggested description for the link.'),
});
export type SuggestLinkTitleAndDescriptionOutput = z.infer<typeof SuggestLinkTitleAndDescriptionOutputSchema>;


const prompt = ai.definePrompt({
  name: 'suggestLinkTitleAndDescriptionPrompt',
  input: {schema: SuggestLinkTitleAndDescriptionInputSchema},
  output: {schema: SuggestLinkTitleAndDescriptionOutputSchema},
  prompt: `You are an AI assistant that helps content creators and SME owners create compelling link titles and descriptions.

  Given a link, analyze its content and suggest an attractive title and description that are in line with Indonesian market trends.

  Link: {{{link}}} `,
});

export const suggestLinkTitleAndDescriptionFlow = ai.defineFlow(
  {
    name: 'suggestLinkTitleAndDescriptionFlow',
    inputSchema: SuggestLinkTitleAndDescriptionInputSchema,
    outputSchema: SuggestLinkTitleAndDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
