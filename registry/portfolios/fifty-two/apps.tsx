'use client';

import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { itemOf } from '../shared/paths';
import { Photo } from '../shared/photo';
import type { PageProps } from './hero';
import type { FiftyTwoApp } from './types';

function View({ item, on = true }: { item: FiftyTwoApp; on?: boolean }) {
  return (
    <div
      className={cn(
        'absolute inset-0 grid place-items-center [container-type:size] transition-opacity duration-700 ease-out motion-reduce:transition-none',
        !on && 'opacity-0',
      )}
    >
      <div
        className={cn(
          'absolute inset-0 transition-[scale] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
          !on && 'scale-[1.08]',
        )}
      >
        <Photo photo={item.photo} sizes="(min-width: 64rem) 50vw, 100vw" />
      </div>
      <div
        className={cn(
          'relative w-[min(54cqw,20rem,41cqh)] transition-[translate] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
          !on && 'translate-y-10',
        )}
      >
        {item.screen}
      </div>
    </div>
  );
}

export function Apps({ content, base, link: Link }: PageProps) {
  const { apps, words } = content;
  const list = useRef<HTMLOListElement>(null);
  const [now, setNow] = useState(0);

  useEffect(() => {
    const parts = [...(list.current?.children ?? [])];
    const watch = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setNow(parts.indexOf(entry.target as HTMLElement));
      },
      { rootMargin: '-48% 0px -48% 0px' },
    );
    for (const part of parts) watch.observe(part);
    return () => watch.disconnect();
  }, []);

  return (
    <div className="grid gap-x-16 lg:grid-cols-2">
      <ol ref={list} className="grid gap-20 lg:gap-0">
        {apps.map((item) => (
          <li key={item.slug} className="flex flex-col justify-center lg:min-h-[86vh]">
            <div
              data-part="picture"
              className="relative mb-7 aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[4/3] lg:hidden"
            >
              <View item={item} />
            </div>
            <h3 className="font-semibold text-5xl tracking-[-0.04em] sm:text-7xl">{item.name}</h3>
            <p className="mt-4 max-w-md text-pretty text-xl">{item.line}</p>
            <p className="mt-3 max-w-md text-pretty text-lg text-muted-foreground leading-relaxed">
              {item.about}
            </p>
            <Button asChild size="lg" variant="outline" className="mt-7 self-start">
              <Link href={itemOf(base, 'apps', item.slug)}>
                {words.openApp.replace('{app}', item.name)}
                <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
              </Link>
            </Button>
          </li>
        ))}
      </ol>
      <div className="hidden lg:block">
        <div
          data-part="picture"
          className="sticky top-20 h-[calc(100dvh-6.5rem)] overflow-hidden rounded-[2rem]"
        >
          {apps.map((item, place) => (
            <View key={item.slug} item={item} on={place === now} />
          ))}
        </div>
      </div>
    </div>
  );
}
