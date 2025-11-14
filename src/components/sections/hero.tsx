import { Button } from '@/components/ui/button';
import { AnimatedGrid } from '@/components/ui/animated-grid';
import Link from 'next/link';

export function Hero() {
  return (
    <section id="home" className="relative h-[80vh] min-h-[600px] w-full flex items-center justify-center text-center p-0 overflow-hidden">
      <AnimatedGrid />
      <div className="container px-4 md:px-6 z-10">
        <div className="flex flex-col items-center space-y-4">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none text-shadow-lg text-foreground">
              TradCoin: The Composable L2 Blockchain
            </h1>
            <p className="mx-auto max-w-[700px] text-lg text-muted-foreground md:text-xl font-body">
              A scalable, community-governed Layer 2 platform designed to unlock growth, reward participation, and power the future of decentralized applications.
            </p>
          </div>
          <div className="space-x-4 mt-6">
            <Link href="/login">
                <Button size="lg" variant="default" className="bg-primary/90 hover:bg-primary">
                  Launch App
                </Button>
            </Link>
             <Link href="#architecture">
                <Button size="lg" variant="outline">
                  Learn More
                </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
