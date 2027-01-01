import { Faq } from '@/registry/blocks/faq';

import { Elsewhere } from '../shared/elsewhere';
import { Rise } from '../shared/rise';
import { Hello } from './hello';
import { page } from './paths';
import type { ConsoleContent } from './types';

const heading = 'text-balance font-semibold text-3xl leading-tight tracking-tight';
const row = 'grid gap-x-12 gap-y-8 pt-20 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:pt-28';

export function About({ content }: { content: ConsoleContent }) {
  const { about, history, links, words } = content;
  return (
    <>
      <div className={page}>
        <header className="grid items-end gap-x-16 gap-y-10 pt-14 sm:pt-20 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
          <div>
            <p className="font-medium text-muted-foreground">{words.about}</p>
            <h1 className="mt-4 text-balance font-semibold text-4xl leading-[1.02] tracking-tight sm:text-6xl">
              {about.headline}
            </h1>
            <div className="mt-10 grid gap-x-12 gap-y-5 border-border border-t pt-8 text-pretty text-lg leading-relaxed md:grid-cols-2">
              {about.story.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>
          {about.portrait ? (
            <figure>
              <div
                data-part="picture"
                className="aspect-[5/6] w-full max-w-md overflow-hidden rounded-3xl bg-muted [&>*]:size-full [&>*]:object-cover"
              >
                {about.portrait}
              </div>
              <figcaption className="mt-3 font-medium">{about.place}</figcaption>
            </figure>
          ) : null}
        </header>

        <section aria-labelledby="rules-title">
          <Rise className={row}>
            <h2 id="rules-title" className={heading}>
              {words.rules}
            </h2>
            <ol className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {about.rules.map((way) => (
                <li key={way.title}>
                  <h3 className="font-semibold text-xl tracking-tight">{way.title}</h3>
                  <p className="mt-2 text-pretty text-lg text-muted-foreground">{way.text}</p>
                </li>
              ))}
            </ol>
          </Rise>
        </section>

        <section aria-labelledby="history-title">
          <Rise className={row}>
            <h2 id="history-title" className={heading}>
              {words.history}
            </h2>
            <ol className="border-border border-t">
              {history.map((item) => (
                <li
                  key={`${item.years}${item.place}`}
                  className="grid gap-x-8 gap-y-1 border-border border-b py-6 sm:grid-cols-[9rem_1fr]"
                >
                  <p className="text-muted-foreground tabular-nums sm:pt-0.5">{item.years}</p>
                  <div>
                    <h3 className="font-semibold text-xl tracking-tight">
                      {item.role}, {item.place}
                    </h3>
                    <p className="mt-1 max-w-prose text-pretty text-muted-foreground">
                      {item.about}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Rise>
        </section>

        <section aria-labelledby="elsewhere-title">
          <Rise className={row}>
            <h2 id="elsewhere-title" className={heading}>
              {words.elsewhere}
            </h2>
            <Elsewhere links={links} opens={words.opens} />
          </Rise>
        </section>

        <Faq
          className="pt-20 lg:pt-28"
          questions={about.questions}
          searchable={false}
          labels={{ title: words.questions, text: words.questionsAbout }}
        />
      </div>
      <Hello content={content} />
    </>
  );
}
