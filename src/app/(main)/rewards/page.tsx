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
import { Coins, Gift } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect } from 'react';
import { useFirestore, useCollection, useUser, useDoc, useMemoFirebase, updateDocumentNonBlocking } from '@/firebase';
import { collection, doc } from 'firebase/firestore';

export default function RewardsPage() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const { user } = useUser();
  
  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);
  const { data: userData } = useDoc(userDocRef);

  const [points, setPoints] = useState(userData?.points || 0);

  useEffect(() => {
    if (userData) {
      setPoints(userData.points);
    }
  }, [userData]);

  const rewardsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'rewards');
  }, [firestore]);
  const { data: rewards } = useCollection(rewardsQuery);


  const handleRedeem = (cost: number) => {
    if (points >= cost) {
      const newPoints = points - cost;
      if (userDocRef) {
        updateDocumentNonBlocking(userDocRef, { points: newPoints });
      }
      setPoints(newPoints);
      toast({
        title: 'Reward Redeemed!',
        description: `You've spent ${cost} points. Enjoy your reward!`,
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Not enough points!',
        description: `You need ${cost - points} more points to redeem this reward.`,
      });
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Rewards</h1>
          <p className="text-muted-foreground">
            Use your points to redeem awesome rewards.
          </p>
        </div>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-amber-500/10 p-2 text-amber-500">
                <Coins className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Your Points</p>
                <p className="text-2xl font-bold">{points.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </header>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rewards?.map((reward) => (
          <Card key={reward.id} className="overflow-hidden">
            <div className="relative h-40 w-full">
              <Image
                src={reward.imageUrl}
                alt={reward.name}
                fill
                className="object-cover"
                data-ai-hint={reward.imageHint || "reward"}
              />
            </div>
            <CardHeader>
              <CardTitle>{reward.name}</CardTitle>
              <CardDescription>{reward.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex items-center gap-2 font-semibold text-primary">
                <Coins className="h-5 w-5" />
                <span>{reward.cost.toLocaleString()} Points</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" onClick={() => handleRedeem(reward.cost)}>
                <Gift className="mr-2 h-4 w-4" />
                Redeem
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
