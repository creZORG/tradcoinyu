import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export function Architecture() {
  return (
    <section id="architecture" className="bg-background">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Architecture
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground">
              Built for Scalability, Security, and Composability
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              TradCoin leverages a modular architecture combining a high-throughput execution environment with a decentralized sequencer network, all secured by Ethereum. This design enables ultra-low fees, instant transaction finality, and seamless interoperability.
            </p>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button size="lg" asChild>
                <a href="#" target="_blank" rel="noopener noreferrer">
                  Read the Whitepaper <ArrowRight className="ml-2" />
                </a>
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-center">
             <Image
                src="https://picsum.photos/seed/arch/600/600"
                alt="TradCoin Architecture Diagram"
                width={600}
                height={600}
                className="rounded-xl shadow-2xl"
                data-ai-hint="abstract architecture"
              />
          </div>
        </div>
      </div>
    </section>
  );
}
