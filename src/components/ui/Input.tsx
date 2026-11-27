import React, { useId } from 'react';

const FIELD_BASE =
  'w-full rounded-xl border text-[15px] text-slate-900 placeholder:text-slate-400 bg-white ' +
  'transition-[border-color,box-shadow] duration-150 ' +
  'focus:outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-600/15 ' +
  'disabled:bg-slate-100 disabled:text-slate-500 disabled:cursor-not-allowed';

const stateClass = (error?: string) =>
  error ? 'border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-red-500/15' : 'border-slate-300 hover:border-slate-400';

function FieldShell({
  id, label, error, hint, children, required,
}: {
  id: string; label?: string; error?: string; hint?: string; children: React.ReactNode; required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-semibold text-slate-800">
          {label}
          {required && <span className="text-red-600 ml-0.5" aria-hidden>*</span>}
        </label>
      )}
      {children}
      {error && <p id={`${id}-err`} role="alert" className="text-xs font-medium text-red-600">{error}</p>}
      {hint && !error && <p id={`${id}-hint`} className="text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export function Input({ label, error, hint, icon, iconRight, className = '', id, required, ...props }: InputProps) {
  const auto = useId();
  const inputId = id || auto;
  return (
    <FieldShell id={inputId} label={label} error={error} hint={hint} required={required}>
      <div className="relative">
        {icon && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">{icon}</span>
        )}
        <input
          id={inputId}
          required={required}
          aria-invalid={!!error || undefined}
          aria-describedby={error ? `${inputId}-err` : hint ? `${inputId}-hint` : undefined}
          className={[FIELD_BASE, 'px-4 py-3', stateClass(error), icon ? 'pl-11' : '', iconRight ? 'pr-11' : '', className].join(' ')}
          {...props}
        />
        {iconRight && (
          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400">{iconRight}</span>
        )}
      </div>
    </FieldShell>
  );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export function Textarea({ label, error, hint, className = '', id, required, ...props }: TextareaProps) {
  const auto = useId();
  const inputId = id || auto;
  return (
    <FieldShell id={inputId} label={label} error={error} hint={hint} required={required}>
      <textarea
        id={inputId}
        required={required}
        aria-invalid={!!error || undefined}
        aria-describedby={error ? `${inputId}-err` : hint ? `${inputId}-hint` : undefined}
        className={[FIELD_BASE, 'px-4 py-3 resize-none', stateClass(error), className].join(' ')}
        {...props}
      />
    </FieldShell>
  );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export function Select({ label, error, options, className = '', id, required, ...props }: SelectProps) {
  const auto = useId();
  const inputId = id || auto;
  return (
    <FieldShell id={inputId} label={label} error={error} required={required}>
      <select
        id={inputId}
        required={required}
        aria-invalid={!!error || undefined}
        className={[FIELD_BASE, 'px-4 py-3 cursor-pointer', stateClass(error), className].join(' ')}
        {...props}
      >
        {options.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </FieldShell>
  );
}
