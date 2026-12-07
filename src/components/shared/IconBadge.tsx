import { MaterialIcon } from '@/components/shared/MaterialIcon';

interface IconBadgeProps {
  /** Material Symbols icon name. */
  name: string;
}

/** Primary-tinted rounded square that holds a feature/case-study icon. */
export function IconBadge({ name }: IconBadgeProps) {
  return (
    <div className="w-12 h-12 rounded-xl bg-[var(--primary)]/10 flex items-center justify-center mb-6 text-[var(--primary)] group-hover:iq-glow transition-all">
      <MaterialIcon name={name} />
    </div>
  );
}
