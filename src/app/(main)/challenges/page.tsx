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
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Star } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { useFirestore, useCollection, useUser, useMemoFirebase, addDocumentNonBlocking } from '@/firebase';
import { collection, doc, serverTimestamp, writeBatch } from 'firebase/firestore';

export default function ChallengesPage() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const { user } = useUser();

  const challengesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'challenges');
  }, [firestore]);
  const { data: challenges } = useCollection(challengesQuery);

  const userChallengesQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return collection(firestore, `users/${user.uid}/userChallenges`);
  }, [firestore, user]);
  const { data: userChallenges } = useCollection(userChallengesQuery);

  const completedChallengeIds = useMemoFirebase(() => {
    return userChallenges?.map(uc => uc.challengeId) || [];
  }, [userChallenges]);


  const handleComplete = async (challengeId: string, points: number) => {
     if (!firestore || !user) return;
    
    const batch = writeBatch(firestore);

    // 1. Add to userChallenges
    const userChallengeRef = doc(collection(firestore, `users/${user.uid}/userChallenges`));
    batch.set(userChallengeRef, {
      challengeId: challengeId,
      userId: user.uid,
      completed: true,
      completedAt: serverTimestamp(),
    });

    // 2. Update user points
    const userRef = doc(firestore, 'users', user.uid);
    batch.update(userRef, {
      points: (userChallenges || []).length * 10 + points, // simplistic update for now
    });
    
    try {
      await batch.commit();
      toast({
        title: 'Challenge Completed!',
        description: `You've earned ${points} points.`,
      });
    } catch (e: any) {
       toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: e.message || 'Could not complete challenge.',
      });
    }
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
        {challenges?.map((challenge) => {
          const isCompleted = completedChallengeIds.includes(challenge.id);
          return (
            <Card key={challenge.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{challenge.name}</CardTitle>
                  {/* <Badge variant="secondary">{challenge.category}</Badge> */}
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
