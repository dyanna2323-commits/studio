'use server';

/**
 * @fileOverview This file defines the AI chatbot assistance flow for suggesting challenges to users.
 *
 * - `getChallengeSuggestion` - A function that takes a user message and returns a suggested challenge.
 * - `ChallengeSuggestionInput` - The input type for the getChallengeSuggestion function.
 * - `ChallengeSuggestionOutput` - The output type for the getChallengeSuggestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChallengeSuggestionInputSchema = z.object({
  message: z.string().describe('The user message to the chatbot.'),
});
export type ChallengeSuggestionInput = z.infer<typeof ChallengeSuggestionInputSchema>;

const ChallengeSuggestionOutputSchema = z.object({
  suggestion: z.string().describe('The suggested challenge for the user.'),
});
export type ChallengeSuggestionOutput = z.infer<typeof ChallengeSuggestionOutputSchema>;

export async function getChallengeSuggestion(input: ChallengeSuggestionInput): Promise<ChallengeSuggestionOutput> {
  return challengeSuggestionFlow(input);
}

const challengeSuggestionPrompt = ai.definePrompt({
  name: 'challengeSuggestionPrompt',
  input: {schema: ChallengeSuggestionInputSchema},
  output: {schema: ChallengeSuggestionOutputSchema},
  prompt: `You are a helpful chatbot that suggests challenges to users based on their messages.

  The user is asking for a challenge suggestion. Suggest a challenge that the user might find interesting based on their message.

  User message: {{{message}}}

  Suggestion:`,
});

const challengeSuggestionFlow = ai.defineFlow(
  {
    name: 'challengeSuggestionFlow',
    inputSchema: ChallengeSuggestionInputSchema,
    outputSchema: ChallengeSuggestionOutputSchema,
  },
  async input => {
    const {output} = await challengeSuggestionPrompt(input);
    return output!;
  }
);
