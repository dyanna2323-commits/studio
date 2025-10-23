'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, ShieldCheck, Coins } from 'lucide-react';
import { currentUser, users } from '@/lib/data';

export function StatsCards() {
  const user = currentUser;
  const rank =
    [...users]
      .sort((a, b) => b.points - a.points)
      .findIndex((u) => u.id === user.id) + 1;

  const stats = [
    {
      title: 'Total Points',
      value: user.points.toLocaleString(),
      icon: Coins,
      color: 'text-amber-500',
    },
    {
      title: 'Achievements',
      value: user.achievements.length,
      icon: ShieldCheck,
      color: 'text-green-500',
    },
    {
      title: 'Leaderboard Rank',
      value: `#${rank}`,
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
