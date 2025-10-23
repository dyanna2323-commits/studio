'use server';

import { getChallengeSuggestion } from '@/ai/flows/ai-chatbot-assistance';
import { summarizeProfile } from '@/ai/flows/ai-chatbot-profile-summary';
import { currentUser, users } from '@/lib/data';

export async function getBotResponse(
  message: string,
  type: 'suggestion' | 'summary' | 'generic'
): Promise<string> {
  try {
    if (type === 'summary') {
      const user = currentUser;
      const ranking =
        [...users]
          .sort((a, b) => b.points - a.points)
          .findIndex((u) => u.id === user.id) + 1;
      const summaryInput = {
        username: user.name,
        achievements: user.achievements.map((a) => a.name),
        points: user.points,
        ranking: ranking,
        profileDetails: `User since ${user.memberSince}.`,
      };
      const result = await summarizeProfile(summaryInput);
      return result.summary;
    }

    // For 'suggestion' or 'generic'
    const result = await getChallengeSuggestion({ message });
    return result.suggestion;
  } catch (error) {
    console.error('AI Error:', error);
    return "I'm sorry, I encountered an error and can't respond right now.";
  }
}
