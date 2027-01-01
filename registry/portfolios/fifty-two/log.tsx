'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { sayDate } from './calendar';
import { Pick } from './pick';
import type { FiftyTwoContent, Release } from './types';

export interface LogProps {
  content: FiftyTwoContent;
  releases: Release[];
  year: number;
  named?: boolean;
}

export function Log({ content, releases, year, named }: LogProps) {
  const { apps, words } = content;
  return (
    <ol className="border-border border-t">
      {releases.map((release) => (
        <li
          key={release.week}
          id={`week-${release.week}`}
          className={cn(
            'grid scroll-mt-24 gap-x-8 gap-y-1 border-border border-b py-5 sm:items-baseline',
            named
              ? 'grid-cols-[1fr_auto] sm:grid-cols-[6rem_9rem_minmax(0,1fr)_auto]'
              : 'grid-cols-[1fr_auto] sm:grid-cols-[6rem_4rem_minmax(0,1fr)_auto]',
          )}
        >
          <p className="text-muted-foreground tabular-nums">
            {words.week.replace('{week}', `${release.week}`)}
          </p>
          <p className="font-medium tabular-nums max-sm:row-start-1 max-sm:text-end">
            {named ? `${apps.find(({ slug }) => slug === release.app)?.name ?? ''} ` : null}
            {release.version}
          </p>
          <p className="text-pretty text-lg max-sm:col-span-2">{release.text}</p>
          <p className="text-muted-foreground tabular-nums max-sm:hidden">
            {sayDate(year, release.week)}
          </p>
        </li>
      ))}
    </ol>
  );
}

export function AppLog({ content, app }: { content: FiftyTwoContent; app: string }) {
  const years = content.years
    .map((part) => ({ ...part, releases: part.releases.filter((item) => item.app === app) }))
    .filter((part) => part.releases.length);
  const [chosen, setChosen] = useState(years[0]?.year ?? 0);
  const now = years.find(({ year }) => year === chosen);
  if (!now) return null;
  return (
    <div>
      {years.length > 1 ? (
        <Pick
          label={content.words.pickYear}
          value={chosen}
          options={years.map(({ year }) => ({ value: year, name: `${year}` }))}
          onPick={setChosen}
          className="mb-8"
        />
      ) : null}
      <Log content={content} releases={now.releases} year={now.year} />
    </div>
  );
}
