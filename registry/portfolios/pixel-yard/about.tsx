import { Faq } from '@/registry/blocks/faq';
import { Hello } from '../shared/hello';
import { History } from '../shared/history';
import { Photo } from '../shared/photo';
import { enter, Rise } from '../shared/rise';
import { page } from './header';
import { title } from './home';
import { Sprite } from './sprite';
import type { PixelYardContent } from './types';
import { World } from './world';

export function About({ content }: { content: PixelYardContent }) {
  const { about, people, words } = content;
  return (
    <>
      <div className={`${page} pt-14 sm:pt-20`}>
        <h1
          className={`${enter} max-w-4xl text-balance font-semibold text-5xl leading-[1] tracking-[-0.04em] sm:text-7xl`}
        >
          {about.headline}
        </h1>
        <div className="mt-12 grid items-start gap-x-16 gap-y-10 lg:mt-16 lg:grid-cols-2">
          <div data-part="picture" className="aspect-[4/3] overflow-hidden rounded-3xl">
            <Photo photo={content.desk} first sizes="(min-width: 64rem) 50vw, 100vw" />
          </div>
          <div className={`${enter} grid gap-5 text-pretty text-lg leading-relaxed delay-100`}>
            {about.story.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>

        <section aria-labelledby="people-title" className="pt-28 lg:pt-40">
          <Rise>
            <h2 id="people-title" className={title}>
              {words.people}
            </h2>
            <p className="mt-4 max-w-md text-pretty text-lg text-muted-foreground">
              {words.peopleAbout}
            </p>
          </Rise>
          <ul className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {people.map((person, index) => (
              <li key={person.id}>
                <Rise delay={index * 70}>
                  <Sprite
                    rows={person.picture}
                    label={person.name}
                    className="aspect-square w-full rounded-3xl"
                  />
                  <h3 className="mt-4 font-semibold text-xl tracking-tight">{person.name}</h3>
                  <p className="text-muted-foreground">
                    {person.job}, {person.city}
                  </p>
                  <p className="mt-3 text-pretty">{person.about}</p>
                </Rise>
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-16 max-w-2xl">
            <World people={people} label={words.globeLabel} hint={words.globeHint} />
          </div>
        </section>

        <section aria-labelledby="history-title" className="pt-28 lg:pt-40">
          <Rise className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
            <h2 id="history-title" className={title}>
              {words.history}
            </h2>
            <History items={content.history} />
          </Rise>
        </section>
      </div>
      <Faq
        className={`${page} pt-28 lg:pt-40`}
        questions={content.questions}
        searchable={false}
        labels={{ title: words.questions, text: words.questionsAbout }}
      />
      <Hello
        email={content.email}
        links={content.links}
        words={words}
        className={`${page} py-28 lg:py-40`}
      />
    </>
  );
}
