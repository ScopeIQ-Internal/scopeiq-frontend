'use client';

interface SimSliderProps {
  id: string;
  label: string;
  value: number;
  max: number;
  unit?: boolean;
  onChange: (v: number) => void;
}

/** Lime-filled range input with its label and current value. */
export function SimSlider({ id, label, value, max, unit, onChange }: SimSliderProps) {
  const pct = (value / max) * 100;
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="flex justify-between gap-2.5 text-sm text-muted-foreground">
        {label}
        <b className="whitespace-nowrap font-mono font-medium text-foreground">{value}{unit ? (value === 1 ? ' day' : ' days') : ''}</b>
      </label>
      <input
        id={id} type="range" min={0} max={max} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-7 w-full cursor-pointer appearance-none bg-transparent accent-lime [&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-[linear-gradient(90deg,var(--brand-lime)_var(--fp),var(--muted)_var(--fp))] [&::-webkit-slider-thumb]:-mt-2 [&::-webkit-slider-thumb]:size-[22px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[5px] [&::-webkit-slider-thumb]:border-lime [&::-webkit-slider-thumb]:bg-foreground [&::-webkit-slider-thumb]:transition-transform active:[&::-webkit-slider-thumb]:scale-125"
        style={{ '--fp': `${pct}%` } as React.CSSProperties}
      />
    </div>
  );
}
