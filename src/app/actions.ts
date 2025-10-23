'use server';

import { getChallengeSuggestion } from '@/ai/flows/ai-chatbot-assistance';
import { summarizeProfile } from '@/ai/flows/ai-chatbot-profile-summary';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { initializeApp, getApps } from 'firebase-admin/app';

if (getApps().length === 0) {
  initializeApp();
}

async function getUserData(uid: string) {
  const db = getFirestore();
  const userDoc = await db.collection('users').doc(uid).get();
  const userAchievements = await db.collection(`users/${uid}/userAchievements`).get();
  const users = await db.collection('users').orderBy('points', 'desc').get();
  
  const rank = users.docs.findIndex(doc => doc.id === uid) + 1;
  
  return {
    user: userDoc.data(),
    achievements: userAchievements.docs.map(doc => doc.data()),
    rank,
  };
}


export async function getBotResponse(
  message: string,
  type: 'suggestion' | 'summary' | 'generic'
): Promise<string> {
  try {
    const auth = getAuth();
    // This is a placeholder for getting the current user's ID
    // In a real app, you'd get this from the session
    const users = await auth.listUsers();
    if (users.users.length === 0) {
      return "I can't find any users.";
    }
    const currentUserId = users.users[0].uid; // Using first user for demo
    
    if (type === 'summary') {
      const { user, achievements, rank } = await getUserData(currentUserId);

      if (!user) {
        return "I couldn't find your profile data.";
      }

      const summaryInput = {
        username: user.username,
        achievements: achievements.map((a: any) => a.name),
        points: user.points,
        ranking: rank,
        profileDetails: `User since ${new Date(user.memberSince).toLocaleDateString()}.`,
      };
      const result = await summarizeProfile(summaryInput);
      return result.summary;
    }

    // For 'suggestion' or 'generic'
    const result = await getChallengeSuggestion({ message });
    return result.suggestion;
  } catch (error: any) {
    console.error('AI Error:', error);
    return `I'm sorry, I encountered an error and can't respond right now. ${error.message}`;
  }
}
