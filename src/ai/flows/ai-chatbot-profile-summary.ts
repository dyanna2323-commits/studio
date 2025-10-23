'use server';
/**
 * @fileOverview AI chatbot flow to summarize user profile and progress.
 *
 * - summarizeProfile - A function that summarizes the user's profile and progress.
 * - SummarizeProfileInput - The input type for the summarizeProfile function.
 * - SummarizeProfileOutput - The return type for the summarizeProfile function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeProfileInputSchema = z.object({
  username: z.string().describe('The username of the profile to summarize.'),
  achievements: z.array(z.string()).describe('List of achievements earned by the user.'),
  points: z.number().describe('The current points balance of the user.'),
  ranking: z.number().describe('The user ranking on the leaderboard.'),
  profileDetails: z.string().describe('A string containing the profile details of the user.'),
});
export type SummarizeProfileInput = z.infer<typeof SummarizeProfileInputSchema>;

const SummarizeProfileOutputSchema = z.object({
  summary: z.string().describe('A summary of the user profile and progress.'),
});
export type SummarizeProfileOutput = z.infer<typeof SummarizeProfileOutputSchema>;

export async function summarizeProfile(input: SummarizeProfileInput): Promise<SummarizeProfileOutput> {
  return summarizeProfileFlow(input);
}

const summarizeProfilePrompt = ai.definePrompt({
  name: 'summarizeProfilePrompt',
  input: {schema: SummarizeProfileInputSchema},
  output: {schema: SummarizeProfileOutputSchema},
  prompt: `You are an AI chatbot assistant that summarizes user profiles and progress within an application.

  Summarize the following user profile and progress information in a concise and informative way:

  Username: {{{username}}}
  Achievements: {{#each achievements}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Points: {{{points}}}
  Ranking: {{{ranking}}}
  Profile Details: {{{profileDetails}}}
  `,
});

const summarizeProfileFlow = ai.defineFlow(
  {
    name: 'summarizeProfileFlow',
    inputSchema: SummarizeProfileInputSchema,
    outputSchema: SummarizeProfileOutputSchema,
  },
  async input => {
    const {output} = await summarizeProfilePrompt(input);
    return output!;
  }
);
