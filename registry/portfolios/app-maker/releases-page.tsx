'use client';

import { useState } from 'react';
import { enter } from '../shared/rise';
import { page } from './header';
import { Log } from './log';
import { Pick } from './pick';
import type { AppMakerContent } from './types';

export function ReleasesPage({ content }: { content: AppMakerContent }) {
  const { apps, words, years } = content;
  const [chosen, setChosen] = useState(years[0].year);
  const [only, setOnly] = useState('');
  const now = years.find(({ year }) => year === chosen) ?? years[0];
  return (
    <div className={`${page} pt-14 pb-28 sm:pt-20 lg:pb-40`}>
      <h1
        className={`${enter} font-semibold text-5xl leading-[0.98] tracking-[-0.04em] sm:text-8xl`}
      >
        {words.releasesTitle}
      </h1>
      <p className={`${enter} mt-6 max-w-lg text-pretty text-lg text-muted-foreground delay-100`}>
        {words.releasesAbout}
      </p>
      <div className="mt-10 mb-10 flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
        <Pick
          label={words.pickYear}
          value={now.year}
          options={years.map(({ year }) => ({ value: year, name: `${year}` }))}
          onPick={(year) => {
            setChosen(year);
            setOnly('');
          }}
        />
        <Pick
          label={words.filter}
          value={only}
          options={[
            { value: '', name: words.all },
            ...apps
              .filter(({ slug }) => now.releases.some(({ app }) => app === slug))
              .map(({ slug, name }) => ({ value: slug, name })),
          ]}
          onPick={setOnly}
        />
      </div>
      <p className="mb-6 max-w-lg text-pretty text-lg">{now.about}</p>
      <Log
        named
        content={content}
        year={now.year}
        releases={only ? now.releases.filter(({ app }) => app === only) : now.releases}
      />
    </div>
  );
}
