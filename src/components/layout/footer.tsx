import { Rocket, Twitter, MessageCircle, Send } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border/40 bg-background/95">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Rocket className="hidden h-6 w-6 md:block text-primary" />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built for the new era of decentralization. &copy; {year} TradCoin. All rights reserved.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Link href="#" target="_blank" rel="noopener noreferrer">
            <Twitter className="h-5 w-5 text-muted-foreground transition-colors hover:text-foreground" />
            <span className="sr-only">Twitter</span>
          </Link>
          <Link href="#" target="_blank" rel="noopener noreferrer">
            <MessageCircle className="h-5 w-5 text-muted-foreground transition-colors hover:text-foreground" />
            <span className="sr-only">Discord</span>
          </Link>
          <Link href="#" target="_blank" rel="noopener noreferrer">
            <Send className="h-5 w-5 text-muted-foreground transition-colors hover:text-foreground" />
            <span className="sr-only">Telegram</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
