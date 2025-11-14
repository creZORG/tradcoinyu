import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import { leaderboardData } from "@/lib/mock-data";

export default function LeaderboardPage() {
  return (
    <div className="container py-12">
      <div className="mb-8 space-y-2 text-center">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">Ecosystem Leaderboard</h1>
        <p className="max-w-[700px] mx-auto text-muted-foreground text-lg">
          See who is leading the charge in the TradCoin ecosystem. The more you contribute, the higher you climb.
        </p>
      </div>

      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="text-primary" />
            Top Contributors
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {leaderboardData.map((user, index) => (
              <div
                key={user.rank}
                className={cn(
                  "flex items-center gap-4 p-3 rounded-lg",
                  index < 3 && "bg-primary/10 border border-primary/20 scale-105"
                )}
              >
                <div className="font-bold text-lg w-10 text-center flex-shrink-0">
                  {index < 3 ? (
                    <Trophy
                      className={cn(
                        "w-7 h-7 mx-auto",
                        index === 0 && "text-yellow-400",
                        index === 1 && "text-slate-400",
                        index === 2 && "text-yellow-700"
                      )}
                      strokeWidth={2.5}
                    />
                  ) : (
                    user.rank
                  )}
                </div>
                <Avatar className="h-12 w-12 border-2 border-primary/50">
                  <AvatarImage src={`https://i.pravatar.cc/150?u=${user.name}`} />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-semibold text-lg">{user.name}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-xl text-primary">{user.points.toLocaleString()} TP</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
