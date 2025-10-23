import { currentUser, challenges } from '@/lib/data';
import { StatsCards } from '@/components/dashboard/stats-cards';
import { PointsChart } from '@/components/dashboard/points-chart';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const user = currentUser;
  const featuredChallenges = challenges.slice(0, 3);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Welcome back, {user.name.split(' ')[0]}!</h1>
      <StatsCards />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PointsChart />
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Featured Challenges</CardTitle>
            <CardDescription>Get started with these challenges.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {featuredChallenges.map(challenge => (
                <li key={challenge.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Star className="h-5 w-5"/>
                    </div>
                    <div>
                      <p className="font-medium">{challenge.title}</p>
                      <p className="text-sm text-muted-foreground">{challenge.points} Points</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" asChild>
                    <Link href="/challenges">
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
