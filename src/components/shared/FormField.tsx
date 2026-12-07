import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

const CONTROL_CLASS =
  'w-full bg-[var(--surface-container-lowest)] border border-[var(--line)] rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] transition-all';

interface FormFieldProps {
  label: string;
  className?: string;
}

type InputFieldProps = FormFieldProps & Omit<ComponentProps<'input'>, 'className'>;
type TextareaFieldProps = FormFieldProps & Omit<ComponentProps<'textarea'>, 'className'> & { multiline: true };

function isTextarea(props: InputFieldProps | TextareaFieldProps): props is TextareaFieldProps {
  return 'multiline' in props && props.multiline === true;
}

/** Labelled text input, or textarea when `multiline`, for public forms. */
export function FormField(props: InputFieldProps | TextareaFieldProps) {
  const label = props.label;
  const controlClass = cn(CONTROL_CLASS, props.className);

  return (
    <div className="space-y-2">
      <label className="font-mono text-[13px] text-[var(--on-surface-variant)] ml-1">{label}</label>
      {isTextarea(props) ? (
        <textarea rows={props.rows} placeholder={props.placeholder} className={controlClass} />
      ) : (
        <input type={props.type ?? 'text'} placeholder={props.placeholder} className={controlClass} />
      )}
    </div>
  );
}
