import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Code, MessageCircle, Twitter, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const tasks = [
  {
    category: "Community",
    icon: <MessageCircle className="w-8 h-8 text-primary" />,
    items: [
      { title: "Join our Discord", points: 100, completed: true, href: "#" },
      { title: "Follow on Twitter", points: 50, completed: true, href: "#" },
      { title: "Retweet our announcement", points: 75, completed: false, href: "#" },
      { title: "Participate in a governance poll", points: 150, completed: false, href: "#" },
    ]
  },
  {
    category: "Testnet",
    icon: <Code className="w-8 h-8 text-primary" />,
    items: [
      { title: "Request testnet funds", points: 200, completed: false, href: "#" },
      { title: "Deploy a smart contract", points: 500, completed: true, href: "#" },
      { title: "Make a transaction", points: 100, completed: false, href: "#" },
      { title: "Report a bug", points: 1000, completed: false, href: "#" },
    ]
  },
  {
    category: "Content Creation",
    icon: <Twitter className="w-8 h-8 text-primary" />,
    items: [
      { title: "Write a thread about TradCoin", points: 750, completed: false, href: "#" },
      { title: "Create a short video explainer", points: 1500, completed: false, href: "#" },
      { title: "Design a meme", points: 250, completed: false, href: "#" },
    ]
  }
];

export default function TasksPage() {
  return (
    <div className="container py-12">
      <div className="mb-8 space-y-2 text-center">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">TradPoint Quests</h1>
        <p className="max-w-[700px] mx-auto text-muted-foreground text-lg">
          Complete quests to earn TradPoints and secure your stake in the TradCoin ecosystem.
        </p>
      </div>

      <div className="space-y-12">
        {tasks.map(taskCategory => (
          <div key={taskCategory.category}>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              {taskCategory.icon}
              {taskCategory.category} Quests
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {taskCategory.items.map(item => (
                <Card key={item.title} className="flex flex-col">
                  <CardHeader>
                    <CardTitle>{item.title}</CardTitle>
                    <CardDescription>
                      <Badge variant="outline" className="mt-2 text-primary border-primary">
                        +{item.points} TP
                      </Badge>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-sm text-muted-foreground">
                      Engage with our platform and community to earn points.
                    </p>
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
