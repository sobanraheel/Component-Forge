import React from 'react';
import { cn } from '../lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  footer?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export const Card = ({ title, description, footer, children, className, ...props }: CardProps) => {
  return (
    <div
      className={cn(
        'rounded-xl border border-zinc-200 bg-white shadow-sm overflow-hidden',
        className
      )}
      {...props}
    >
      {(title || description) && (
        <div className="p-6 pb-4">
          {title && <h3 className="text-lg font-semibold text-zinc-900 leading-none tracking-tight">{title}</h3>}
          {description && <p className="text-sm text-zinc-500 mt-1.5">{description}</p>}
        </div>
      )}
      <div className="p-6 pt-0">{children}</div>
      {footer && (
        <div className="p-6 pt-0 flex items-center border-t border-zinc-100 bg-zinc-50/50 mt-auto">
          {footer}
        </div>
      )}
    </div>
  );
};
