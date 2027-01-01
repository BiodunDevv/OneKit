import { ArrowRight } from 'lucide-react';
import type { ElementType } from 'react';
import { Faq } from '@/registry/blocks/faq';
import { Button } from '@/registry/ui/button';
import { Hello } from '../shared/hello';
import { Lit } from '../shared/lit';
import { at } from '../shared/paths';
import { Rise } from '../shared/rise';
import { Card } from './card';
import { Day } from './day';
import { Hero } from './hero';
import { Offers } from './offers';
import { Stack } from './stack';
import type { DaybreakContent } from './types';

export const page = 'mx-auto w-full max-w-[84rem] px-5 sm:px-8';
export const title =
  'text-balance font-semibold text-4xl leading-[1.04] tracking-[-0.035em] sm:text-6xl';

export interface PageProps {
  content: DaybreakContent;
  base: string;
  link: ElementType;
}

export function Grid({ content, base, link, level }: PageProps & { level?: 'h2' | 'h3' }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2 md:gap-6">
      {content.projects.map((item) => (
        <li key={item.slug}>
          <Rise>
            <Card item={item} base={base} link={link} level={level} />
          </Rise>
        </li>
      ))}
    </ul>
  );
}

export function Home(props: PageProps) {
  const { content, base, link: Link } = props;
  const { about, words } = content;
  return (
    <>
      <Hero {...props} />

      <section aria-labelledby="work-title" className="pt-28 lg:pt-44">
        <Rise
          className={`${page} mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 lg:mb-16`}
        >
          <div>
            <h2 id="work-title" className={title}>
              {words.work}
            </h2>
            <p className="mt-4 max-w-md text-pretty text-lg text-muted-foreground">
              {words.workAbout}
            </p>
          </div>
          <Button asChild size="lg" variant="outline">
            <Link href={at(base, 'work')}>
              {words.allWork}
              <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
            </Link>
          </Button>
        </Rise>
        <Stack {...props} />
      </section>

      <section aria-labelledby="about-title" className={`${page} py-32 lg:py-52`}>
        <h2 id="about-title">
          <Lit
            text={about.headline}
            className="max-w-5xl text-pretty font-semibold text-4xl leading-[1.08] tracking-[-0.035em] sm:text-6xl lg:text-7xl"
          />
        </h2>
        <Button asChild size="lg" variant="outline" className="mt-10">
          <Link href={at(base, 'about')}>{words.moreAbout}</Link>
        </Button>
      </section>

      <Day content={content} />
      <Offers content={content} />

      <Faq
        className={`${page} pt-32 lg:pt-48`}
        questions={about.questions}
        searchable={false}
        labels={{ title: words.questions, text: words.questionsAbout }}
      />
      <Hello
        email={content.email}
        links={content.links}
        words={words}
        className={`${page} py-32 lg:py-48`}
      />
    </>
  );
}
