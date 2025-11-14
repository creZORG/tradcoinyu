import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Zap, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";


const pointPerks = [
    {
        icon: <Zap className="w-6 h-6 text-primary mb-4" />,
        title: "Exclusive Access",
        description: "Get priority access to new features, beta tests, and special community events before anyone else."
    },
    {
        icon: <CheckCircle className="w-6 h-6 text-primary mb-4" />,
        title: "Airdrop Allocation",
        description: "TradPoints will be a key factor in determining your allocation in the future mainnet token airdrop."
    },
    {
        icon: <Users className="w-6 h-6 text-primary mb-4" />,
        title: "Governance Power",
        description: "Shape the future of the TradCoin ecosystem by using your points to boost your voting power in governance."
    }
]

export function TradPoints() {
  return (
    <section id="tradpoints" className="bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              TradPoints
            </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Earn Your Stake in the Future</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              TradPoints are your reward for contributing to the TradCoin ecosystem. Complete tasks, participate in the testnet, create content, and help our community grow to earn points that represent your future stake in the network.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 mt-12">
            {pointPerks.map((perk) => (
                 <Card key={perk.title} className="bg-background/50 border-border/50">
                    <CardHeader>
                        {perk.icon}
                        <CardTitle className="text-xl">{perk.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{perk.description}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
        <div className="flex justify-center mt-12">
            <Link href="/tasks">
                <Button size="lg">
                    See All Tasks & Start Earning <ArrowRight className="ml-2" />
                </Button>
            </Link>
        </div>
      </div>
    </section>
  );
}
