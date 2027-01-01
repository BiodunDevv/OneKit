import { Faq } from '@/registry/blocks/faq';
import { Hello } from '../shared/hello';
import { Rise } from '../shared/rise';
import { Apps } from './apps';
import { page } from './header';
import { Hero, type PageProps } from './hero';
import { Offers } from './offers';
import { Year } from './year';

export function Home({ content, base, link }: PageProps) {
  const { words } = content;
  return (
    <>
      <Hero content={content} base={base} link={link} />
      <section aria-labelledby="apps-title" className={`${page} pt-24 lg:pt-36`}>
        <Rise className="max-lg:mb-12">
          <h2
            id="apps-title"
            className="max-w-3xl text-balance font-semibold text-4xl leading-[1] tracking-[-0.04em] sm:text-7xl"
          >
            {words.appsTitle}
          </h2>
          <p className="mt-5 max-w-md text-pretty text-lg text-muted-foreground">
            {words.appsAbout}
          </p>
        </Rise>
        <Apps content={content} base={base} link={link} />
      </section>
      <section aria-labelledby="week-title" className={`${page} pt-24 lg:pt-36`}>
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="week-title" className="font-semibold text-4xl tracking-[-0.03em] sm:text-6xl">
              {words.weekTitle}
            </h2>
            <p className="mt-4 max-w-md text-pretty text-lg text-muted-foreground">
              {words.weekAbout}
            </p>
          </div>
          <ol className="border-border border-t">
            {content.week.map((part) => (
              <li key={part.day} className="border-border border-b">
                <Rise>
                  <div className="grid gap-x-8 gap-y-3 py-7 sm:grid-cols-[8rem_minmax(0,1fr)_auto]">
                    <p className="text-muted-foreground">{part.day}</p>
                    <div>
                      <h3 className="font-semibold text-2xl tracking-tight">{part.title}</h3>
                      <p className="mt-2 max-w-lg text-pretty text-muted-foreground">{part.text}</p>
                    </div>
                    <p className="justify-self-start rounded-full bg-muted px-3.5 py-1.5 text-sm sm:self-start">
                      {part.tool}
                    </p>
                  </div>
                </Rise>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section aria-labelledby="year-title" className="pt-24 lg:pt-36">
        <Year content={content} base={base} link={link} />
      </section>
      <section
        id="work-with-me"
        aria-labelledby="offers-title"
        className={`${page} scroll-mt-8 pt-24 lg:pt-36`}
      >
        <Offers content={content} />
      </section>
      <Faq
        className={`${page} pt-24 lg:pt-36`}
        questions={content.questions}
        searchable={false}
        labels={{ title: words.questions, text: words.questionsAbout }}
      />
      <Hello
        email={content.email}
        links={content.links}
        words={words}
        className={`${page} py-24 lg:py-36`}
      />
    </>
  );
}
