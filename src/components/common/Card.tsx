import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: 'div' | 'article' | 'section';
  padded?: boolean;
  elevated?: boolean;
}

export function Card({
  as: Component = 'div',
  padded = true,
  elevated = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <Component
      className={cn(
        'rounded-md border border-border bg-surface',
        elevated ? 'shadow-elevated' : 'shadow-soft',
        padded && 'p-6',
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
