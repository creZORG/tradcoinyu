import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Layers, Puzzle, Users, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: <Layers className="h-8 w-8 text-primary" />,
    title: "Optimistic Rollup L2",
    description: "TradCoin is engineered as a high-throughput Layer 2, leveraging Optimistic Rollups. This allows us to achieve massive scalability and near-instant, low-cost transactions while inheriting the security and decentralization of the underlying Layer 1."
  },
  {
    icon: <Puzzle className="h-8 w-8 text-primary" />,
    title: "EVM-Native & Composable",
    description: "Full EVM compatibility ensures a seamless developer experience. Deploy existing Solidity contracts instantly and tap into a rich ecosystem of battle-tested tools, infrastructure, and DeFi primitives like AMMs and lending protocols."
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: "Delegated Proof-of-Stake (DPoS)",
    description: "$TRAD holders drive the ecosystem forward through on-chain governance and by delegating their stake to validators. This DPoS model ensures robust security, high performance, and decentralized community control."
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: "Modular & Future-Proof",
    description: "Built with a modular framework, TradCoin can adapt and evolve. We can integrate emerging technologies like advanced Data Availability layers and novel DeFi protocols, ensuring the platform remains at the cutting edge of blockchain innovation."
  }
];

export function Architecture() {
  return (
    <section id="architecture" className="bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-body">
              The Architecture
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Engineered for Performance & Decentralization.
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
              TradCoin's architecture is meticulously designed to provide a robust, scalable, and developer-friendly platform. We combine the best of Layer 2 scaling with a proven, EVM-compatible core to create a powerful ecosystem for the future of Web3.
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
