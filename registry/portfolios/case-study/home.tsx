import { ArrowRight } from 'lucide-react';
import type { ElementType } from 'react';
import { Button } from '@/registry/ui/button';
import { Rise } from '../shared/rise';
import { Board } from './board';
import { CaseIndex } from './case-index';
import { Changes } from './changes';
import { Corrections } from './corrections';
import { Drawer } from './drawer';
import { Hello } from './hello';
import { at, page } from './paths';
import type { CaseStudyContent } from './types';
import { Weekly } from './weekly';

export interface HomeProps {
  content: CaseStudyContent;
  base: string;
  link: ElementType;
}

export function Home({ content, base, link: Link }: HomeProps) {
  const { about, words } = content;
  return (
    <>
      <div className="px-2.5 sm:px-4">
        <Weekly content={content} link={Link} />
      </div>

      <section
        id="cases"
        aria-labelledby="cases-title"
        className={`${page} scroll-mt-16 pt-20 lg:pt-28`}
      >
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 id="cases-title" className="font-semibold text-3xl tracking-tight sm:text-4xl">
            {words.cases}
          </h2>
          <Button asChild variant="outline">
            <Link href={at(base, 'work')}>
              {words.allCases}
              <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
            </Link>
          </Button>
        </div>
        <Rise>
          <CaseIndex content={content} base={base} link={Link} />
        </Rise>
      </section>

      <Changes content={content} className={`${page} pt-28 lg:pt-40`} />
      <Board content={content} className={`${page} pt-28 lg:pt-40`} />

      <section aria-labelledby="about-title" className={`${page} pt-24 lg:pt-32`}>
        <Rise>
          <h2 id="about-title" className="font-medium text-muted-foreground">
            {words.about}
          </h2>
          <p className="mt-4 max-w-5xl text-balance font-semibold text-3xl leading-[1.15] tracking-tight sm:text-5xl">
            {about.headline}
          </p>
          <Button asChild size="lg" variant="outline" className="mt-8">
            <Link href={at(base, 'about')}>
              {words.moreAbout}
              <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
            </Link>
          </Button>
        </Rise>
      </section>
      <Drawer content={content} className={`${page} pt-28 lg:pt-40`} />
      <Corrections content={content} className={`${page} pt-24 lg:pt-32`} />
      <Hello content={content} />
    </>
  );
}
