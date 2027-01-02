import { enter } from '../shared/rise';
import { page, Two, title } from './header';
import { Hello } from './hello';
import { Requests } from './requests';
import { Ship } from './ship';
import { Timing } from './timing';
import type { FullStackContent } from './types';

export function Stack({ content }: { content: FullStackContent }) {
  const { tools, words } = content;
  return (
    <>
      <header className={`${page} pt-14 sm:pt-24`}>
        <h1
          className={`${enter} max-w-5xl text-balance font-medium text-[clamp(2.6rem,7vw,6rem)] leading-[0.98] tracking-[-0.05em]`}
        >
          <Two text={words.stackTitle} />
        </h1>
        <p className={`${enter} mt-6 max-w-lg text-pretty text-lg text-muted-foreground delay-100`}>
          {words.stackAbout}
        </p>
      </header>
      <section aria-labelledby="timing-title" className={`${page} py-20 lg:py-32`}>
        <h2 id="timing-title" className={`${title} mb-10 lg:mb-16`}>
          <Two text={words.timing} />
        </h2>
        <Timing content={content} />
      </section>
      <section aria-labelledby="tools-title" className="border-border border-t">
        <div className={`${page} py-20 lg:py-32`}>
          <h2 id="tools-title" className={title}>
            <Two text={words.tools} />
          </h2>
          <p className="mt-5 max-w-md text-pretty text-lg text-muted-foreground">
            {words.toolsAbout}
          </p>
          <dl className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {tools.map((group) => (
              <div key={group.name} className="border-foreground border-t-2 pt-5">
                <dt className="text-muted-foreground">{group.name}</dt>
                <dd className="mt-4">
                  <ul className="grid gap-2 font-medium text-xl tracking-[-0.02em]">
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
      <Ship content={content} />
      <div className="border-border border-t">
        <Requests content={content} className={`${page} py-20 lg:py-32`} />
      </div>
      <div className="border-border border-t">
        <Hello
          name={content.name.split(' ')[0] ?? ''}
          email={content.email}
          links={content.links}
          words={words}
          className={`${page} py-24 lg:py-36`}
        />
      </div>
    </>
  );
}
