'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Photo } from '../shared/photo';
import { holes } from './film';
import { title } from './header';
import type { PhotoStudioContent } from './types';

export function Develop({
  content,
  className,
}: {
  content: PhotoStudioContent;
  className?: string;
}) {
  const { questions, services, words } = content;
  const [at, setAt] = useState(0);
  return (
    <section aria-labelledby="questions-title" className={className}>
      <h2 id="questions-title" className={title}>
        {words.questions}
      </h2>
      <p className="mt-4 text-lg text-muted-foreground">{words.questionsAbout}</p>
      <div className="mt-10 bg-(--film) px-3 py-3 text-2xl text-(--film-light) lg:mt-16">
        <span aria-hidden="true" className={holes} />
        <ul className="my-3 flex gap-2.5 max-lg:flex-col lg:h-[30rem]">
          {questions.map((item, index) => {
            const open = index === at;
            const photo = services[index % services.length]?.photo;
            return (
              <li
                key={item.id}
                className={cn(
                  'relative isolate min-w-0 overflow-hidden transition-[flex-grow,min-height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                  open ? 'max-lg:min-h-80 lg:grow-[3.4]' : 'max-lg:min-h-24 lg:grow',
                  'lg:basis-0',
                )}
              >
                {photo ? (
                  <div
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-0 -z-10 transition-[filter,scale] duration-[1400ms] ease-out motion-reduce:transition-none',
                      open
                        ? 'brightness-50'
                        : 'scale-110 brightness-50 contrast-75 grayscale invert',
                    )}
                  >
                    <Photo photo={{ ...photo, about: '' }} sizes="(min-width: 64rem) 50vw, 100vw" />
                  </div>
                ) : null}
                <div
                  className={cn(
                    'absolute inset-0 -z-10 bg-(--film)',
                    open ? 'opacity-45' : 'opacity-70',
                  )}
                />
                <h3 className="text-(--film-light) lg:absolute lg:inset-x-0 lg:bottom-0">
                  <button
                    type="button"
                    data-part="plain"
                    aria-expanded={open}
                    aria-controls={`develop-${item.id}`}
                    onClick={() => setAt(index)}
                    className="min-h-24 w-full cursor-pointer p-5 text-start font-semibold text-xl leading-tight tracking-tight after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-(--film-light) focus-visible:after:-outline-offset-6 lg:min-h-36"
                  >
                    {item.question}
                  </button>
                </h3>
                <p
                  id={`develop-${item.id}`}
                  className={cn(
                    'max-w-md text-pretty px-5 pb-6 text-lg text-(--film-light) leading-relaxed transition-[opacity,filter,visibility] duration-700 motion-reduce:transition-none lg:absolute lg:top-0 lg:left-0 lg:w-[26rem] lg:max-w-full lg:pt-6',
                    open
                      ? 'visible opacity-100 blur-none delay-500'
                      : 'invisible h-0 pb-0 opacity-0 blur-md lg:h-auto',
                  )}
                >
                  {item.answer}
                </p>
              </li>
            );
          })}
        </ul>
        <span aria-hidden="true" className={holes} />
      </div>
    </section>
  );
}
