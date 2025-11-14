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

const statusIcons = {
  completed: <CheckCircle className="h-5 w-5 text-primary" />,
  "in-progress": <Clock className="h-5 w-5 text-yellow-400 animate-pulse" />,
  planned: <Circle className="h-5 w-5 text-muted-foreground" />,
};

const statusColors = {
  completed: "border-primary/50 bg-primary/10",
  "in-progress": "border-yellow-400/50 bg-yellow-400/10",
  planned: "border-border bg-card",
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
        <div className="relative mx-auto max-w-5xl py-12">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" aria-hidden="true" />

          {roadmapPhases.map((phase, index) => (
            <div key={phase.name} className="relative mb-12">
              <div className={cn("relative flex items-start", index % 2 === 1 && "flex-row-reverse")}>
                <div className="flex-shrink-0 w-1/2 px-8 text-right">
                  {index % 2 === 0 && (
                    <div className="p-6 rounded-lg border bg-card shadow-md">
                      <h3 className="text-xl font-bold mb-2 flex items-center gap-3">
                        {statusIcons[phase.status as keyof typeof statusIcons]}
                        {phase.name}
                      </h3>
                      <p className="text-muted-foreground mb-4">{phase.description}</p>
                      <div className="space-y-2 text-left">
                        {phase.milestones.map(milestone => (
                           <p key={milestone} className="text-sm flex items-center gap-2">
                             <CheckCircle className="w-4 h-4 text-primary/50 flex-shrink-0" />
                             <span>{milestone}</span>
                           </p>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex-shrink-0 w-1/2 px-8 text-left">
                  {index % 2 === 1 && (
                     <div className="p-6 rounded-lg border bg-card shadow-md">
                        <h3 className="text-xl font-bold mb-2 flex items-center gap-3">
                            {statusIcons[phase.status as keyof typeof statusIcons]}
                            {phase.name}
                        </h3>
                        <p className="text-muted-foreground mb-4">{phase.description}</p>
                        <div className="space-y-2 text-left">
                            {phase.milestones.map(milestone => (
                               <p key={milestone} className="text-sm flex items-center gap-2">
                                 <CheckCircle className="w-4 h-4 text-primary/50 flex-shrink-0" />
                                 <span>{milestone}</span>
                               </p>
                            ))}
                        </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="absolute left-1/2 top-8 w-4 h-4 bg-primary rounded-full border-4 border-background -translate-x-1/2 -translate-y-1/2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}