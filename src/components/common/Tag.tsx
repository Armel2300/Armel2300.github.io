import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export type TagProps = HTMLAttributes<HTMLSpanElement>;

export function Tag({ className, children, ...props }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-sm border border-border bg-surface px-2 py-1 font-mono text-xs text-text-muted',
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
