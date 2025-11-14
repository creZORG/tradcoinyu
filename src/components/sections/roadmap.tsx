'use client';
import { Check, Loader, Milestone } from 'lucide-react';
import { cn } from '@/lib/utils';

const roadmapPhases = [
  {
    title: 'Phase 1: Foundation & Incentivized Testnet',
    status: 'completed',
    description: 'Launch the public testnet, core infrastructure, and the TradPoints program to bootstrap the community.',
    items: ['Testnet Faucet Launch', 'Staking & Delegation', 'TradPoints System', 'Initial Governance Module'],
  },
  {
    title: 'Phase 2: DeFi Expansion & Composability',
    status: 'progress',
    description: 'Introduce native DeFi primitives and enhance tooling for seamless dApp development and interoperability.',
    items: ['Native AMM/DEX (TradSwap)', 'Lending & Borrowing Protocol', 'Expanded Validator Set', 'Developer SDK v1'],
  },
  {
    title: 'Phase 3: Mainnet Launch & Token Generation Event',
    status: 'planned',
    description: 'Transition to a fully decentralized mainnet, secured by Ethereum, and distribute the TRAD token to the community.',
    items: ['Token Generation Event (TGE)', 'Airdrop for Testnet Participants', 'Mainnet Staking', 'Bridge to Ethereum'],
  },
  {
    title: 'Phase 4: Ecosystem Growth & Decentralized Governance',
    status: 'planned',
    description: 'Empower the community with full on-chain governance and launch grants programs to fuel ecosystem development.',
    items: ['On-chain Treasury & Governance', 'Ecosystem Grants Program', 'Advanced Interoperability (IBC)', 'TradCoin v2 Whitepaper'],
  },
];

const StatusIcon = ({ status }: { status: string }) => {
  switch (status) {
    case 'completed':
      return <Check className="h-5 w-5 text-green-500" />;
    case 'progress':
      return <Loader className="h-5 w-5 animate-spin text-blue-500" />;
    case 'planned':
      return <Milestone className="h-5 w-5 text-muted-foreground" />;
    default:
      return null;
  }
};

export function Roadmap() {
  return (
    <section id="roadmap" className="bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
           <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Roadmap
            </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Our Path to Decentralization</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We are on a mission to build the most scalable and composable L2. Follow our journey as we roll out new features and progressively decentralize the network.
          </p>
        </div>

        <div className="relative mt-12 max-w-5xl mx-auto">
            {/* The vertical line */}
            <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-border" aria-hidden="true"></div>

            <div className="space-y-16">
              {roadmapPhases.map((phase, index) => (
                <div key={phase.title} className="relative flex justify-center">
                   <div className={cn(
                       "flex w-full items-start gap-8",
                       index % 2 === 0 ? "flex-row-reverse" : "flex-row"
                   )}>
                       <div className="w-1/2 space-y-4">
                           <div className={cn("text-left", index % 2 === 0 && "text-right")}>
                                <p className="text-sm font-semibold text-primary uppercase tracking-wider">{phase.status}</p>
                                <h3 className="text-2xl font-bold">{phase.title}</h3>
                                <p className="text-muted-foreground">{phase.description}</p>
                                <ul className="mt-4 space-y-2 text-muted-foreground">
                                    {phase.items.map(item => (
                                        <li key={item} className="flex items-center gap-2">
                                            <Check className="w-4 h-4 text-primary" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                           </div>
                       </div>
                       
                        {/* The circle on the timeline */}
                        <div className="absolute left-1/2 top-1 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-background border-2 border-primary">
                            <StatusIcon status={phase.status} />
                        </div>
                   </div>
                </div>
              ))}
            </div>
        </div>
      </div>
    </section>
  );
}
