import { Drift } from '../shared/drift';
import { Elsewhere } from '../shared/elsewhere';
import { Hello } from '../shared/hello';
import { History } from '../shared/history';
import { Photo } from '../shared/photo';
import { enter, Rise } from '../shared/rise';
import { page } from './header';
import type { FiftyTwoContent } from './types';

const heading = 'text-balance font-semibold text-3xl tracking-[-0.03em] sm:text-4xl';
const row = 'grid gap-x-16 gap-y-8 pt-24 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:pt-32';

export function About({ content }: { content: FiftyTwoContent }) {
  const { about, words } = content;
  return (
    <>
      <div className={`${page} pt-12 sm:pt-16`}>
        <h1
          className={`${enter} max-w-5xl text-balance font-semibold text-4xl leading-[1] tracking-[-0.04em] sm:text-7xl`}
        >
          {about.headline}
        </h1>
        <div className="mt-12 grid items-start gap-x-16 gap-y-10 lg:grid-cols-2">
          <div data-part="picture" className="overflow-hidden rounded-[2rem]">
            <Drift className="aspect-[4/3]">
              <Photo photo={about.photo} first sizes="(min-width: 64rem) 50vw, 100vw" />
            </Drift>
          </div>
          <div className="grid gap-5 text-pretty text-lg leading-relaxed">
            {about.story.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
        <section aria-labelledby="rules-title">
          <Rise className={row}>
            <h2 id="rules-title" className={heading}>
              {words.rules}
            </h2>
            <ol className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {about.rules.map((rule) => (
                <li key={rule.title}>
                  <h3 className="font-semibold text-xl tracking-tight">{rule.title}</h3>
                  <p className="mt-2 text-pretty text-lg text-muted-foreground">{rule.text}</p>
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
            <History items={content.history} />
          </Rise>
        </section>
        <section aria-labelledby="elsewhere-title">
          <Rise className={row}>
            <h2 id="elsewhere-title" className={heading}>
              {words.elsewhere}
            </h2>
            <Elsewhere links={content.links} opens={words.opens} />
          </Rise>
        </section>
      </div>
      <Hello
        email={content.email}
        links={content.links}
        words={words}
        className={`${page} py-24 lg:py-36`}
      />
    </>
  );
}
