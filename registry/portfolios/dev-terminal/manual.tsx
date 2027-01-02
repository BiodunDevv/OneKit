import { enter } from '../shared/rise';
import { Hello } from './hello';
import { Man } from './man';
import { page } from './paths';
import type { DevTerminalContent } from './types';

const row =
  'grid gap-x-12 gap-y-4 border-border border-t py-10 lg:grid-cols-[14rem_minmax(0,1fr)] lg:py-14';
const label = 'font-mono text-muted-foreground lg:sticky lg:top-24 lg:self-start';

export function Manual({ content }: { content: DevTerminalContent }) {
  const { about, manual, words } = content;
  return (
    <>
      <div className={page}>
        <p className={`${enter} pt-14 font-mono text-muted-foreground sm:pt-20`}>{manual.title}</p>
        <h1
          className={`${enter} mt-4 mb-14 max-w-4xl text-balance font-semibold text-4xl leading-[1.02] tracking-tight delay-75 sm:text-7xl lg:mb-20`}
        >
          {manual.headline}
        </h1>
        <section aria-labelledby="use-title" className={row}>
          <h2 id="use-title" className={label}>
            {manual.labels.use}
          </h2>
          <pre className="whitespace-pre-wrap font-mono text-lg leading-loose sm:text-2xl">
            {manual.use.join('\n')}
          </pre>
        </section>
        <section aria-labelledby="options-title" className={row}>
          <h2 id="options-title" className={label}>
            {manual.labels.options}
          </h2>
          <dl>
            {manual.options.map((item) => (
              <div
                key={item.flag}
                className="group grid gap-x-8 gap-y-2 border-border py-6 not-first:border-t sm:grid-cols-[14rem_1fr]"
              >
                <dt className="font-mono font-semibold text-lg">
                  <span className="bg-[linear-gradient(var(--primary),var(--primary))] bg-[length:0%_2px] bg-[position:0_100%] bg-no-repeat pb-1 transition-[background-size] duration-300 group-hover:bg-[length:100%_2px] motion-reduce:transition-none">
                    {item.flag}
                  </span>
                </dt>
                <dd className="max-w-prose text-pretty text-lg text-muted-foreground">
                  {item.text}
                </dd>
              </div>
            ))}
          </dl>
        </section>
        <section aria-labelledby="rules-title" className={row}>
          <h2 id="rules-title" className={label}>
            {words.rules}
          </h2>
          <ol className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {about.rules.map((rule) => (
              <li key={rule.title}>
                <h3 className="font-semibold text-2xl tracking-tight">{rule.title}</h3>
                <p className="mt-2 text-pretty text-lg text-muted-foreground">{rule.text}</p>
              </li>
            ))}
          </ol>
        </section>
        <section aria-labelledby="codes-title" className={row}>
          <h2 id="codes-title" className={label}>
            {manual.labels.codes}
          </h2>
          <dl className="grid gap-5 font-mono sm:text-lg">
            {manual.codes.map((item) => (
              <div key={item.code} className="flex gap-8">
                <dt className="w-10 shrink-0 font-semibold">{item.code}</dt>
                <dd className="text-pretty">{item.text}</dd>
              </div>
            ))}
          </dl>
        </section>
        <Man content={content} className="border-border border-t pt-16 lg:pt-24" />
      </div>
      <Hello content={content} />
    </>
  );
}
