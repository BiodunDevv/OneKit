import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/registry/ui/button';
import { at, itemOf } from '../shared/paths';
import { enter, Rise } from '../shared/rise';
import { Count } from './count';
import { bigCut, CutCard, cutButton, Ruled } from './cut';
import { Glyph } from './glyph';
import { type PageProps, page, serif, Two } from './header';
import { Hello } from './hello';
import { Report } from './report';
import { Rising } from './rising';
import { Sayings } from './sayings';
import { Scan } from './scan';
import { Secrets } from './secrets';
import { Wall } from './wall';
import { Waves } from './waves';

export function Home(props: PageProps) {
  const { content, base, link: Link } = props;
  const { crafts, facts, gaps, offers, places, projects, words } = content;
  const first = projects[0];
  return (
    <>
      <div className="relative isolate overflow-clip">
        <Waves className="h-[min(100%,64rem)]" />
        <section aria-labelledby="hello-title" className={`${page} pt-16 text-center sm:pt-24`}>
          <h1
            id="hello-title"
            className={`${enter} ${serif} mx-auto max-w-4xl text-balance text-[clamp(2.7rem,6.6vw,5.6rem)] leading-[1.02] tracking-[-0.035em]`}
          >
            <Two text={content.headline} />
          </h1>
          <p
            className={`${enter} mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed delay-100`}
          >
            {content.intro}
          </p>
          <div className={`${enter} mt-8 flex flex-wrap justify-center gap-3 delay-200`}>
            <Button
              asChild
              size="lg"
              className={`${cutButton} bg-foreground text-background hover:bg-foreground/85`}
            >
              <Link href={at(base, 'work')}>{words.seeWork}</Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="rounded-none">
              <a href="#contact">{words.contact}</a>
            </Button>
          </div>
          <div
            className={`${enter} mt-14 text-start delay-300 duration-[1200ms] motion-safe:starting:translate-y-32 lg:mt-20`}
          >
            <Report content={content} />
          </div>
        </section>
        <section aria-label={words.placesAbout} className={`${page} pt-14 pb-20 lg:pt-20`}>
          <Rise>
            <Ruled className="grid bg-background lg:grid-cols-[14rem_1fr]">
              <p className="border-border p-5 text-muted-foreground max-lg:border-b lg:border-e">
                {words.placesAbout}
              </p>
              <ul
                className={`${serif} flex flex-wrap items-center gap-x-10 gap-y-2 p-5 text-xl lg:justify-around`}
              >
                {places.map((place) => (
                  <li key={place}>{place}</li>
                ))}
              </ul>
            </Ruled>
          </Rise>
        </section>
      </div>

      <Wall {...props} />

      <section aria-labelledby="crafts-title" className={`${page} py-20 lg:py-28`}>
        <Rising id="crafts-title" text={words.crafts} className="max-w-2xl" />
        <p className="mt-4 max-w-md text-pretty text-lg text-muted-foreground">
          {words.craftsAbout}
        </p>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {crafts.map((craft, index) => (
            <li key={craft.id}>
              <Rise delay={index * 90} className="h-full">
                <CutCard className="flex flex-col p-6 sm:p-7">
                  <h3 className="border-border border-b pb-5 font-semibold text-lg tracking-tight">
                    {craft.title}
                  </h3>
                  <Glyph name={craft.glyph} className="mx-auto my-12 w-44 max-w-full" />
                  <p className="text-pretty border-border border-t pt-5 text-muted-foreground">
                    {craft.text}
                  </p>
                </CutCard>
              </Rise>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="gaps-title"
        className={`${page} grid items-center gap-x-16 gap-y-12 py-20 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:py-28`}
      >
        <div>
          <p className="text-muted-foreground">{words.gapsLabel}</p>
          <Rising id="gaps-title" text={words.gaps} className="mt-4 max-w-xl" />
          <dl className="mt-10">
            {gaps.map((gap, index) => (
              <Rise
                key={gap.title}
                delay={index * 70}
                className="grid gap-x-8 gap-y-1 border-border border-t py-6 sm:grid-cols-[12rem_1fr]"
              >
                <dt className="font-semibold">{gap.title}</dt>
                <dd className="text-pretty text-muted-foreground">{gap.text}</dd>
              </Rise>
            ))}
          </dl>
        </div>
        <Scan name="ajar" className={`${bigCut} aspect-[5/6]`} />
      </section>

      <section aria-labelledby="sayings-title" className={`${page} py-20 lg:py-28`}>
        <Rise>
          <Sayings content={content} />
        </Rise>
      </section>

      <section
        aria-labelledby="facts-title"
        className={`${page} grid items-start gap-x-16 gap-y-10 py-20 lg:grid-cols-2 lg:py-28`}
      >
        <div className="lg:sticky lg:top-28">
          <Rising id="facts-title" text={words.facts} />
          <p className="mt-4 max-w-sm text-pretty text-lg text-muted-foreground">
            {words.factsAbout}
          </p>
        </div>
        <Ruled>
          <ul>
            {facts.map((fact) => (
              <li key={fact.id} className="border-border p-6 not-last:border-b sm:p-9">
                <Rise>
                  <p className={`${serif} text-6xl tracking-[-0.04em] sm:text-7xl`}>
                    <Count to={fact.value} />{' '}
                    <span className="text-3xl tracking-tight">{fact.unit}</span>
                  </p>
                  <p className="mt-3 max-w-sm text-pretty text-muted-foreground">{fact.text}</p>
                </Rise>
              </li>
            ))}
          </ul>
        </Ruled>
      </section>

      {first ? (
        <section aria-label={first.name} className={`${page} py-10`}>
          <Rise>
            <Ruled className="grid items-center lg:grid-cols-[1.5fr_1fr]">
              <p
                className={`${serif} text-balance p-6 text-3xl leading-[1.15] tracking-[-0.025em] sm:p-10 sm:text-[2.6rem]`}
              >
                <span className="font-bold font-sans tracking-[-0.04em]">{first.who}.</span>{' '}
                {first.line}
              </p>
              <div className="border-border p-6 max-lg:border-t sm:p-10 lg:border-s">
                <p className="max-w-sm text-pretty text-muted-foreground">{first.about}</p>
                <Button asChild variant="outline" className={`${cutButton} mt-6`}>
                  <Link href={itemOf(base, 'work', first.slug)}>{words.read}</Link>
                </Button>
              </div>
            </Ruled>
          </Rise>
        </section>
      ) : null}

      <section aria-labelledby="offers-title" className={`${page} py-20 lg:py-28`}>
        <Rising id="offers-title" text={words.offers} />
        <p className="mt-4 max-w-md text-pretty text-lg text-muted-foreground">
          {words.offersAbout}
        </p>
        <ul className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
          {offers.map((offer, index) => (
            <li key={offer.id}>
              <Rise delay={index * 90} className="h-full">
                <CutCard strong={offer.best} className="flex flex-col p-6 sm:p-7">
                  <div className="flex min-h-7 flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-semibold text-lg tracking-tight">{offer.name}</h3>
                    {offer.best ? (
                      <p className="bg-primary px-2 py-0.5 font-medium text-primary-foreground text-xs">
                        {words.best}
                      </p>
                    ) : null}
                  </div>
                  <p className="mt-2 text-pretty text-muted-foreground">{offer.text}</p>
                  <p className={`${serif} mt-8 text-5xl tracking-[-0.03em]`}>{offer.price}</p>
                  <p className="mt-2 text-muted-foreground text-sm">{offer.time}</p>
                  <ul
                    aria-label={words.gets}
                    className="mt-7 mb-9 grid gap-3 border-border border-t pt-7"
                  >
                    {offer.gets.map((get) => (
                      <li key={get} className="flex gap-3">
                        <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
                        {get}
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    size="lg"
                    variant={offer.best ? 'primary' : 'outline'}
                    className={`${cutButton} mt-auto w-full`}
                  >
                    <a href="#contact">
                      {words.choose}
                      <span className="sr-only">: {offer.name}</span>
                      <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
                    </a>
                  </Button>
                </CutCard>
              </Rise>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="questions-title" className={`${page} py-20 lg:py-28`}>
        <Rise>
          <Secrets content={content} />
        </Rise>
      </section>

      <div className="relative isolate">
        <Waves from="below" />
        <Rise>
          <Hello
            email={content.email}
            links={content.links}
            words={words}
            className={`${page} py-20 lg:py-32`}
          />
        </Rise>
      </div>
    </>
  );
}
