import { ArrowUpRight } from 'lucide-react';
import type { AnchorHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export interface ExternalLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  showIcon?: boolean;
}

export function ExternalLink({
  showIcon = true,
  className,
  children,
  ...props
}: ExternalLinkProps) {
  return (
    <a
      {...props}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex items-center gap-1 text-accent underline-offset-4 transition-brand hover:underline',
        className,
      )}
    >
      {children}
      {showIcon ? <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" /> : null}
    </a>
  );
}
