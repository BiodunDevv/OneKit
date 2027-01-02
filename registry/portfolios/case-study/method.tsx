import { enter, Rise } from '../shared/rise';
import { Corrections } from './corrections';
import { Edit } from './edit';
import { Hello } from './hello';
import { page } from './paths';
import type { CaseStudyContent } from './types';

export function Method({ content }: { content: CaseStudyContent }) {
  const { about, method, words } = content;
  return (
    <>
      <header className={`${page} pt-14 sm:pt-20`}>
        <h1
          className={`${enter} max-w-4xl text-balance font-semibold text-4xl leading-[1.02] tracking-tight sm:text-7xl`}
        >
          {method.headline}
        </h1>
        <p className={`${enter} mt-6 max-w-xl text-pretty text-lg text-muted-foreground delay-100`}>
          {method.intro}
        </p>
      </header>
      <Edit content={content} />
      <section aria-labelledby="ways-title" className={page}>
        <h2 id="ways-title" className="font-semibold text-3xl tracking-tight sm:text-5xl">
          {words.ways}
        </h2>
        <ol className="mt-10 lg:mt-14">
          {about.ways.map((way) => (
            <li key={way.title} className="border-border border-t py-8 lg:py-12">
              <Rise className="grid gap-x-16 gap-y-3 lg:grid-cols-2">
                <h3 className="text-balance font-semibold text-3xl tracking-tight sm:text-4xl">
                  {way.title}
                </h3>
                <p className="max-w-prose text-pretty text-lg text-muted-foreground">{way.text}</p>
              </Rise>
            </li>
          ))}
        </ol>
      </section>
      <Corrections content={content} className={`${page} pt-20 lg:pt-28`} />
      <Hello content={content} />
    </>
  );
}
