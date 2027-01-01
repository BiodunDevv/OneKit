'use client';

import { useId, useState } from 'react';
import { Photo } from '../shared/photo';
import { Film, Pencil } from './film';
import { spot } from './frames';
import type { ContactSheetContent, Roll } from './types';

export function LightTable({
  roll,
  from,
  words,
}: {
  roll: Roll;
  from: number;
  words: ContactSheetContent['words'];
}) {
  const { frames, kept } = roll;
  const [now, setNow] = useState(kept);
  const name = useId();
  const frame = frames[now];
  return (
    <div className="grid items-start gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <div className="lg:order-2">
        <fieldset>
          <legend className="sr-only">{words.roll}</legend>
          <div className="grid grid-cols-3 gap-y-2">
            {frames.map((item, index) => (
              <label
                key={item.photo.src}
                className="group relative block cursor-pointer has-checked:z-10 has-focus-visible:z-20 has-focus-visible:outline-3 has-focus-visible:outline-ring has-focus-visible:outline-offset-2"
              >
                <input
                  type="radio"
                  name={name}
                  checked={index === now}
                  onChange={() => setNow(index)}
                  className="absolute inset-0 z-10 cursor-pointer appearance-none opacity-0"
                />
                <Film
                  frame={item}
                  number={from + index}
                  sizes="(min-width: 64rem) 14vw, 33vw"
                  className="opacity-55 transition-opacity duration-300 group-hover:opacity-100 group-has-checked:opacity-100 motion-reduce:transition-none"
                />
                {index === kept ? <Pencil /> : null}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      {frame ? (
        <figure>
          <div
            data-part="picture"
            className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-muted"
          >
            <Photo
              key={frame.photo.src}
              photo={frame.photo}
              sizes="(min-width: 64rem) 58vw, 100vw"
              style={{ objectPosition: spot(frame.at) }}
              className="duration-300 starting:opacity-0"
            />
          </div>
          <figcaption aria-live="polite" className="mt-5 min-h-16 text-pretty text-xl sm:text-2xl">
            <span className="font-semibold">
              {from + now}. {now === kept ? words.kept : words.dropped}.
            </span>{' '}
            <span className="text-muted-foreground">{frame.note}</span>
          </figcaption>
        </figure>
      ) : null}
    </div>
  );
}
