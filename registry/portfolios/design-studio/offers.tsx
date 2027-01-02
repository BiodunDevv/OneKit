import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { Rise } from '../shared/rise';
import { page, title } from './home';
import type { DesignStudioContent } from './types';

export function Offers({ content }: { content: DesignStudioContent }) {
  const { offers, words } = content;
  return (
    <section aria-labelledby="offers-title" className={`${page} pt-32 lg:pt-52`}>
      <Rise className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 lg:mb-16">
        <h2 id="offers-title" className={title}>
          {words.offers}
        </h2>
        <p className="max-w-sm text-pretty text-lg text-muted-foreground">{words.offersAbout}</p>
      </Rise>
      <ul className="grid gap-4 md:grid-cols-2 lg:gap-6">
        {offers.map((offer, place) => (
          <li key={offer.name} className="grid">
            <Rise delay={place * 90} className="grid">
              <div
                data-part={place % 2 ? undefined : 'panel'}
                className={cn(
                  'flex flex-col rounded-3xl p-7 sm:p-10',
                  place % 2 ? 'bg-foreground text-background' : 'bg-muted text-foreground',
                )}
              >
                <h3 className="font-semibold text-4xl tracking-[-0.035em] sm:text-5xl">
                  {offer.name}
                </h3>
                <p className="mt-3 max-w-sm text-pretty text-lg">{offer.text}</p>
                <ul className="mt-10 mb-12 grid gap-3">
                  {offer.gets.map((line) => (
                    <li key={line} className="flex gap-3">
                      <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
                      {line}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                  <p>{offer.time}</p>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-current bg-transparent text-current hover:bg-transparent hover:text-current"
                  >
                    <a href="#contact">
                      {words.choose}
                      <span className="sr-only">: {offer.name}</span>
                    </a>
                  </Button>
                </div>
              </div>
            </Rise>
          </li>
        ))}
      </ul>
    </section>
  );
}
