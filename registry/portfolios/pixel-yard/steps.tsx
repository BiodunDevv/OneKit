'use client';

import { useState } from 'react';
import { BouncyAccordion } from '@/registry/ui/bouncy-accordion';
import { Photo } from '../shared/photo';
import { Swell } from '../shared/swell';
import type { PixelYardContent } from './types';

export function Steps({ content }: { content: PixelYardContent }) {
  const { steps, desk } = content;
  const [open, setOpen] = useState<string | null>(steps[0]?.id ?? null);
  const level = steps.find((step) => step.id === open)?.level ?? 0;
  return (
    <div className="grid items-center gap-8 md:grid-cols-[1.35fr_1fr] md:gap-14">
      <Swell from={0.56} origin="0% 50%">
        <div
          data-part="picture"
          className="aspect-[4/3] overflow-hidden rounded-3xl bg-muted lg:aspect-[6/5]"
        >
          <div
            className="size-full transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
            style={{ transform: `scale(${1 + level * 0.09})` }}
          >
            <Photo photo={desk} sizes="(min-width: 48rem) 60vw, 100vw" />
          </div>
        </div>
      </Swell>
      <BouncyAccordion
        collapsible={false}
        value={open}
        onValueChange={setOpen}
        items={steps.map((step) => ({ id: step.id, title: step.title, description: step.text }))}
      />
    </div>
  );
}
