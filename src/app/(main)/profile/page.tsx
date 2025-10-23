'use client';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useUser, useFirestore, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import { EditProfileForm } from './edit-profile-form';
import { Calendar, CheckCircle, Coins, Trophy } from 'lucide-react';
import { collection, doc } from 'firebase/firestore';

export default function ProfilePage() {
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
    if (!firestore || !user) return null;
    return collection(firestore, `users/${user.uid}/userAchievements`);
  }, [firestore, user]);
  const { data: achievements } = useCollection(userAchievementsRef);


  const rank = users
    ? [...users]
        .sort((a, b) => b.points - a.points)
        .findIndex((u) => u.id === user?.uid) + 1
    : 0;

  const profileStats = [
    { label: 'Points', value: userData?.points?.toLocaleString() || 0, icon: Coins },
    { label: 'Rank', value: rank ? `#${rank}`: '-', icon: Trophy },
    { label: 'Member Since', value: user?.metadata.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString() : '-', icon: Calendar },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
            <Avatar className="h-24 w-24 border-4 border-primary/50">
              <AvatarImage src={user?.photoURL ?? undefined} alt={user?.displayName ?? ''} />
              <AvatarFallback className="text-3xl">
                {user?.displayName?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-1">
              <h1 className="text-3xl font-bold">{userData?.username || user?.displayName}</h1>
              <p className="text-muted-foreground">{user?.email}</p>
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
          {achievements && achievements.length > 0 ? (
            <ul className="space-y-4">
              {achievements.map((achievement) => (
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
                      Earned on {new Date(achievement.dateEarned.toDate()).toLocaleDateString()}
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
