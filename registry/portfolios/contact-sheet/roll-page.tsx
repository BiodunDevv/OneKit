import { ArrowRight } from 'lucide-react';
import { Drift } from '../shared/drift';
import { Endless } from '../shared/endless';
import { Notes, Opening, Peek } from '../shared/overview';
import { focus, itemOf } from '../shared/paths';
import { enter, Rise } from '../shared/rise';
import { holes } from './film';
import { shotsOf, spot } from './frames';
import { galleryOf } from './gallery';
import { type PageProps, page, title } from './header';
import { Print } from './print';
import { Stand } from './stand';
import { LightTable } from './table';
import type { Roll } from './types';

function Part({ name, text }: { name: string; text: string[] }) {
  return (
    <Rise>
      <section className="grid gap-x-12 gap-y-5 lg:grid-cols-12">
        <h2 className={`${title} lg:col-span-5`}>{name}</h2>
        <div className="grid gap-5 text-pretty text-lg leading-relaxed sm:text-xl lg:col-span-6 lg:col-start-7">
          {text.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </section>
    </Rise>
  );
}

export function RollPage({ content, base, link: Link, item }: PageProps & { item: Roll }) {
  const { rolls, words } = content;
  const next = rolls[(rolls.indexOf(item) + 1) % rolls.length];
  const first = next?.frames[next.kept];
  const detail = galleryOf(item);
  const kept = item.frames[item.kept];
  const from = shotsOf(rolls).find((shot) => shot.roll === item)?.number ?? 1;
  return (
    <article>
      <header
        className={`${page} grid items-end gap-x-16 gap-y-8 pt-14 pb-12 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:pb-16`}
      >
        <h1
          className={`${enter} font-semibold text-6xl leading-[0.92] tracking-[-0.05em] sm:text-8xl lg:text-9xl`}
        >
          {item.name}
        </h1>
        <div className={`${enter} delay-100`}>
          <p className="text-pretty text-lg leading-relaxed">{item.about}</p>
          <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3">
            {[
              [words.kind, item.kind],
              [words.who, item.who],
              [words.year, item.year],
            ].map(([name, value]) => (
              <div key={name}>
                <dt className="text-muted-foreground text-sm">{name}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {kept ? (
        <Drift className="h-[56svh] min-h-80 bg-muted sm:h-[86svh]">
          <Print photo={kept.photo} first sizes="100vw" style={{ objectPosition: spot(kept.at) }} />
        </Drift>
      ) : null}

      <Opening detail={detail} className={`${page} pt-24 lg:pt-40`} />

      <div className={`${page} grid gap-y-24 pt-24 lg:gap-y-40 lg:pt-40`}>
        <div className="grid gap-y-20 lg:gap-y-28">
          {item.story.map((part) => (
            <Part key={part.title} name={part.title} text={part.text} />
          ))}
        </div>

        <section aria-labelledby="roll-title">
          <Rise className="mb-10 lg:mb-14">
            <h2 id="roll-title" className={title}>
              {words.roll}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">{words.rollAbout}</p>
          </Rise>
          <LightTable roll={item} from={from} words={words} />
        </section>
      </div>

      <section aria-labelledby="desk-title" className="pt-28 lg:pt-44">
        <div className={page}>
          <h2 id="desk-title" className={`${title} max-w-3xl`}>
            {detail.desk.title}
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-lg text-muted-foreground leading-relaxed">
            {detail.desk.text}
          </p>
        </div>
        <Stand>{detail.desk.view}</Stand>
        <Notes detail={detail} className={`${page} pt-4`} />
      </section>

      <section aria-labelledby="phones-title" className="pt-28 lg:pt-44">
        <div className={`${page} pb-12 lg:pb-16`}>
          <h2 id="phones-title" className={`${title} max-w-3xl`}>
            {detail.phones.title}
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-lg text-muted-foreground leading-relaxed">
            {detail.phones.text}
          </p>
        </div>
        <div className="bg-(--film) py-3 text-[clamp(10px,1.3vw,18px)]">
          <span aria-hidden="true" className={holes} />
          <Endless
            views={detail.phones.views}
            label={detail.phones.title}
            words={words}
            className="pt-10 sm:pt-14"
          />
          <span aria-hidden="true" className={holes} />
        </div>
      </section>

      <div className={`${page} grid gap-y-24 pt-24 lg:gap-y-40 lg:pt-40`}>
        <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-12 lg:gap-10">
          {item.prints.map((index, place) => {
            const frame = item.frames[index];
            return frame ? (
              <div
                key={frame.photo.src}
                data-part="picture"
                className={`overflow-hidden rounded-3xl bg-muted ${place ? 'aspect-[3/2] sm:col-span-7 sm:mt-32' : 'aspect-[4/5] sm:col-span-5'}`}
              >
                <Print
                  photo={frame.photo}
                  sizes="(min-width: 40rem) 58vw, 100vw"
                  style={{ objectPosition: spot(frame.at) }}
                />
              </div>
            ) : null;
          })}
        </div>

        <Part name={item.after.title} text={item.after.text} />
      </div>

      {next && next !== item ? (
        <nav aria-label={words.next} className={`${page} mt-28 lg:mt-44`}>
          <Link
            href={itemOf(base, 'work', next.slug)}
            className={`${focus} group flex items-center justify-between gap-8 border-border border-t py-14 sm:py-24`}
          >
            <span>
              <span className="block text-muted-foreground">{words.next}</span>
              <span className="mt-3 block font-semibold text-5xl tracking-[-0.045em] sm:text-8xl">
                {next.name}
              </span>
            </span>
            <ArrowRight
              aria-hidden="true"
              className="size-9 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 motion-reduce:transition-none sm:size-14 rtl:rotate-180"
            />
          </Link>
          {first ? (
            <Peek className="mt-0 mb-16 sm:mb-24">
              <Print
                photo={{ ...first.photo, about: '' }}
                sizes="90vw"
                style={{ objectPosition: spot(first.at) }}
              />
            </Peek>
          ) : null}
        </nav>
      ) : null}
    </article>
  );
}
