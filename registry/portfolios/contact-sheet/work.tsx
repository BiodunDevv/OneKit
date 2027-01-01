import { ArrowRight } from 'lucide-react';
import { itemOf } from '../shared/paths';
import { enter, Rise } from '../shared/rise';
import { Film, Pencil } from './film';
import { shotsOf } from './frames';
import { type PageProps, page } from './header';

export function Work({ content, base, link: Link }: PageProps) {
  const { rolls, words } = content;
  const shots = shotsOf(rolls);
  return (
    <div className={`${page} pt-14 pb-32 sm:pt-20 lg:pb-48`}>
      <h1
        className={`${enter} max-w-4xl text-balance font-semibold text-5xl leading-[0.96] tracking-[-0.045em] sm:text-7xl lg:text-8xl`}
      >
        {words.workTitle}
      </h1>
      <ul className="mt-16 grid gap-y-16 lg:mt-24 lg:gap-y-24">
        {rolls.map((roll, index) => (
          <li key={roll.slug}>
            <Rise delay={index ? 0 : 100} className="group relative">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
                <h2 className="font-semibold text-3xl tracking-[-0.03em] sm:text-4xl">
                  <Link
                    href={itemOf(base, 'work', roll.slug)}
                    className="inline-flex items-center gap-3 outline-none after:absolute after:-inset-2 after:z-20 after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:outline-ring"
                  >
                    {roll.name}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 motion-reduce:transition-none rtl:rotate-180"
                    />
                  </Link>
                </h2>
                <p className="text-muted-foreground">
                  {roll.kind}, {roll.year}
                </p>
              </div>
              <ul className="grid grid-cols-3 gap-y-2 lg:grid-cols-9">
                {shots
                  .filter((shot) => shot.roll === roll)
                  .map((shot, place) => (
                    <li key={shot.number} className={shot.kept ? 'relative z-10' : undefined}>
                      <Film
                        frame={shot}
                        number={shot.number}
                        first={!index}
                        delay={place * 70}
                        sizes="(min-width: 64rem) 11vw, 33vw"
                      />
                      {shot.kept ? <Pencil delay={900} /> : null}
                    </li>
                  ))}
              </ul>
            </Rise>
          </li>
        ))}
      </ul>
    </div>
  );
}
