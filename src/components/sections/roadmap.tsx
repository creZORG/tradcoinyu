import { CheckCircle, Circle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const roadmapPhases = [
  {
    name: "Phase 1: Foundation & Community",
    status: "completed",
    description: "Launch the initial TradCoin website, define core architecture, and begin building our community.",
    milestones: ["Whitepaper Release", "Community Discord Launch", "Initial Website Deployment"],
  },
  {
    name: "Phase 2: Testnet & Engagement",
    status: "in-progress",
    description: "Roll out the incentivized testnet, allowing users to complete tasks and earn TradPoints.",
    milestones: ["Incentivized Testnet Launch", "TradPoints System Live", "First Governance Poll"],
  },
  {
    name: "Phase 3: Mainnet Launch",
    status: "planned",
    description: "The official launch of the TradCoin mainnet, including the $TRAD token generation event.",
    milestones: ["Token Generation Event (TGE)", "Mainnet Deployment", "TradPoint to $TRAD Conversion"],
  },
  {
    name: "Phase 4: Ecosystem Growth",
    status: "planned",
    description: "Expand the ecosystem with developer grants, DeFi integrations, and strategic partnerships.",
    milestones: ["Developer Grant Program", "First DeFi Protocol Integration", "Cross-Chain Bridge Deployment"],
  },
];

const statusConfig = {
  completed: {
    icon: <CheckCircle className="h-5 w-5 text-primary" />,
    borderColor: "border-primary/50",
  },
  "in-progress": {
    icon: <Clock className="h-5 w-5 text-yellow-400 animate-pulse" />,
    borderColor: "border-yellow-400/50",
  },
  planned: {
    icon: <Circle className="h-5 w-5 text-muted-foreground" />,
    borderColor: "border-border",
  },
};

export function Roadmap() {
  return (
    <section id="roadmap" className="bg-muted/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-body">
              Our Roadmap
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">The Path to Decentralization</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
              We believe in transparent development. Our roadmap outlines the key phases of our journey to build a leading Layer 2 ecosystem.
            </p>
          </div>
        </div>
        <div className="relative mx-auto max-w-3xl py-12">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" aria-hidden="true" />
          
          <div className="space-y-12">
            {roadmapPhases.map((phase) => {
              const config = statusConfig[phase.status as keyof typeof statusConfig];
              return (
                <div key={phase.name} className="relative pl-12">
                  <div className={cn("absolute left-0 top-1.5 flex h-10 w-10 items-center justify-center rounded-full border-2 bg-background", config.borderColor)}>
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-muted">
                      {config.icon}
                    </div>
                  </div>
                  <div className="p-6 rounded-lg border bg-card shadow-md">
                    <h3 className="text-xl font-bold mb-2 flex items-center gap-3 font-headline">
                      {phase.name}
                    </h3>
                    <p className="text-muted-foreground mb-4 font-body">{phase.description}</p>
                    <div className="space-y-2 text-left font-body">
                      {phase.milestones.map(milestone => (
                        <p key={milestone} className="text-sm flex items-center gap-2 text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-primary/50 flex-shrink-0" />
                          <span>{milestone}</span>
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
