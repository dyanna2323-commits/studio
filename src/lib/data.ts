import type { User, Challenge, Reward, Achievement, PointHistory } from './types';

export const achievements: Achievement[] = [
  { id: 'ach1', name: 'First Step', description: 'Complete your first challenge.', dateEarned: '2023-10-01' },
  { id: 'ach2', name: 'Explorer', description: 'Complete 5 challenges.', dateEarned: '2023-10-15' },
  { id: 'ach3', name: 'Adventurer', description: 'Complete 10 challenges.', dateEarned: '2023-11-05' },
  { id: 'ach4', name: 'High Roller', description: 'Earn 1000 points.', dateEarned: '2023-11-20' },
  { id: 'ach5', name: 'Social Butterfly', description: 'Invite a friend.', dateEarned: '2023-12-01' },
];

export const users: Omit<User, 'achievements'>[] = [
  { id: 'user1', name: 'Alex Johnson', email: 'alex@example.com', avatarUrl: 'https://picsum.photos/seed/1/100/100', points: 2350, memberSince: '2023-09-01' },
  { id: 'user2', name: 'Maria Garcia', email: 'maria@example.com', avatarUrl: 'https://picsum.photos/seed/2/100/100', points: 1980, memberSince: '2023-09-05' },
  { id: 'user3', name: 'Chen Wei', email: 'chen@example.com', avatarUrl: 'https://picsum.photos/seed/3/100/100', points: 1760, memberSince: '2023-09-12' },
  { id: 'user4', name: 'Fatima Al-Fassi', email: 'fatima@example.com', avatarUrl: 'https://picsum.photos/seed/4/100/100', points: 1540, memberSince: '2023-09-20' },
  { id: 'user5', name: 'David Smith', email: 'david@example.com', avatarUrl: 'https://picsum.photos/seed/5/100/100', points: 1320, memberSince: '2023-10-02' },
  { id: 'user6', name: 'Yuki Tanaka', email: 'yuki@example.com', avatarUrl: 'https://picsum.photos/seed/6/100/100', points: 1100, memberSince: '2023-10-10' },
  { id: 'user7', name: 'Amara Diallo', email: 'amara@example.com', avatarUrl: 'https://picsum.photos/seed/7/100/100', points: 950, memberSince: '2023-10-18' },
  { id: 'user8', name: 'Olivia Brown', email: 'olivia@example.com', avatarUrl: 'https://picsum.photos/seed/8/100/100', points: 780, memberSince: '2023-10-25' },
];

export const currentUser: User = {
  ...users[0],
  achievements: achievements.slice(0, 3),
};

export const challenges: Challenge[] = [
  { id: 'ch1', title: 'Morning Mile', description: 'Run or walk a mile before 9 AM.', points: 50, category: 'Fitness' },
  { id: 'ch2', title: 'Mindful Moment', description: 'Meditate for 10 minutes using any app.', points: 30, category: 'Wellness' },
  { id: 'ch3', title: 'Creative Sketch', description: 'Draw something for 15 minutes.', points: 40, category: 'Creativity' },
  { id: 'ch4', title: 'Read a Chapter', description: 'Read one chapter of any book.', points: 20, category: 'Learning' },
  { id: 'ch5', title: 'Hydration Hero', description: 'Drink 8 glasses of water today.', points: 30, category: 'Health' },
  { id: 'ch6', title: 'Digital Detox', description: 'No social media for 2 hours before bed.', points: 60, category: 'Wellness' },
  { id: 'ch7', title: 'Learn a Phrase', description: 'Learn to say "hello" in a new language.', points: 25, category: 'Learning' },
  { id: 'ch8', title: 'Healthy Meal', description: 'Cook a healthy meal from scratch.', points: 70, category: 'Health' },
];

export const rewards: Reward[] = [
  { id: 'rew1', name: 'Premium Theme', description: 'Unlock a new exclusive app theme.', cost: 500, imageUrl: 'https://picsum.photos/seed/r1/600/400', imageHint: 'abstract color' },
  { id: 'rew2', name: 'Donation to Charity', description: 'We donate $5 to a charity of your choice.', cost: 1000, imageUrl: 'https://picsum.photos/seed/r2/600/400', imageHint: 'helping hands' },
  { id: 'rew3', name: 'Exclusive Avatar', description: 'Get a limited edition avatar frame.', cost: 750, imageUrl: 'https://picsum.photos/seed/r3/600/400', imageHint: 'gold frame' },
  { id: 'rew4', name: 'Guided Meditation Pack', description: 'Access a pack of 10 guided meditations.', cost: 1200, imageUrl: 'https://picsum.photos/seed/r4/600/400', imageHint: 'calm lake' },
  { id: 'rew5', name: 'Digital Sticker Pack', description: 'A pack of fun digital stickers for your chats.', cost: 300, imageUrl: 'https://picsum.photos/seed/r5/600/400', imageHint: 'cute stickers' },
  { id: 'rew6', name: 'Plant a Tree', description: 'We will plant a tree in your name.', cost: 1500, imageUrl: 'https://picsum.photos/seed/r6/600/400', imageHint: 'small sapling' },
];

export const pointHistory: PointHistory[] = [
  { date: '2023-11-01', points: 1500 },
  { date: '2023-11-08', points: 1650 },
  { date: '2023-11-15', points: 1800 },
  { date: '2023-11-22', points: 2050 },
  { date: '2023-11-29', points: 2200 },
  { date: '2023-12-06', points: 2350 },
];
