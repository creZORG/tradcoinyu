import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Coins, Handshake, ShoppingBasket, Sparkles } from "lucide-react";

const features = [
  {
    icon: <ShoppingBasket className="h-8 w-8 text-primary" />,
    title: "Fuel for the Marketplace",
    description: "TradCoin ($TRAD) is the native utility token of Tradinta, Africa's premier B2B marketplace. It's designed to facilitate seamless transactions, reducing fees and settlement times for cross-border trade."
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: "Incentivize Quality",
    description: "Users earn TradPoints for positive actions like verified sales, 5-star reviews, and platform engagement. These points will be convertible to $TRAD, creating a powerful reward system for trustworthy participants."
  },
  {
    icon: <Handshake className="h-8 w-8 text-primary" />,
    title: "Community Governance",
    description: "$TRAD holders will have a voice in the ecosystem's future. The token will power a DAO, allowing the community to vote on platform upgrades, treasury allocation, and new feature proposals."
  },
  {
    icon: <Coins className="h-8 w-8 text-primary" />,
    title: "Staking & DeFi",
    description: "Lock up your $TRAD to earn staking rewards and help secure the network. Future integrations will unlock access to DeFi services like 'TradFinance' for working capital loans based on your on-chain reputation."
  }
];

export function About() {
  return (
    <section id="about" className="bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-body">
              The Vision
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              More Than a Coin. An Economic Engine.
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
              TradCoin is not an isolated asset; it is the lifeblood of the Tradinta ecosystem. It's built to solve real-world problems in African B2B commerce, creating a trust-based, efficient, and community-owned digital economy.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-2 lg:gap-12">
          {features.map((feature) => (
            <Card key={feature.title} className="bg-card/80 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                {feature.icon}
                <CardTitle className="font-headline">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground font-body">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
