import { Elsewhere } from '../shared/elsewhere';
import { History } from '../shared/history';
import { enter, Rise } from '../shared/rise';
import { bigCut, Ruled } from './cut';
import { page, serif, title } from './header';
import { Hello } from './hello';
import { Scan } from './scan';
import type { SecureDevContent } from './types';

const row =
  'grid gap-x-16 gap-y-8 border-border border-t py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:py-24';

export function About({ content }: { content: SecureDevContent }) {
  const { about, words } = content;
  return (
    <>
      <div className={`${page} pt-14 sm:pt-20`}>
        <h1
          className={`${enter} ${serif} max-w-5xl text-balance text-5xl leading-[1.02] tracking-[-0.035em] sm:text-7xl lg:text-8xl`}
        >
          {about.headline}
        </h1>
        <div className="grid items-start gap-x-16 gap-y-10 py-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:py-24">
          <figure>
            <Scan name="print" className={`${bigCut} aspect-[5/6]`} />
            <figcaption className="mt-4 max-w-sm text-pretty text-muted-foreground">
              {about.print}
            </figcaption>
          </figure>
          <div className="grid gap-6 text-pretty text-xl leading-relaxed lg:sticky lg:top-28 lg:text-2xl">
            {about.story.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
        <section aria-labelledby="toolbox-title" className={row}>
          <h2 id="toolbox-title" className={title}>
            {words.toolbox}
          </h2>
          <Rise>
            <Ruled>
              <dl className="grid sm:grid-cols-2">
                {content.toolbox.map((group) => (
                  <div
                    key={group.id}
                    className="border-border p-6 not-last:border-b sm:p-8 sm:odd:border-e sm:nth-last-2:border-b-0"
                  >
                    <dt className="font-semibold text-lg">{group.title}</dt>
                    {group.items.map((item) => (
                      <dd key={item} className="mt-2 text-muted-foreground">
                        {item}
                      </dd>
                    ))}
                  </div>
                ))}
              </dl>
            </Ruled>
          </Rise>
        </section>
        <section aria-labelledby="history-title" className={row}>
          <h2 id="history-title" className={title}>
            {words.history}
          </h2>
          <Rise>
            <History items={content.history} />
          </Rise>
        </section>
        <section aria-labelledby="elsewhere-title" className={row}>
          <h2 id="elsewhere-title" className={title}>
            {words.elsewhere}
          </h2>
          <Rise>
            <Elsewhere links={content.links} opens={words.opens} />
          </Rise>
        </section>
      </div>
      <Hello
        email={content.email}
        links={content.links}
        words={words}
        className={`${page} pb-24 lg:pb-36`}
      />
    </>
  );
}
