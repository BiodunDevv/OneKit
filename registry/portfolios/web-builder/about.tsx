import { History } from '../shared/history';
import { Photo } from '../shared/photo';
import { enter, Rise } from '../shared/rise';
import { Blocks, stepped } from './blocks';
import { page } from './header';
import { Hello } from './hello';
import { title } from './home';
import { Talk } from './talk';
import type { WebBuilderContent } from './types';

export function About({ content }: { content: WebBuilderContent }) {
  const { about, words } = content;
  return (
    <>
      <div className={`${page} pt-14 sm:pt-20`}>
        <h1
          className={`${enter} max-w-4xl text-balance font-semibold text-5xl leading-[1] tracking-[-0.04em] sm:text-7xl`}
        >
          {about.headline}
        </h1>
        <div className="mt-12 grid items-start gap-x-16 gap-y-10 lg:mt-16 lg:grid-cols-2">
          <div data-part="picture" style={stepped}>
            <Blocks className="aspect-[4/3]">
              <Photo photo={content.desk} first sizes="(min-width: 64rem) 50vw, 100vw" />
            </Blocks>
          </div>
          <div className={`${enter} grid gap-5 text-pretty text-lg leading-relaxed delay-100`}>
            {about.story.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>

        <section aria-labelledby="history-title" className="pt-28 lg:pt-40">
          <Rise className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
            <h2 id="history-title" className={title}>
              {words.history}
            </h2>
            <History items={content.history} />
          </Rise>
        </section>
      </div>
      <Talk content={content} className={`${page} pt-28 lg:pt-40`} />
      <Hello
        face={content.people[0]?.picture ?? []}
        email={content.email}
        links={content.links}
        words={words}
        className={`${page} py-28 lg:py-40`}
      />
    </>
  );
}
