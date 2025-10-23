'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, ShieldCheck, Coins } from 'lucide-react';
import { useUser, useFirestore, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import { collection, doc } from 'firebase/firestore';

export function StatsCards() {
  const { user } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);
  const { data: userData } = useDoc(userDocRef);

  const usersCollectionRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'users');
  }, [firestore]);
  const { data: users } = useCollection(usersCollectionRef);
  
  const userAchievementsRef = useMemoFirebase(() => {
    if(!firestore || !user) return null;
    return collection(firestore, 'users', user.uid, 'userAchievements');
  }, [firestore, user]);
  const { data: achievements } = useCollection(userAchievementsRef);


  const rank = users
    ? [...users]
        .sort((a, b) => b.points - a.points)
        .findIndex((u) => u.id === user?.uid) + 1
    : 0;

  const stats = [
    {
      title: 'Total Points',
      value: userData?.points?.toLocaleString() || '0',
      icon: Coins,
      color: 'text-amber-500',
    },
    {
      title: 'Achievements',
      value: achievements?.length || 0,
      icon: ShieldCheck,
      color: 'text-green-500',
    },
    {
      title: 'Leaderboard Rank',
      value: rank ? `#${rank}` : '-',
      icon: Trophy,
      color: 'text-blue-500',
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 text-muted-foreground ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
