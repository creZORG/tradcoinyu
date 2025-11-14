import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Zap, Activity, Users, Award } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const userName = "Satoshi";
  const tradPoints = 1337;
  const rank = 42;
  const recentActivities = [
    { description: "Completed 'Follow on Twitter' task", points: 50, time: "2h ago" },
    { description: "Joined the Discord community", points: 100, time: "1d ago" },
    { description: "Deployed a testnet contract", points: 500, time: "3d ago" },
  ];

  return (
    <div className="container py-12">
      <div className="mb-8 space-y-2">
        <h1 className="text-4xl font-bold tracking-tighter">Welcome back, {userName}</h1>
        <p className="text-muted-foreground text-lg">Here's your TradCoin ecosystem dashboard.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="text-primary" />
              Your TradPoints Balance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-5xl font-bold">{tradPoints.toLocaleString()}</p>
            <p className="text-muted-foreground mt-2">
              Your points are accumulating. Keep participating to earn more!
            </p>
            <Link href="/tasks">
              <Button className="mt-4">
                <Award className="mr-2" />
                Earn More Points
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="text-primary" />
              Your Rank
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-5xl font-bold">#{rank}</p>
            <p className="text-muted-foreground mt-2">
              You're climbing the ranks. Keep it up!
            </p>
            <Link href="/leaderboard">
              <Button variant="outline" className="mt-4">View Leaderboard</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity />
              Recent Activity
            </CardTitle>
            <CardDescription>A log of your recent point-earning activities.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">{activity.description}</p>
                    <p className="text-sm text-muted-foreground">{activity.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">+{activity.points} TP</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
