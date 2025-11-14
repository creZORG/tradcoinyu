'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, Code, MessageCircle, Twitter, Zap, Shield, Layers, Vote } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { tasks } from '@/lib/mock-data';
import React from 'react';

const categoryIcons: { [key: string]: React.ReactNode } = {
  Community: <MessageCircle className="w-8 h-8 text-primary" />,
  'Testnet & Staking': <Shield className="w-8 h-8 text-primary" />,
  'DeFi Actions': <Layers className="w-8 h-8 text-primary" />,
  'Mainnet Missions (Polygon)': <Code className="w-8 h-8 text-primary" />,
  Governance: <Vote className="w-8 h-8 text-primary" />,
};

export default function TasksPage() {
  return (
    <div className="container py-12">
      <div className="mb-8 space-y-2 text-center">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">TradPoint Quests</h1>
        <p className="max-w-[700px] mx-auto text-muted-foreground text-lg">
          Complete on-chain and community quests to earn TradPoints and secure your stake in the
          TradCoin ecosystem.
        </p>
      </div>

      <div className="space-y-12">
        {tasks.map((taskCategory) => (
          <div key={taskCategory.category}>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              {categoryIcons[taskCategory.category]}
              {taskCategory.category} Quests
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {taskCategory.items.map((item) => (
                <Card key={item.title} className="flex flex-col">
                  <CardHeader>
                    <CardTitle>{item.title}</CardTitle>
                    <CardDescription>
                      <Badge variant="outline" className="mt-2 text-primary border-primary">
                        +{item.points} TP
                      </Badge>
                      {item.isMainnet && (
                        <Badge variant="destructive" className="mt-2 ml-2">
                          Mainnet
                        </Badge>
                      )}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full" disabled={item.completed}>
                      {item.completed ? (
                        <>
                          <CheckCircle className="mr-2" />
                          Completed
                        </>
                      ) : (
                        <>
                          <Zap className="mr-2" />
                          Start Quest
                        </>
                      )}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
