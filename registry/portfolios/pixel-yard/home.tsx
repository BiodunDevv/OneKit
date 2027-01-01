import { ArrowRight } from 'lucide-react';
import { Button } from '@/registry/ui/button';
import { Hello } from '../shared/hello';
import { at } from '../shared/paths';
import { enter, Rise } from '../shared/rise';
import { Swell } from '../shared/swell';
import type { PageProps } from './cards';
import { Edge } from './edge';
import { page } from './header';
import { LargeProject } from './large';
import { Steps } from './steps';
import { WavePhoto } from './wave-photo';
import { World } from './world';

export const title =
  'text-balance font-semibold text-4xl leading-[1.05] tracking-[-0.03em] sm:text-5xl';

export function Home({ content, base, link: Link }: PageProps) {
  const { people, projects, words } = content;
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
          <WavePhoto photo={content.photo} sizes="(min-width: 64rem) 50vw, 100vw" />
          <Edge side="start" className="inset-y-0 -start-px h-full w-[45%] max-lg:hidden" />
          <Edge side="top" className="inset-x-0 -top-px h-28 w-full lg:hidden" />
        </div>
      </section>

      <section aria-labelledby="projects-title" className="pt-24 lg:pt-36">
        <Rise className={`${page} mb-4 flex flex-wrap items-end justify-between gap-6`}>
          <div>
            <h2 id="projects-title" className={title}>
              {words.projects}
            </h2>
            <p className="mt-4 max-w-md text-pretty text-lg text-muted-foreground">
              {words.projectsAbout}
            </p>
          </div>
          <Button asChild variant="outline" size="lg">
            <Link href={at(base, 'projects')}>
              {words.allProjects}
              <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
            </Link>
          </Button>
        </Rise>
        <ul className="grid gap-y-20 lg:gap-y-28">
          {projects.map((item) => (
            <li key={item.slug}>
              <LargeProject content={content} item={item} base={base} link={Link} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="steps-title" className={`${page} pt-28 lg:pt-40`}>
        <Rise>
          <h2 id="steps-title" className={title}>
            {words.steps}
          </h2>
          <p className="mt-4 mb-10 max-w-md text-pretty text-lg text-muted-foreground lg:mb-14">
            {words.stepsAbout}
          </p>
        </Rise>
        <Steps content={content} />
      </section>

      <section
        aria-labelledby="world-title"
        className={`${page} grid items-center gap-x-14 gap-y-8 pt-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:pt-40`}
      >
        <Rise>
          <h2 id="world-title" className={title}>
            {words.globe}
          </h2>
          <p className="mt-5 max-w-md text-pretty text-lg text-muted-foreground">
            {words.globeAbout}
          </p>
          <Button asChild variant="outline" size="lg" className="mt-8">
            <Link href={at(base, 'about')}>{words.meet}</Link>
          </Button>
        </Rise>
        <Swell from={0.5}>
          <World people={people} label={words.globeLabel} hint={words.globeHint} />
        </Swell>
      </section>

      <Swell from={0.82} className="overflow-x-clip">
        <Hello
          email={content.email}
          links={content.links}
          words={words}
          className={`${page} py-28 lg:py-40`}
        />
      </Swell>
    </>
  );
}
