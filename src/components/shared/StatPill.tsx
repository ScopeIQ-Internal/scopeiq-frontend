import type { ReactNode } from 'react';

interface StatPillProps {
  children: ReactNode;
}

/** Small highlighted metric label, e.g. "92% Precision". */
export function StatPill({ children }: StatPillProps) {
  return (
    <div className="inline-block px-3 py-1 rounded-lg bg-[var(--primary)]/10 font-mono text-[13px] text-[var(--primary)] mb-6">
      {children}
    </div>
  );
}
