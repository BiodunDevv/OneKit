import type { ButtonSize, ButtonVariant } from './button.types';

export const variants: Record<ButtonVariant, { container: string; label: string }> = {
  primary: { container: 'bg-primary border-primary', label: 'text-on-primary' },
  secondary: {
    container: 'bg-surface border-border',
    label: 'text-foreground',
  },
  ghost: {
    container: 'bg-transparent border-transparent',
    label: 'text-muted',
  },
  accent: { container: 'bg-accent border-accent', label: 'text-on-accent' },
  success: { container: 'bg-success border-success', label: 'text-on-success' },
  destructive: { container: 'bg-destructive border-destructive', label: 'text-on-destructive' },
  tonal: { container: 'bg-primary/15 border-transparent', label: 'text-primary' },
  outline: {
    container: 'bg-transparent border-border',
    label: 'text-foreground',
  },
};

export const sizes: Record<
  ButtonSize,
  {
    container: string;
    radius: string;
    label: string;
    icon: number;
    gap: number;
    hitSlop: number;
  }
> = {
  sm: {
    container: 'min-h-8 px-3 py-1 gap-1.5',
    radius: 'rounded-full',
    label: 'text-xs',
    icon: 14,
    gap: 6,
    hitSlop: 8,
  },
  md: {
    container: 'min-h-10 px-5 py-2 gap-2',
    radius: 'rounded-full',
    label: 'text-sm',
    icon: 16,
    gap: 8,
    hitSlop: 4,
  },
  lg: {
    container: 'min-h-12 px-6 py-2 gap-2',
    radius: 'rounded-full',
    label: 'text-base',
    icon: 18,
    gap: 8,
    hitSlop: 0,
  },
  icon: {
    container: 'h-8 w-8',
    radius: 'rounded-lg',
    label: 'text-sm',
    icon: 16,
    gap: 0,
    hitSlop: 8,
  },
};
