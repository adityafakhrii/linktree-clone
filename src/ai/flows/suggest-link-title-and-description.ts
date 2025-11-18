'use server';
/**
 * @fileOverview AI tool to suggest compelling link titles and descriptions when a link is pasted.
 *
 * - suggestLinkTitleAndDescription - A function that handles the link title and description suggestion process.
 * - SuggestLinkTitleAndDescriptionInput - The input type for the suggestLinkTitleAndDescription function.
 * - SuggestLinkTitleAndDescriptionOutput - The return type for the suggestLinkTitleAndDescription function.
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

export async function suggestLinkTitleAndDescription(input: SuggestLinkTitleAndDescriptionInput): Promise<SuggestLinkTitleAndDescriptionOutput> {
  return suggestLinkTitleAndDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestLinkTitleAndDescriptionPrompt',
  input: {schema: SuggestLinkTitleAndDescriptionInputSchema},
  output: {schema: SuggestLinkTitleAndDescriptionOutputSchema},
  prompt: `You are an AI assistant that helps content creators and SME owners create compelling link titles and descriptions.

  Given a link, analyze its content and suggest an attractive title and description that are in line with Indonesian market trends.

  Link: {{{link}}} `,
});

const suggestLinkTitleAndDescriptionFlow = ai.defineFlow(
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
