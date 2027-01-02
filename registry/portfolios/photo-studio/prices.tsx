import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { enter, Rise } from '../shared/rise';
import { Develop } from './develop';
import { type PageProps, page, title } from './header';
import { Hello } from './hello';

export function Prices({ content }: PageProps) {
  const { days, packages, words } = content;
  return (
    <>
      <div className={`${page} pt-14 sm:pt-20`}>
        <h1
          className={`${enter} max-w-5xl text-balance font-semibold text-5xl leading-[0.95] tracking-[-0.045em] sm:text-8xl`}
        >
          {words.pricesTitle}
        </h1>
        <p
          className={`${enter} mt-6 max-w-lg text-pretty text-lg text-muted-foreground delay-100 sm:text-xl`}
        >
          {words.pricesAbout}
        </p>
        <ul className="mt-14 border-foreground border-t-2 lg:mt-24">
          {packages.map((item) => (
            <li
              key={item.id}
              className="grid gap-x-12 gap-y-6 border-border border-b py-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,3fr)] lg:py-14"
            >
              <div>
                <h2 className="font-semibold text-4xl tracking-[-0.035em] sm:text-5xl">
                  {item.name}
                </h2>
                <p className="mt-3 max-w-sm text-pretty text-lg text-muted-foreground">
                  {item.text}
                </p>
                <div aria-hidden="true" className="mt-7 grid w-max grid-cols-12 gap-1">
                  {Array.from({ length: 36 }, (_, frame) => (
                    <span
                      // biome-ignore lint/suspicious/noArrayIndexKey: the frames never change places
                      key={frame}
                      className={cn(
                        'h-3 w-4',
                        frame < item.keeps ? 'bg-primary' : 'bg-foreground/12',
                      )}
                    />
                  ))}
                </div>
                <p className="mt-3 text-sm">{words.keeps.replace('{count}', String(item.keeps))}</p>
              </div>
              <ul className="grid content-start gap-3 text-lg">
                {item.gets.map((line) => (
                  <li key={line} className="flex gap-3">
                    <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
                    {line}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col items-start justify-between gap-6 lg:items-end lg:text-end">
                <div>
                  <p className="font-semibold text-4xl tabular-nums tracking-[-0.035em]">
                    {item.price}
                  </p>
                  <p className="mt-1 text-muted-foreground">{item.time}</p>
                </div>
                <Button asChild size="lg" variant="outline">
                  <a href="#contact">
                    {words.choose}
                    <span className="sr-only">: {item.name}</span>
                  </a>
                </Button>
              </div>
            </li>
          ))}
        </ul>
        <section
          aria-labelledby="days-title"
          className="grid gap-x-16 gap-y-10 pt-28 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:pt-44"
        >
          <h2 id="days-title" className={`${title} lg:sticky lg:top-28 lg:self-start`}>
            {words.days}
          </h2>
          <ol className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {days.map((part) => (
              <li key={part.title}>
                <Rise>
                  <p className="font-semibold text-6xl tabular-nums tracking-[-0.05em]">
                    {part.at}
                  </p>
                  <h3 className="mt-4 font-semibold text-2xl tracking-tight">{part.title}</h3>
                  <p className="mt-2 max-w-sm text-pretty text-lg text-muted-foreground">
                    {part.text}
                  </p>
                </Rise>
              </li>
            ))}
          </ol>
        </section>
        <Develop content={content} className="pt-28 lg:pt-44" />
      </div>
      <Hello
        email={content.email}
        links={content.links}
        words={words}
        className={`${page} py-32 lg:py-48`}
      />
    </>
  );
}
