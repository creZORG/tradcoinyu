import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function Hero() {
  return (
    <section id="home" className="relative h-[80vh] min-h-[600px] w-full flex items-center justify-center text-center p-0">
      <div className="absolute inset-0 bg-primary/20 -z-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background -z-10" />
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
          <div className="space-x-4">
            <Link href="/dashboard">
                <Button size="lg" variant="default">
                  Launch App
                </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
