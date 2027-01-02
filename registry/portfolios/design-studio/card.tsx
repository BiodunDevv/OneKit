import { ArrowUpRight } from 'lucide-react';
import type { ElementType } from 'react';
import { itemOf } from '../shared/paths';
import type { DesignStudioProject } from './types';

export interface CardProps {
  item: DesignStudioProject;
  base: string;
  link: ElementType;
  level?: 'h2' | 'h3';
}

export function Card({ item, base, link: Link, level: Title = 'h3' }: CardProps) {
  return (
    <div
      data-part="panel"
      className="group relative rounded-3xl border border-border bg-card p-2.5 text-card-foreground"
    >
      <div data-part="picture" className="aspect-[6/5] overflow-hidden rounded-2xl bg-muted">
        <div className="size-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035] motion-reduce:transition-none">
          {item.picture}
        </div>
      </div>
      <div className="flex items-start justify-between gap-4 px-3.5 pt-5 pb-4">
        <div>
          <Title className="font-semibold text-2xl tracking-tight">
            <Link
              href={itemOf(base, 'work', item.slug)}
              className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-ring focus-visible:after:outline-offset-2"
            >
              {item.name}
            </Link>
          </Title>
          <p className="mt-1.5 max-w-sm text-pretty text-muted-foreground">{item.line}</p>
          <p className="mt-4 text-muted-foreground text-sm">
            {item.role}, {item.year}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="grid size-11 shrink-0 place-items-center rounded-full bg-muted text-foreground transition-[translate] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
        >
          <ArrowUpRight className="size-5" />
        </span>
      </div>
    </div>
  );
}
