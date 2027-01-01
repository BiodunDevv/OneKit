import { Hello } from '../shared/hello';
import { History } from '../shared/history';
import { itemOf } from '../shared/paths';
import { enter, Rise } from '../shared/rise';
import { spot } from './frames';
import { type PageProps, page, title } from './header';
import { Print } from './print';

export function About({ content, base, link: Link }: PageProps) {
  const { about, people, rolls, words } = content;
  return (
    <>
      <div className={`${page} pt-14 sm:pt-20`}>
        <h1
          className={`${enter} max-w-5xl text-balance font-semibold text-5xl leading-[0.95] tracking-[-0.045em] sm:text-8xl`}
        >
          {about.headline}
        </h1>
        <div className="mt-12 grid items-end gap-x-16 gap-y-10 lg:mt-20 lg:grid-cols-12">
          <div
            data-part="picture"
            className="aspect-[4/3] overflow-hidden rounded-3xl bg-muted lg:col-span-7"
          >
            <Print photo={about.photo} first sizes="(min-width: 64rem) 58vw, 100vw" />
          </div>
          <div
            className={`${enter} grid gap-5 text-pretty text-lg leading-relaxed delay-100 sm:text-xl lg:col-span-5`}
          >
            {about.story.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>

        <section aria-labelledby="people-title" className="pt-32 lg:pt-48">
          <Rise>
            <h2 id="people-title" className={title}>
              {words.people}
            </h2>
            <p className="mt-4 max-w-md text-pretty text-lg text-muted-foreground">
              {words.peopleAbout}
            </p>
          </Rise>
          <ul className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-3 lg:gap-x-10">
            {people.map((person, index) => {
              const roll = rolls.find((item) => item.slug === person.roll);
              const frame = roll?.frames[person.frame];
              return (
                <li key={person.name} className={index === 1 ? 'md:mt-20' : undefined}>
                  <Rise delay={index * 80}>
                    {frame ? (
                      <div
                        data-part="picture"
                        className="aspect-[4/5] overflow-hidden rounded-3xl bg-muted max-md:aspect-[3/2]"
                      >
                        <Print
                          photo={frame.photo}
                          sizes="(min-width: 48rem) 33vw, 100vw"
                          style={{ objectPosition: spot(frame.at) }}
                        />
                      </div>
                    ) : null}
                    <h3 className="mt-5 font-semibold text-2xl tracking-tight">{person.name}</h3>
                    <p className="text-muted-foreground">{person.job}</p>
                    <p className="mt-3 text-pretty text-lg">{person.about}</p>
                    {roll ? (
                      <Link
                        href={itemOf(base, 'work', roll.slug)}
                        className="mt-2 inline-flex min-h-11 items-center rounded-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
                      >
                        {words.favourite.replace('{roll}', roll.name)}
                      </Link>
                    ) : null}
                  </Rise>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="history-title" className="pt-32 lg:pt-48">
          <Rise className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
            <h2 id="history-title" className={title}>
              {words.history}
            </h2>
            <History items={content.history} />
          </Rise>
        </section>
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
