import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Coins, Handshake, ShoppingBasket, Sparkles, Network } from "lucide-react";

const features = [
  {
    icon: <Network className="h-8 w-8 text-primary" />,
    title: "Scalable L2 Architecture",
    description: "TradCoin is a high-performance Layer 2 network built for speed and low-cost transactions. It inherits the security of its underlying L1 while providing a superior user experience for dApps."
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: "EVM-Compatible Core",
    description: "Leveraging the power of the Ethereum Virtual Machine (EVM), TradCoin offers a familiar and robust environment for developers to build and deploy smart contracts using Solidity."
  },
  {
    icon: <Handshake className="h-8 w-8 text-primary" />,
    title: "Community Governance",
    description: "$TRAD holders steer the future through a DAO. The token empowers the community to vote on protocol upgrades, treasury allocation, and new feature proposals."
  },
  {
    icon: <Coins className="h-8 w-8 text-primary" />,
    title: "Staking & DeFi Primitives",
    description: "Secure the network by staking your $TRAD and earn rewards. The ecosystem is seeded with core DeFi primitives like AMMs and lending protocols to bootstrap a vibrant on-chain economy."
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
              More Than a Coin. A Composable Ecosystem.
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
              TradCoin is not an isolated asset; it is the foundation of a new decentralized economy. It's built to empower developers and users with a fast, affordable, and community-owned platform for the next generation of Web3.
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
