'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';

import { LinkButton } from '@/components/shared/LinkButton';
import { APP_SIGNIN_URL } from '@/lib/constants';
import { NAV_LINKS } from '@/lib/navigation';
import { cn } from '@/lib/utils';

import { useTheme } from './ThemeProvider';

const ICON_BTN = 'grid size-10 cursor-pointer place-items-center rounded-[10px] border border-border bg-card text-foreground transition-colors hover:border-primary';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = (): void => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const ThemeIcon = theme === 'dark' ? Sun : Moon;

  return (
    <header className={cn('sticky top-0 z-50 w-full border-b backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300', scrolled || open ? 'border-border bg-background/75' : 'border-transparent bg-background/40')}>
      <div className="mx-auto flex h-[68px] max-w-7xl items-center gap-7 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 font-mono text-lg font-bold tracking-[-0.03em]" onClick={() => setOpen(false)}>
          <Image src="/logo.png" alt="" width={32} height={32} priority />ScopeIQ
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link key={link.href} href={link.href} className={cn('relative whitespace-nowrap rounded-lg px-3 py-2 font-mono text-sm transition-colors hover:bg-card hover:text-foreground', active ? 'text-foreground' : 'text-muted-foreground')}>
                {link.name}
                {active && <motion.span layoutId="nav-active" className="absolute inset-x-3 -bottom-px h-0.5 bg-[var(--primary)]" />}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button onClick={toggleTheme} className={ICON_BTN} aria-label="Toggle theme"><ThemeIcon className="size-[18px]" /></button>
          <LinkButton href={APP_SIGNIN_URL} external variant="ghost" className="hidden lg:inline-flex">Sign in</LinkButton>
          <LinkButton href={APP_SIGNIN_URL} external className="hidden lg:inline-flex">Get started</LinkButton>
          <button onClick={() => setOpen(!open)} className={cn(ICON_BTN, 'lg:hidden')} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? <X className="size-[18px]" /> : <Menu className="size-[18px]" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid gap-1 border-t border-border bg-background px-4 pb-5 pt-2 lg:hidden"
            aria-label="Mobile"
          >
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className={cn('border-b border-border px-1 py-3.5 font-mono text-base', pathname === link.href ? 'text-[var(--primary)]' : 'text-foreground')}>
                {link.name}
              </Link>
            ))}
            <LinkButton href={APP_SIGNIN_URL} external variant="ghost" className="mt-3" onClick={() => setOpen(false)}>Sign in</LinkButton>
            <LinkButton href={APP_SIGNIN_URL} external onClick={() => setOpen(false)}>Get started</LinkButton>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
