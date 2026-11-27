import React from 'react';

type BadgeVariant = 'purple' | 'green' | 'red' | 'yellow' | 'blue' | 'slate' | 'orange';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  size?: 'sm' | 'md';
  dot?: boolean;
}

const variants: Record<BadgeVariant, string> = {
  purple: 'bg-brand-100 text-brand-800',
  green:  'bg-emerald-100/90 text-emerald-800',
  red:    'bg-red-100 text-red-700',
  yellow: 'bg-amber-100 text-amber-800',
  blue:   'bg-indigo-100 text-indigo-800',
  slate:  'bg-slate-100 text-slate-700',
  orange: 'bg-amber-100/80 text-amber-900',
};

const dotColors: Record<BadgeVariant, string> = {
  purple: 'bg-brand-600',
  green:  'bg-emerald-600',
  red:    'bg-red-600',
  yellow: 'bg-amber-500',
  blue:   'bg-indigo-600',
  slate:  'bg-slate-500',
  orange: 'bg-amber-700',
};

export function Badge({ variant = 'slate', size = 'sm', dot = false, children }: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 font-medium rounded-full',
        size === 'sm' ? 'text-xs px-2.5 py-0.5' : 'text-sm px-3 py-1',
        variants[variant],
      ].join(' ')}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColors[variant]}`} />}
      {children}
    </span>
  );
}

// Booking status badge
export const STATUS_VARIANT: Record<string, BadgeVariant> = {
  pending:   'yellow',
  confirmed: 'blue',
  active:    'purple',
  completed: 'green',
  cancelled: 'red',
  disputed:  'orange',
  resolved:  'slate',
};

export const STATUS_LABEL: Record<string, string> = {
  pending:   'Kutilmoqda',
  confirmed: 'Tasdiqlangan',
  active:    'Faol',
  completed: 'Yakunlangan',
  cancelled: 'Bekor qilingan',
  disputed:  'Munozarali',
  resolved:  'Hal qilingan',
};
