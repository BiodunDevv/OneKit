import { ArrowRight } from 'lucide-react';
import { Faq } from '@/registry/blocks/faq';
import { Button } from '@/registry/ui/button';
import { Hello } from '../shared/hello';
import { at } from '../shared/paths';
import { enter, Rise } from '../shared/rise';
import { Crafts } from './crafts';
import { type PageProps, page, Two, title } from './header';
import { Jobs } from './jobs';
import { Ship } from './ship';
import { Trip } from './trip';
import { Wall } from './wall';

export function Home(props: PageProps) {
  const { content, base, link: Link } = props;
  const { tools, words } = content;
  return (
    <>
      <section aria-labelledby="hello-title" className={`${page} pt-12 sm:pt-16 lg:pt-20`}>
        <div className="mx-auto max-w-5xl text-center">
          <h1
            id="hello-title"
            className={`${enter} text-balance font-medium text-[clamp(2.6rem,6.3vw,5.5rem)] leading-[1] tracking-[-0.05em]`}
          >
            <Two text={content.headline} />
          </h1>
          <p
            className={`${enter} mx-auto mt-6 max-w-xl text-pretty text-lg text-muted-foreground leading-relaxed delay-100`}
          >
            {content.intro}
          </p>
          <div className={`${enter} mt-8 flex flex-wrap justify-center gap-3 delay-200`}>
            <Button asChild size="lg">
              <Link href={at(base, 'work')}>
                {words.seeWork}
                <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#contact">{words.contact}</a>
            </Button>
          </div>
        </div>
        <section aria-labelledby="trip-title" className={`${enter} mt-12 delay-300 lg:mt-16`}>
          <h2 id="trip-title" className="sr-only">
            {words.follow}
          </h2>
          <Trip content={content} />
        </section>
      </section>

      <Wall {...props} />
      <Crafts content={content} />

      <section aria-labelledby="work-title" className="border-border border-t">
        <div className={`${page} py-24 lg:py-36`}>
          <Rise className="mb-14 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 lg:mb-24">
            <div>
              <h2 id="work-title" className={`${title} max-w-2xl`}>
                <Two text={words.workTitle} />
              </h2>
              <p className="mt-5 max-w-md text-pretty text-lg text-muted-foreground">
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
          <Jobs {...props} />
        </div>
      </section>

      <Ship content={content} />

      <section aria-labelledby="tools-title" className="border-border border-t">
        <div className={`${page} grid gap-x-16 gap-y-12 py-24 lg:grid-cols-[1fr_1.6fr] lg:py-36`}>
          <div>
            <h2 id="tools-title" className={title}>
              <Two text={words.tools} />
            </h2>
            <p className="mt-5 max-w-xs text-pretty text-lg text-muted-foreground">
              {words.toolsAbout}
            </p>
          </div>
          <dl className="border-border border-t">
            {tools.map((group) => (
              <div
                key={group.name}
                className="grid gap-x-8 gap-y-2 border-border border-b py-7 sm:grid-cols-[10rem_1fr]"
              >
                <dt className="text-muted-foreground sm:pt-1.5">{group.name}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-x-7 gap-y-1 font-medium text-2xl tracking-[-0.025em] sm:text-3xl">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="border-border border-t">
        <Faq
          className={`${page} py-24 lg:py-36`}
          questions={content.about.questions}
          searchable={false}
          labels={{ title: words.questions, text: words.questionsAbout }}
        />
      </div>
      <div className="border-border border-t">
        <Hello
          email={content.email}
          links={content.links}
          words={words}
          className={`${page} py-24 lg:py-36`}
        />
      </div>
    </>
  );
}
