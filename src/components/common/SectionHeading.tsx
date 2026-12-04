import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export type SectionHeadingAlign = 'left' | 'center';
export type SectionHeadingTag = 'h1' | 'h2' | 'h3';

export interface SectionHeadingProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: SectionHeadingAlign;
  as?: SectionHeadingTag;
  headingId?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as = 'h2',
  headingId,
  className,
  ...props
}: SectionHeadingProps) {
  const Heading = as;

  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        align === 'center' ? 'items-center text-center' : 'items-start',
        className,
      )}
      {...props}
    >
      {eyebrow ? (
        <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">{eyebrow}</p>
      ) : null}
      <Heading
        id={headingId}
        className="font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl"
      >
        {title}
      </Heading>
      {description ? (
        <p className="max-w-2xl text-base leading-relaxed text-text-muted">{description}</p>
      ) : null}
    </div>
  );
}
