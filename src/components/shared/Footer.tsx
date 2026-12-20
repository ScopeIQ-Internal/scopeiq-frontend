import Image from 'next/image';
import Link from 'next/link';

import { LINKEDIN_URL, NAV_LINKS } from '@/lib/navigation';

export default function Footer() {
  return (
    <footer className="mt-[clamp(72px,10vw,136px)] border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr] lg:px-8">
        <div className="grid content-start gap-3">
          <Link href="/" className="flex items-center gap-2.5 font-mono text-lg font-bold tracking-[-0.03em]">
            <Image src="/logo.png" alt="" width={32} height={32} />ScopeIQ
          </Link>
          <p className="max-w-sm text-sm text-muted-foreground">
            The shared workspace where project managers and clients agree the scope, price every change and see delivery risk early.
          </p>
        </div>
        <nav className="flex flex-wrap content-start gap-x-6 gap-y-2 font-mono text-sm text-muted-foreground md:justify-end" aria-label="Footer">
          {NAV_LINKS.map((l) => <Link key={l.href} href={l.href} className="transition-colors hover:text-foreground">{l.name}</Link>)}
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground">LinkedIn</a>
        </nav>
      </div>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 border-t border-border px-4 py-5 text-xs text-muted-foreground sm:px-6 lg:px-8">
        <span>© {new Date().getFullYear()} ScopeIQ. All rights reserved.</span>
        <Link href="/privacy" className="transition-colors hover:text-foreground">Privacy Policy</Link>
      </div>
    </footer>
  );
}
