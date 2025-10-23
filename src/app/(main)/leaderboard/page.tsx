import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { users, currentUser } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Crown } from 'lucide-react';

export default function LeaderboardPage() {
  const sortedUsers = [...users].sort((a, b) => b.points - a.points);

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
            {sortedUsers.map((user, index) => (
              <TableRow
                key={user.id}
                className={cn(
                  user.id === currentUser.id && 'bg-primary/10 hover:bg-primary/20'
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
                      <AvatarImage src={user.avatarUrl} alt={user.name} />
                      <AvatarFallback>
                        {user.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Joined {new Date(user.memberSince).toLocaleDateString()}
                      </p>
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
