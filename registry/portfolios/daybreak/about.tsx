import { Faq } from '@/registry/blocks/faq';
import { Drift } from '../shared/drift';
import { Elsewhere } from '../shared/elsewhere';
import { Hello } from '../shared/hello';
import { History } from '../shared/history';
import { Photo } from '../shared/photo';
import { enter, Rise } from '../shared/rise';
import { page } from './home';
import type { DaybreakContent } from './types';

const heading = 'text-balance font-semibold text-3xl leading-tight tracking-tight sm:text-4xl';

export function About({ content }: { content: DaybreakContent }) {
  const { about, words } = content;
  return (
    <>
      <div className={page}>
        <header className="pt-12 sm:pt-20">
          <h1
            className={`${enter} max-w-5xl text-balance font-semibold text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.97] tracking-[-0.045em]`}
          >
            {about.headline}
          </h1>
          <div
            data-part="picture"
            className="mt-12 aspect-[4/3] overflow-hidden rounded-3xl bg-muted sm:aspect-[21/10] lg:mt-16"
          >
            <Drift className="size-full">
              <Photo photo={about.photo} first sizes="(min-width: 84rem) 80rem, 100vw" />
            </Drift>
          </div>
          <div className="mt-12 grid gap-8 text-pretty text-lg leading-relaxed md:grid-cols-3 lg:mt-16 lg:gap-12">
            {about.story.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </header>
        <section aria-labelledby="history-title" className="pt-24 lg:pt-32">
          <Rise>
            <h2 id="history-title" className={`${heading} mb-8`}>
              {words.history}
            </h2>
            <History items={content.history} />
          </Rise>
        </section>
        <section aria-labelledby="elsewhere-title" className="pt-24 lg:pt-32">
          <Rise>
            <h2 id="elsewhere-title" className={`${heading} mb-8`}>
              {words.elsewhere}
            </h2>
            <Elsewhere links={content.links} opens={words.opens} />
          </Rise>
        </section>
        <Faq
          className="pt-24 lg:pt-32"
          questions={about.questions}
          searchable={false}
          labels={{ title: words.questions, text: words.questionsAbout }}
        />
      </div>
      <Hello
        email={content.email}
        links={content.links}
        words={words}
        className={`${page} py-28 lg:py-36`}
      />
    </>
  );
}
