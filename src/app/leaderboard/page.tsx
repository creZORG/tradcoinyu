'use client';
import { USERS } from '@/lib/mock-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Crown, ArrowUp, ArrowDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function LeaderboardPage() {
  const sortedUsers = [...USERS].sort((a, b) => b.points - a.points);

  const getRankIndicator = (change: number) => {
    if (change > 0) return <ArrowUp className="h-4 w-4 text-green-500" />;
    if (change < 0) return <ArrowDown className="h-4 w-4 text-red-500" />;
    return null;
  };

  const getBadgeForRank = (rank: number) => {
    if (rank <= 3) return <Badge variant="destructive" className="bg-yellow-400 text-yellow-900 hover:bg-yellow-400/80">Top 3</Badge>;
    if (rank <= 10) return <Badge variant="secondary">Top 10</Badge>;
    return null;
  }

  const getRankStyling = (rank: number) => {
    switch (rank) {
      case 1:
        return 'border-yellow-400 border-2 shadow-yellow-400/20 shadow-lg';
      case 2:
        return 'border-gray-400 border-2 shadow-gray-400/20 shadow-lg';
      case 3:
        return 'border-orange-600 border-2 shadow-orange-600/20 shadow-lg';
      default:
        return 'border-border';
    }
  }

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Leaderboard</h2>
      </div>
      <p className="text-muted-foreground">
        See who is leading the charge in the TradCoin ecosystem. Complete tasks to climb the ranks!
      </p>

      <div className="space-y-4">
        {sortedUsers.map((user, index) => {
          const rank = index + 1;
          return (
            <Card key={user.id} className={cn('transition-all hover:shadow-md', getRankStyling(rank))}>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="flex items-center gap-4 w-1/12">
                  <span className="text-lg font-bold text-muted-foreground min-w-[2rem] text-center">{rank}</span>
                  {rank === 1 && <Crown className="h-6 w-6 text-yellow-400" />}
                </div>

                <div className="flex items-center gap-4 flex-grow w-5/12">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.handle}</p>
                  </div>
                </div>

                <div className="w-3/12 hidden md:flex items-center gap-2">
                  {getBadgeForRank(rank)}
                </div>

                <div className="w-2/12 flex items-center justify-end gap-2 ml-auto text-right">
                  <span className="text-lg font-bold text-primary">{user.points.toLocaleString()}</span>
                  <span className="text-sm text-muted-foreground">pts</span>
                </div>

                <div className="w-1/12 hidden sm:flex items-center justify-end gap-1">
                   {getRankIndicator(user.rankChange)}
                   {user.rankChange !== 0 && <span className={cn('text-sm', user.rankChange > 0 ? 'text-green-500' : 'text-red-500')}>{Math.abs(user.rankChange)}</span>}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
