'use client';

import { Check } from 'lucide-react';
import { type ComponentProps, useState } from 'react';
import { cn } from '@/lib/utils';
import { AnimatedNumber } from '@/registry/ui/animated-number';
import { Button } from '@/registry/ui/button';
import { plans } from './pricing.data';

export interface PricingProps extends ComponentProps<'div'> {
  onChoose?: (plan: string) => void;
}

/** A torn paper edge along the bottom. */
const torn = `polygon(0 0, 100% 0, ${Array.from({ length: 25 }, (_, i) => {
  const x = 100 - (i * 100) / 24;
  return `${x}% ${i % 2 ? '100%' : 'calc(100% - 10px)'}`;
}).join(', ')})`;

export function Pricing({ onChoose, className, ...props }: PricingProps) {
  const [yearly, setYearly] = useState(false);

  return (
    <div className={cn('@container flex w-full flex-col items-center gap-4', className)} {...props}>
      <fieldset className="flex gap-0.5 rounded-full bg-muted p-1">
        <legend className="sr-only">Billing</legend>
        {[false, true].map((value) => (
          <button
            key={String(value)}
            type="button"
            aria-pressed={yearly === value}
            onClick={() => setYearly(value)}
            className="h-8 rounded-full px-4 text-muted-foreground text-sm focus-visible:outline-2 focus-visible:outline-ring aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            {value ? 'Yearly' : 'Monthly'}
          </button>
        ))}
      </fieldset>
      <ul className="grid w-full gap-3 @xl:grid-cols-3">
        {plans.map((plan) => {
          const featured = 'featured' in plan;
          const price = yearly ? plan.yearly : plan.monthly;
          return (
            <li
              key={plan.id}
              style={{ clipPath: torn }}
              className={cn('flex rounded-t-2xl p-px', featured ? 'bg-ring' : 'bg-border')}
            >
              <div
                style={{ clipPath: torn }}
                className="flex w-full flex-col gap-4 rounded-t-[15px] bg-card p-5 pb-7"
              >
                <div className="border-input border-b border-dashed pb-3 text-center">
                  <h2 className="font-mono font-semibold text-sm uppercase tracking-widest">
                    {plan.name}
                  </h2>
                  <p className="text-muted-foreground text-xs">{plan.about}</p>
                </div>
                <ul className="flex flex-col gap-2 font-mono text-xs">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-baseline justify-between gap-2">
                      {feature}
                      <Check aria-hidden="true" className="size-3.5 shrink-0 text-success" />
                    </li>
                  ))}
                </ul>
                <p className="mt-auto flex items-baseline justify-between gap-2 border-input border-y border-dashed py-3 font-mono">
                  <span className="text-muted-foreground text-xs uppercase">
                    {yearly ? 'A month, yearly' : 'A month'}
                  </span>
                  <span className="font-semibold text-2xl">
                    <span className="sr-only">${price}</span>
                    <span aria-hidden="true">
                      $<AnimatedNumber value={price} duration={0.7} startOnView={false} />
                    </span>
                  </span>
                </p>
                <Button
                  variant={featured ? 'accent' : 'secondary'}
                  className="whitespace-nowrap px-2 text-xs"
                  onClick={() => onChoose?.(plan.id)}
                >
                  Choose {plan.name}
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
