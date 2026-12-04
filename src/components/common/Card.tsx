import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padded?: boolean;
  elevated?: boolean;
}

export function Card({
  padded = true,
  elevated = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-md border border-border bg-surface',
        elevated ? 'shadow-elevated' : 'shadow-soft',
        padded && 'p-6',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
