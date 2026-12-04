import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export type ContainerSize = 'default' | 'narrow' | 'wide';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
}

const sizes: Record<ContainerSize, string> = {
  default: 'max-w-6xl',
  narrow: 'max-w-3xl',
  wide: 'max-w-7xl',
};

export function Container({ size = 'default', className, children, ...props }: ContainerProps) {
  return (
    <div className={cn('mx-auto w-full px-gutter', sizes[size], className)} {...props}>
      {children}
    </div>
  );
}
