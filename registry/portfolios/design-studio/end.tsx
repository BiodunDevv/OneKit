import { Mail } from 'lucide-react';
import { Button } from '@/registry/ui/button';
import { Drift } from '../shared/drift';
import { Foot } from '../shared/foot';
import { Photo } from '../shared/photo';
import { page } from './home';
import type { DesignStudioContent } from './types';

export function End({ content }: { content: DesignStudioContent }) {
  const { email, end, name, words } = content;
  return (
    <>
      <section aria-labelledby="end-title" className="px-2 sm:px-3">
        <div className="relative isolate flex h-[80svh] max-h-[52rem] min-h-[30rem] flex-col justify-end overflow-hidden rounded-3xl bg-(--ink) text-(--paper)">
          <Drift className="absolute inset-0 -z-20">
            <Photo photo={end.photo} sizes="100vw" />
          </Drift>
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-(--ink)/90 [mask-image:linear-gradient(to_top,black,color-mix(in_srgb,black_50%,transparent)_45%,transparent_90%)]"
          />
          <div className="p-6 sm:p-10">
            <h2
              id="end-title"
              className="max-w-[12ch] text-balance font-semibold text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.97] tracking-[-0.045em]"
            >
              {end.title}
            </h2>
            <div className="mt-6 flex flex-wrap items-center gap-x-10 gap-y-5">
              <p className="max-w-sm text-pretty text-lg">{end.text}</p>
              <Button asChild size="lg" className="bg-(--paper) text-(--ink) hover:bg-(--paper)">
                <a href={`mailto:${email}`}>
                  <Mail aria-hidden="true" />
                  {email}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
      <p
        aria-hidden="true"
        className={`${page} overflow-hidden pt-16 pb-10 text-center font-semibold text-[clamp(3.5rem,17.5vw,17rem)] leading-[0.95] tracking-[-0.065em] lg:pt-24`}
      >
        {name}
      </p>
      <Foot {...content} words={words} className={page} />
    </>
  );
}
