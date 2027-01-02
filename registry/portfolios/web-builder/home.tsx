import { ArrowRight } from 'lucide-react';
import { Button } from '@/registry/ui/button';
import { at } from '../shared/paths';
import { enter, Rise } from '../shared/rise';
import { Arcade } from './arcade';
import type { PageProps } from './cards';
import { Edge } from './edge';
import { page } from './header';
import { Hello } from './hello';
import { Horizon } from './horizon';
import { Quest } from './quest';
import { Talk } from './talk';
import { WaveOpen } from './wave-open';
import { World } from './world';

export const title =
  'text-balance font-semibold text-4xl leading-[1.05] tracking-[-0.03em] sm:text-5xl';

export function Home({ content, base, link: Link }: PageProps) {
  const { people, words } = content;
  return (
    <>
      <section
        aria-labelledby="hello-title"
        className="relative flex flex-col overflow-hidden lg:min-h-[calc(100dvh-4rem)] lg:flex-row"
      >
        <div className={`${page} flex items-center pt-14 pb-12 sm:pt-20 lg:py-20`}>
          <div className="relative z-10 max-w-xl xl:max-w-2xl">
            <h1
              id="hello-title"
              className={`${enter} text-balance font-semibold text-[clamp(2.6rem,5.4vw,5rem)] leading-[1] tracking-[-0.04em]`}
            >
              {content.headline}
            </h1>
            <p
              className={`${enter} mt-6 max-w-md text-pretty text-lg text-muted-foreground leading-relaxed delay-100`}
            >
              {content.intro}
            </p>
            <div className={`${enter} mt-8 flex flex-wrap gap-3 delay-200`}>
              <Button asChild size="lg">
                <Link href={at(base, 'projects')}>
                  {words.seeProjects}
                  <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#contact">{words.contact}</a>
              </Button>
            </div>
          </div>
        </div>
        <div className="relative h-[46vh] min-h-72 lg:absolute lg:inset-y-0 lg:end-0 lg:h-auto lg:w-[46%]">
          <WaveOpen>{content.picture}</WaveOpen>
          <Edge side="start" className="inset-y-0 -start-px h-full w-[45%] max-lg:hidden" />
          <Edge side="top" className="inset-x-0 -top-px h-28 w-full lg:hidden" />
        </div>
      </section>

      <Arcade content={content} base={base} link={Link} />

      <section aria-labelledby="steps-title" className={`${page} pt-28 lg:pt-40`}>
        <Rise>
          <h2 id="steps-title" className={title}>
            {words.steps}
          </h2>
          <p className="mt-4 mb-10 max-w-md text-pretty text-lg text-muted-foreground lg:mb-14">
            {words.stepsAbout}
          </p>
        </Rise>
        <Quest content={content} />
      </section>

      <section aria-labelledby="world-title" className="pt-28 lg:pt-40">
        <div className={`${page} flex flex-wrap items-end justify-between gap-x-12 gap-y-6 pb-12`}>
          <h2 id="world-title" className={`${title} max-w-lg`}>
            {words.globe}
          </h2>
          <div className="max-w-md">
            <p className="text-pretty text-lg text-muted-foreground">{words.globeAbout}</p>
            <Button asChild variant="outline" size="lg" className="mt-5">
              <Link href={at(base, 'crew')}>{words.meet}</Link>
            </Button>
          </div>
        </div>
        <Horizon>
          <World people={people} label={words.globeLabel} hint={words.globeHint} />
        </Horizon>
      </section>

      <Talk content={content} className={`${page} pt-28 lg:pt-40`} />

      <Hello
        face={people[0]?.picture ?? []}
        email={content.email}
        links={content.links}
        words={words}
        className={`${page} py-28 lg:py-40`}
      />
    </>
  );
}
