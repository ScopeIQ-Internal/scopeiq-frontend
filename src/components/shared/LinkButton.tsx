import type { ReactNode } from 'react';
import Link from 'next/link';

import { cn } from '@/lib/utils';

type LinkButtonVariant = 'lime' | 'ghost' | 'dark' | 'line';

interface LinkButtonProps {
  href: string;
  children: ReactNode;
  variant?: LinkButtonVariant;
  /** Plain <a> for links that leave this site (e.g. the app sign-in). */
  external?: boolean;
  className?: string;
  onClick?: () => void;
}

const VARIANTS: Record<LinkButtonVariant, string> = {
  lime: 'bg-lime text-on-lime hover:-translate-y-px hover:shadow-[0_10px_30px_-8px_color-mix(in_oklab,var(--brand-lime)_70%,transparent)]',
  ghost: 'border-border bg-card text-foreground hover:border-primary',
  dark: 'bg-on-lime text-lime hover:opacity-90',
  line: 'border-on-lime/25 text-on-lime hover:bg-on-lime/5',
};

/** Classes for the CTA look, for elements that are not links (e.g. a button that opens a dialog). */
export function linkButtonClass(variant: LinkButtonVariant = 'lime', className?: string): string {
  return cn(
    'group inline-flex h-11 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border border-transparent px-5 font-mono text-sm font-semibold transition-all duration-300 active:scale-[.97] [&_svg]:size-4',
    VARIANTS[variant],
    className,
  );
}

/** Call-to-action link styled as a button (44px tall, mono label). */
export function LinkButton({ href, children, variant = 'lime', external, className, onClick }: LinkButtonProps) {
  const cls = linkButtonClass(variant, className);
  if (external) {
    return <a href={href} className={cls} onClick={onClick}>{children}</a>;
  }
  return <Link href={href} className={cls} onClick={onClick}>{children}</Link>;
}
