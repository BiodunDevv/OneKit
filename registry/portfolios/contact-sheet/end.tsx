import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { page } from './header';
import type { ContactSheetContent } from './types';

const item =
  'flex min-h-11 items-center gap-1 rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-current focus-visible:outline-offset-2';

export function End({ content }: { content: ContactSheetContent }) {
  const { email, links, name, note, words } = content;
  return (
    <footer className="bg-foreground text-background">
      <div className={`${page} pt-20 pb-28 lg:pt-32`}>
        <p className="font-semibold text-[clamp(3rem,11vw,11rem)] leading-[0.9] tracking-[-0.055em]">
          {words.end}
        </p>
        <p className="mt-6 text-xl sm:text-3xl">
          {words.endAbout}{' '}
          <a
            href={`mailto:${email}`}
            className="rounded-sm underline decoration-2 underline-offset-[0.2em] focus-visible:outline-2 focus-visible:outline-current focus-visible:outline-offset-4"
          >
            {email}
          </a>
        </p>
        <div className="mt-20 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 text-sm lg:mt-32">
          <div>
            <p className="font-semibold">{name}</p>
            {note ? <p className="mt-1 max-w-sm text-pretty">{note}</p> : null}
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
      </div>
    </footer>
  );
}
