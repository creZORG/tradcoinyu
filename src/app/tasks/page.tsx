'use client';
import { TASKS } from '@/lib/mock-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, Zap, TestTube, Code, MessageCircle, Users, GitMerge } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

const categoryIcons: { [key: string]: React.ReactNode } = {
  Community: <MessageCircle className="w-8 h-8 text-primary" />,
  Testnet: <TestTube className="w-8 h-8 text-primary" />,
  "DeFi Actions": <GitMerge className="w-8 h-8 text-primary" />,
  "Mainnet Missions (Polygon)": <Zap className="w-8 h-8 text-primary" />,
};

export default function TasksPage() {
  return (
    <div className="flex-1 space-y-8 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Tasks Center</h2>
          <p className="text-muted-foreground">
            Complete tasks to earn TradPoints and climb the leaderboard.
          </p>
        </div>
      </div>

      <div className="space-y-8">
        {TASKS.map((category) => (
          <div key={category.category}>
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-primary/10 rounded-full p-3 w-fit">
                {categoryIcons[category.category] || <Zap className="w-8 h-8 text-primary" />}
              </div>
              <h3 className="text-2xl font-bold tracking-tight">{category.category}</h3>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {category.items.map((task) => (
                <Card key={task.title} className="flex flex-col">
                  <CardHeader>
                    <CardTitle className="text-lg">{task.title}</CardTitle>
                    <CardDescription>{task.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <div className="flex justify-between items-center">
                      <Badge variant="outline" className="py-1 px-3">
                        <Zap className="w-3 h-3 mr-2 text-primary" />
                        {task.points.toLocaleString()} Points
                      </Badge>
                      {task.completed && (
                        <div className="flex items-center gap-2 text-green-500">
                          <CheckCircle className="w-5 h-5" />
                          <span className="font-semibold">Completed</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                  <div className="p-6 pt-0">
                    <Link href={task.href} passHref>
                      <Button className="w-full" disabled={task.completed}>
                        {task.completed ? 'Done' : 'Start Task'}
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
