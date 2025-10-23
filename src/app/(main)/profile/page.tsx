import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { currentUser, users } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { EditProfileForm } from './edit-profile-form';
import { Calendar, CheckCircle, Coins, Trophy } from 'lucide-react';

export default function ProfilePage() {
  const user = currentUser;
  const rank =
    [...users]
      .sort((a, b) => b.points - a.points)
      .findIndex((u) => u.id === user.id) + 1;

  const profileStats = [
    { label: 'Points', value: user.points.toLocaleString(), icon: Coins },
    { label: 'Rank', value: `#${rank}`, icon: Trophy },
    { label: 'Member Since', value: new Date(user.memberSince).toLocaleDateString(), icon: Calendar },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
            <Avatar className="h-24 w-24 border-4 border-primary/50">
              <AvatarImage src={user.avatarUrl} alt={user.name} />
              <AvatarFallback className="text-3xl">
                {user.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-1">
              <h1 className="text-3xl font-bold">{user.name}</h1>
              <p className="text-muted-foreground">{user.email}</p>
              <div className="flex flex-wrap justify-center gap-4 pt-2 md:justify-start">
                {profileStats.map(stat => (
                   <div key={stat.label} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <stat.icon className="h-4 w-4"/>
                    <span>{stat.label}: <strong>{stat.value}</strong></span>
                   </div>
                ))}
              </div>
            </div>
            <EditProfileForm />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Achievements</CardTitle>
          <CardDescription>
            A collection of your completed milestones.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {user.achievements.length > 0 ? (
            <ul className="space-y-4">
              {user.achievements.map((achievement) => (
                <li key={achievement.id} className="flex items-start gap-4 rounded-md border p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500/10 text-green-500">
                    <CheckCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{achievement.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {achievement.description}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Earned on {new Date(achievement.dateEarned).toLocaleDateString()}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-center text-muted-foreground">
              No achievements yet. Keep completing challenges!
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
