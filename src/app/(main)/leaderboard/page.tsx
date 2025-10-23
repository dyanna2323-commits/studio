'use client';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { cn } from '@/lib/utils';
import { Crown } from 'lucide-react';
import { collection, orderBy, query } from 'firebase/firestore';
import { useMemo } from 'react';

export default function LeaderboardPage() {
  const { user: currentUser } = useUser();
  const firestore = useFirestore();
  
  const usersQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'users'), orderBy('points', 'desc'));
  }, [firestore]);

  const { data: sortedUsers } = useCollection(usersQuery);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Leaderboard</h1>
        <p className="text-muted-foreground">
          See how you stack up against other users.
        </p>
      </header>
      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16 text-center">Rank</TableHead>
              <TableHead>User</TableHead>
              <TableHead className="text-right">Points</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedUsers?.map((user, index) => (
              <TableRow
                key={user.id}
                className={cn(
                  user.id === currentUser?.uid && 'bg-primary/10 hover:bg-primary/20'
                )}
              >
                <TableCell className="text-center font-medium">
                  <div className="flex items-center justify-center">
                    {index === 0 && <Crown className="mr-2 h-5 w-5 text-amber-400" />}
                    {index + 1}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={user.avatar} alt={user.username} />
                      <AvatarFallback>
                        {user.username?.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{user.username}</p>
                      {/* <p className="text-sm text-muted-foreground">
                        Joined {new Date(user.memberSince).toLocaleDateString()}
                      </p> */}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-right font-bold text-primary">
                  {user.points.toLocaleString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
