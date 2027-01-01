'use client';

import { useMemo } from 'react';
import { LiveGlobe } from '@/registry/blocks/live-globe';
import type { YardPerson } from './types';

export interface WorldProps {
  people: YardPerson[];
  label: string;
  hint: string;
}

export function World({ people, label, hint }: WorldProps) {
  const places = useMemo(
    () =>
      people.map(({ id, name, city, lat, lon, zone }) => ({
        id,
        name: `${name.split(' ')[0]}, ${city}`,
        lat,
        lon,
        zone,
      })),
    [people],
  );
  const routes = useMemo(
    () =>
      people.map(
        ({ id }, index) => [id, people[(index + 1) % people.length]?.id ?? id] as [string, string],
      ),
    [people],
  );
  return <LiveGlobe early places={places} routes={routes} label={label} hint={hint} />;
}
