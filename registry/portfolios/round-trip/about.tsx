import { Faq } from '@/registry/blocks/faq';
import { Drift } from '../shared/drift';
import { Elsewhere } from '../shared/elsewhere';
import { Hello } from '../shared/hello';
import { History } from '../shared/history';
import { Photo } from '../shared/photo';
import { enter } from '../shared/rise';
import { page } from './header';
import type { RoundTripContent } from './types';

const heading = 'text-balance font-medium text-3xl leading-[1.08] tracking-[-0.035em] sm:text-4xl';
const row = `${page} grid gap-x-16 gap-y-8 py-20 lg:grid-cols-[1fr_1.6fr] lg:py-28`;

export function About({ content }: { content: RoundTripContent }) {
  const { about, words } = content;
  return (
    <>
      <div className={`${page} pt-14 pb-20 sm:pt-24 lg:pb-28`}>
        <h1
          className={`${enter} max-w-5xl text-balance font-medium text-[clamp(2.6rem,7vw,6rem)] leading-[0.98] tracking-[-0.05em]`}
        >
          {about.headline}
        </h1>
        <div
          data-part="picture"
          className="mt-12 aspect-[4/3] overflow-hidden rounded-3xl bg-muted sm:aspect-[21/10] lg:mt-16"
        >
          <Drift className="size-full">
            <Photo photo={about.photo} first sizes="(min-width: 80rem) 76rem, 100vw" />
          </Drift>
        </div>
        <div className="mt-12 grid gap-8 text-pretty text-lg leading-relaxed md:grid-cols-3 lg:mt-16 lg:gap-12">
          {about.story.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
      <section aria-labelledby="history-title" className="border-border border-t">
        <div className={row}>
          <h2 id="history-title" className={heading}>
            {words.history}
          </h2>
          <History items={content.history} />
        </div>
      </section>
      <section aria-labelledby="elsewhere-title" className="border-border border-t">
        <div className={row}>
          <h2 id="elsewhere-title" className={heading}>
            {words.elsewhere}
          </h2>
          <Elsewhere links={content.links} opens={words.opens} />
        </div>
      </section>
      <div className="border-border border-t">
        <Faq
          className={`${page} py-20 lg:py-28`}
          questions={about.questions}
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
