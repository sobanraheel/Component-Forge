import React from 'react';
import { cn } from '../lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'success' | 'warning' | 'error';
  children?: React.ReactNode;
  className?: string;
}

export const Badge = ({ variant = 'default', className, children, ...props }: BadgeProps) => {
  const variants = {
    default: 'bg-zinc-900 text-zinc-50',
    secondary: 'bg-zinc-100 text-zinc-900',
    outline: 'border border-zinc-200 text-zinc-900',
    success: 'bg-emerald-100 text-emerald-700',
    warning: 'bg-amber-100 text-amber-700',
    error: 'bg-red-100 text-red-700',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:ring-offset-2',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
