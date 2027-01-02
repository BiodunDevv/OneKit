import { Elsewhere } from '../shared/elsewhere';
import { Rise } from '../shared/rise';
import { Cutout } from './cutout';
import { Hello } from './hello';
import { page } from './paths';
import type { CaseStudyContent } from './types';

const heading = 'text-balance font-semibold text-3xl leading-tight tracking-tight';
const row = 'grid gap-x-12 gap-y-8 pt-20 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:pt-28';

export function About({ content }: { content: CaseStudyContent }) {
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
            <Cutout
              className="aspect-[5/6] max-h-[36rem] w-full [&>*]:size-full [&>*]:object-cover"
              notch={<p className="flex h-9 items-end ps-2 font-medium">{about.place}</p>}
            >
              {about.portrait}
            </Cutout>
          ) : null}
        </header>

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

        <section aria-labelledby="tools-title">
          <Rise className={row}>
            <h2 id="tools-title" className={heading}>
              {words.tools}
            </h2>
            <dl className="grid gap-x-10 gap-y-8 border-border border-t pt-6 sm:grid-cols-2 xl:grid-cols-4">
              {content.tools.map((group) => (
                <div key={group.name}>
                  <dt className="font-semibold text-lg">{group.name}</dt>
                  {group.items.map((item) => (
                    <dd key={item} className="mt-2 text-muted-foreground">
                      {item}
                    </dd>
                  ))}
                </div>
              ))}
            </dl>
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
      </div>
      <Hello content={content} />
    </>
  );
}
