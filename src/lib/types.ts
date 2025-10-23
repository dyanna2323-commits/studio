export type Achievement = {
  id: string;
  name: string;
  description: string;
  dateEarned: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  points: number;
  memberSince: string;
  achievements: Achievement[];
};

export type Challenge = {
  id: string;
  title: string;
  description: string;
  points: number;
  category: string;
};

export type Reward = {
  id: string;
  name: string;
  description: string;
  cost: number;
  imageUrl: string;
  imageHint: string;
};

export type PointHistory = {
  date: string;
  points: number;
};
