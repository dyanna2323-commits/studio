'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { challenges } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Star } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

export default function ChallengesPage() {
  const { toast } = useToast();
  const [completed, setCompleted] = useState<string[]>([]);

  const handleComplete = (challengeId: string, points: number) => {
    setCompleted(prev => [...prev, challengeId]);
    toast({
      title: 'Challenge Completed!',
      description: `You've earned ${points} points.`,
    });
  };
  
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Challenges</h1>
        <p className="text-muted-foreground">
          Complete challenges to earn points and climb the leaderboard.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {challenges.map((challenge) => {
          const isCompleted = completed.includes(challenge.id);
          return (
            <Card key={challenge.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{challenge.title}</CardTitle>
                  <Badge variant="secondary">{challenge.category}</Badge>
                </div>
                <CardDescription>{challenge.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="flex items-center gap-2 text-primary font-semibold">
                  <Star className="h-5 w-5" />
                  <span>{challenge.points} Points</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full"
                  onClick={() => handleComplete(challenge.id, challenge.points)}
                  disabled={isCompleted}
                >
                  {isCompleted ? <><CheckCircle className="mr-2 h-4 w-4" /> Completed</> : 'Mark as Complete'}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
