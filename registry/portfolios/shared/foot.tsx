import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { OutsideLink } from './elsewhere';
import { focus } from './paths';
import type { BasicWords } from './words';

export interface FootProps {
  name: string;
  note?: string;
  links: OutsideLink[];
  words: BasicWords;
  className?: string;
}

const item = `${focus} flex min-h-11 items-center gap-1 text-muted-foreground transition-colors hover:text-foreground`;

export function Foot({ name, note, links, words, className }: FootProps) {
  return (
    <footer className="border-border border-t">
      <div
        className={cn(
          className,
          'flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-8 text-sm',
        )}
      >
        <div>
          <p className="font-semibold">{name}</p>
          {note ? <p className="mt-1 text-muted-foreground">{note}</p> : null}
        </div>
        <ul className="flex flex-wrap items-center gap-x-6">
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noreferrer" className={item}>
                {link.label}
                <ArrowUpRight aria-hidden="true" className="size-4" />
                <span className="sr-only">({words.newTab})</span>
              </a>
            </li>
          ))}
          <li>
            <a href="#top" className={item}>
              {words.top}
              <ArrowUp aria-hidden="true" className="size-4" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
