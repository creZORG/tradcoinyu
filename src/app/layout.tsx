import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from "@/components/ui/toaster"

export const metadata: Metadata = {
  title: 'TradCoin: The Composable L2 Blockchain',
  description: 'A scalable, community-governed Layer 2 platform designed to unlock growth, reward participation, and power the future of decentralized applications.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark !scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300..700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-background text-foreground font-body antialiased flex flex-col min-h-screen">
        <Header />
        <main className="relative flex-grow">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
