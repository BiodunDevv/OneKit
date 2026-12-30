import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface FlipLink {
  letter: string;
  label: string;
  href: string;
  icon: ReactNode;
}

export interface FlipLinksProps extends Omit<ComponentProps<'ul'>, 'children'> {
  links: readonly FlipLink[];
}

const face =
  'absolute inset-0 grid place-items-center rounded-xl border backface-hidden [&_svg]:size-[45%]';

export function FlipLinks({ links, className, ...props }: FlipLinksProps) {
  return (
    <ul
      data-slot="flip-links"
      className={cn('group flex w-full max-w-md justify-center gap-1.5 sm:gap-2', className)}
      {...props}
    >
      {links.map((link, index) => (
        <li key={link.label} className="group/link relative min-w-0 flex-1 perspective-midrange">
          <a
            href={link.href}
            className="block aspect-square rounded-xl font-bold text-lg focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
          >
            <span className="sr-only">{link.label}</span>
            <span
              aria-hidden="true"
              style={{ transitionDelay: `${index * 45}ms` }}
              className="relative block size-full transition-transform duration-600 ease-[cubic-bezier(0.34,1.4,0.64,1)] transform-3d group-focus-within:rotate-y-180 group-hover:rotate-y-180 group-data-play:rotate-y-180 motion-reduce:transition-none [@media(hover:none)]:rotate-y-180"
            >
              <span className={cn(face, 'bg-card text-foreground')}>{link.letter}</span>
              <span className={cn(face, 'rotate-y-180 bg-primary text-primary-foreground')}>
                {link.icon}
              </span>
            </span>
          </a>
          <span
            aria-hidden="true"
            className="-translate-x-1/2 pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 translate-y-1 whitespace-nowrap rounded-lg bg-foreground px-2.5 py-1 font-medium text-background text-xs opacity-0 transition-[opacity,translate] group-hover/link:translate-y-0 group-hover/link:opacity-100 group-has-focus-visible/link:translate-y-0 group-has-focus-visible/link:opacity-100 motion-reduce:transition-none"
          >
            {link.label}
          </span>
        </li>
      ))}
    </ul>
  );
}
