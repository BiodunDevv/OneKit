import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Faq } from '@/registry/blocks/faq';
import { Button } from '@/registry/ui/button';
import { Hello } from '../shared/hello';
import { Lit } from '../shared/lit';
import { at, itemOf } from '../shared/paths';
import { Rise } from '../shared/rise';
import { type PageProps, page, title } from './header';
import { Hero } from './hero';
import { Scrub } from './scrub';
import { Services } from './services';

export function Home(props: PageProps) {
  const { content, base, link: Link } = props;
  const { rolls, words } = content;
  return (
    <>
      <Hero {...props} />

      <div className={`${page} py-32 lg:py-52`}>
        <Lit
          text={content.statement}
          className="max-w-5xl text-pretty font-semibold text-4xl leading-[1.08] tracking-[-0.035em] sm:text-6xl lg:text-7xl"
        />
      </div>

      <section aria-labelledby="work-title" className={page}>
        <Rise className="mb-12 flex flex-wrap items-end justify-between gap-6 lg:mb-20">
          <div>
            <h2 id="work-title" className={title}>
              {words.work}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">{words.workAbout}</p>
          </div>
          <Button asChild variant="outline" size="lg">
            <Link href={at(base, 'work')}>
              {words.allWork}
              <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
            </Link>
          </Button>
        </Rise>
        <ul className="grid gap-y-20 lg:gap-y-36">
          {rolls.map((roll, index) => (
            <li
              key={roll.slug}
              className="group relative grid items-end gap-x-12 gap-y-6 lg:grid-cols-12"
            >
              <div
                data-part="picture"
                className={cn(
                  'aspect-[3/2] overflow-hidden rounded-3xl bg-muted lg:col-span-8',
                  index % 2 && 'lg:order-2',
                )}
              >
                <Scrub roll={roll} sizes="(min-width: 64rem) 66vw, 100vw" />
              </div>
              <div className="lg:col-span-4 lg:pb-2">
                <h3 className="font-semibold text-4xl tracking-[-0.035em] sm:text-5xl">
                  <Link
                    href={itemOf(base, 'work', roll.slug)}
                    className="outline-none after:absolute after:inset-0 after:z-10 after:touch-pan-y after:rounded-3xl focus-visible:after:outline-2 focus-visible:after:outline-ring focus-visible:after:outline-offset-4"
                  >
                    {roll.name}
                  </Link>
                </h3>
                <p className="mt-4 max-w-sm text-pretty text-lg text-muted-foreground">
                  {roll.line}
                </p>
                <p className="mt-4 text-sm">
                  {roll.who}, {roll.year}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="services-title" className={`${page} pt-32 lg:pt-52`}>
        <Rise className="mb-10 lg:mb-16">
          <h2 id="services-title" className={title}>
            {words.services}
          </h2>
          <p className="mt-4 max-w-md text-pretty text-lg text-muted-foreground">
            {words.servicesAbout}
          </p>
        </Rise>
        <Services items={content.services} />
      </section>

      <Faq
        className={`${page} pt-32 lg:pt-52`}
        questions={content.questions}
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
