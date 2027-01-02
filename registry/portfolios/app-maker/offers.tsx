'use client';

import { Check } from 'lucide-react';
import { useId, useState } from 'react';
import { Button } from '@/registry/ui/button';
import type { AppMakerContent } from './types';

export function Offers({ content }: { content: AppMakerContent }) {
  const { email, money, offers, words } = content;
  const [both, setBoth] = useState(false);
  const name = useId();
  const say = new Intl.NumberFormat(money.locale, {
    style: 'currency',
    currency: money.currency,
    maximumFractionDigits: 0,
  });
  return (
    <div>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 id="offers-title" className="font-semibold text-4xl tracking-[-0.03em] sm:text-6xl">
            {words.offers}
          </h2>
          <p className="mt-4 max-w-lg text-pretty text-lg text-muted-foreground">
            {words.offersAbout}
          </p>
        </div>
        <fieldset className="flex rounded-full bg-muted p-1">
          <legend className="sr-only">{words.how}</legend>
          {[false, true].map((value) => (
            <label
              key={`${value}`}
              className="relative grid min-h-11 cursor-pointer place-items-center rounded-full px-5 font-medium text-sm transition-colors has-checked:bg-foreground has-checked:text-background has-focus-visible:outline-2 has-focus-visible:outline-ring has-focus-visible:outline-offset-2"
            >
              <input
                type="radio"
                name={name}
                checked={both === value}
                onChange={() => setBoth(value)}
                className="absolute inset-0 cursor-pointer opacity-0"
              />
              {value ? words.both : words.one}
            </label>
          ))}
        </fieldset>
      </div>
      <ul className="grid gap-5 lg:grid-cols-3">
        {offers.map((offer) => (
          <li
            key={offer.name}
            data-part="panel"
            className="flex flex-col rounded-3xl border border-border bg-card p-7 text-card-foreground"
          >
            <h3 className="font-semibold text-2xl tracking-tight">{offer.name}</h3>
            <p className="mt-2 text-pretty text-muted-foreground">{offer.about}</p>
            <p className="mt-8 flex items-baseline gap-2">
              <span className="font-semibold text-5xl tabular-nums tracking-[-0.04em]">
                {say.format(both ? offer.both : offer.one)}
              </span>
              <span className="text-muted-foreground">{offer.each}</span>
            </p>
            <ul className="mt-8 mb-9 grid gap-3">
              {offer.gets.map((text) => (
                <li key={text} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0" />
                  {text}
                </li>
              ))}
            </ul>
            <Button asChild size="lg" variant="outline" className="mt-auto w-full">
              <a
                href={`mailto:${email}?subject=${encodeURIComponent(`${offer.subject}, ${both ? words.both : words.one}`)}`}
              >
                {words.choose}
                <span className="sr-only">: {offer.name}</span>
              </a>
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
