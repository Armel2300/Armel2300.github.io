import type { LucideIcon } from 'lucide-react';
import type { SVGProps } from 'react';
import { cn } from '@/lib/cn';

export type IconSize = 'sm' | 'md' | 'lg';

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  icon: LucideIcon;
  size?: IconSize;
  label?: string;
}

const pixelSizes: Record<IconSize, number> = {
  sm: 16,
  md: 20,
  lg: 24,
};

export function Icon({
  icon: IconComponent,
  size = 'md',
  label,
  strokeWidth = 1.75,
  className,
  ...props
}: IconProps) {
  const accessibilityProps = label
    ? { role: 'img' as const, 'aria-label': label }
    : { 'aria-hidden': true as const };

  return (
    <IconComponent
      size={pixelSizes[size]}
      strokeWidth={strokeWidth}
      className={cn('shrink-0', className)}
      {...accessibilityProps}
      {...props}
    />
  );
}
