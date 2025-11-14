import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-background');

  return (
    <section id="home" className="relative h-[80vh] min-h-[600px] w-full flex items-center justify-center text-center text-white p-0">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover -z-10"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/60 -z-10" />
      <div className="container px-4 md:px-6 z-10">
        <div className="flex flex-col items-center space-y-4">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none text-shadow-lg">
              TradCoin: Powering Africa&apos;s B2B Future
            </h1>
            <p className="mx-auto max-w-[700px] text-lg text-gray-200 md:text-xl font-body">
              The utility token for the Tradinta ecosystem, designed to unlock growth, reward participation, and streamline trade for manufacturers and buyers across the continent.
            </p>
          </div>
          <div className="space-x-4">
            <Button size="lg" variant="secondary" disabled>
              Mainnet Coming Soon
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
