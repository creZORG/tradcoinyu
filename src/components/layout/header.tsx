'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Rocket, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';


const homeNavLinks = [
  { href: '/architecture', label: 'Architecture' },
  { href: '/tradpoints', label: 'TradPoints' },
  { href: '/education', label: 'Education' },
  { href: '/roadmap', label: 'Roadmap' },
];

const appNavLinks = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/tasks', label: 'Tasks' },
  { href: '/swap', label: 'Swap' },
  { href: '/stake', label: 'Stake' },
  { href: '/leaderboard', label: 'Leaderboard' },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const [isAppView, setIsAppView] = useState(false);

  // This is a placeholder for actual authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const appPaths = ['/dashboard', '/tasks', '/leaderboard', '/login', '/swap', '/stake', '/faucet', '/liquidity', '/governance'];
    const currentIsAppView = appPaths.some(p => pathname.startsWith(p));
    setIsAppView(currentIsAppView);

    // This simulates login state.
    if (currentIsAppView && pathname !== '/login') {
      setIsAuthenticated(true);
    }
    if (pathname === '/login') {
      setIsAuthenticated(false);
    }
    const homePaths = ['/', '/architecture', '/tradpoints', '/education', '/roadmap'];
    if (homePaths.some(p => pathname === p)) {
       setIsAuthenticated(false);
    }

  }, [pathname]);

  const handleLinkClick = (href: string) => {
    if (homeNavLinks.some(link => link.href === href) && isAppView) {
      // If we are in the app view and click a home link, we should go to the homepage
      window.location.href = href;
    }
    setIsOpen(false);
  };

  const navLinks = isAppView ? appNavLinks : homeNavLinks;

  const UserMenu = () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-8 w-8">
            <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="User Avatar" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">Test User</p>
            <p className="text-xs leading-none text-muted-foreground">
              user@example.com
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/dashboard"><User className="mr-2 h-4 w-4" /><span>Dashboard</span></Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/"><LogOut className="mr-2 h-4 w-4" /><span>Sign out</span></Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Rocket className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-lg sm:inline-block">TradCoin</span>
        </Link>
        <nav className="hidden flex-1 items-center space-x-6 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => handleLinkClick(link.href)}
              className={cn(
                "transition-colors hover:text-foreground/80",
                pathname === link.href ? "text-foreground" : "text-foreground/60"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          {isAppView && isAuthenticated ? (
            <UserMenu />
          ) : (
            !isAppView && (
              <Link href="/login">
                <Button variant="outline">Launch App</Button>
              </Link>
            )
          )}
          <button
            className="p-2 md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {isOpen && (
        <div
          className={cn(
            'fixed inset-0 top-14 z-40 grid h-[calc(100vh-3.5rem)] grid-flow-row auto-rows-max overflow-y-auto p-6 pb-32 shadow-md animate-in slide-in-from-bottom-80 md:hidden'
          )}
        >
          <div className="relative z-20 grid gap-6 rounded-md bg-popover p-4 text-popover-foreground shadow-md">
            <nav className="grid grid-flow-row auto-rows-max text-sm">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className="flex w-full items-center rounded-md p-2 text-sm font-medium hover:underline"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
