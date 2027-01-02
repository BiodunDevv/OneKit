'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/registry/ui/button';
import { Field, type HelloProps, Sent, useNote, Ways } from '../shared/note';
import { Rise } from '../shared/rise';

const punched =
  '[mask:radial-gradient(circle_0.55rem_at_50%_1.6rem,transparent_calc(100%-0.5px),black)_0_0/3.25rem_100%_round_no-repeat]';

const weekOf = (date: Date) => {
  const day = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  day.setUTCDate(day.getUTCDate() + 4 - (day.getUTCDay() || 7));
  const first = Date.UTC(day.getUTCFullYear(), 0, 1);
  return Math.min(52, Math.ceil(((day.getTime() - first) / 86_400_000 + 1) / 7));
};

export function Hello({
  email,
  links,
  words,
  className,
}: HelloProps & { words: HelloProps['words'] & { week: string } }) {
  const ask = useNote({ email, words });
  const [week, setWeek] = useState<number>();
  useEffect(() => setWeek(weekOf(new Date())), []);
  return (
    <section id="contact" aria-labelledby="ask-title" className={`scroll-mt-20 ${className ?? ''}`}>
      <Rise>
        <div className="drop-shadow-foreground/12 drop-shadow-xl dark:drop-shadow-black/50">
          <div className={`${punched} grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]`}>
            <div className="flex flex-col justify-between gap-10 rounded-t-3xl bg-primary px-6 pt-16 pb-8 text-primary-foreground sm:px-10 sm:pb-10 lg:rounded-s-3xl lg:rounded-e-none">
              <div>
                <h2
                  id="ask-title"
                  className="text-balance font-semibold text-4xl leading-[1.02] tracking-[-0.035em] sm:text-5xl"
                >
                  {words.ask}
                </h2>
                <p className="mt-4 max-w-sm text-pretty text-lg">{words.askAbout}</p>
              </div>
              <p className="min-h-[1em] font-semibold text-[clamp(7rem,19vw,16rem)] tabular-nums leading-[0.78] tracking-[-0.08em]">
                {week ? (
                  <>
                    <span className="sr-only">{words.week.replace('{week}', `${week}`)}</span>
                    <span aria-hidden="true">{`${week}`.padStart(2, '0')}</span>
                  </>
                ) : null}
              </p>
            </div>
            <div className="rounded-b-3xl bg-card px-6 pt-16 pb-8 text-card-foreground sm:px-12 sm:pb-10 max-lg:pt-10 lg:rounded-s-none lg:rounded-e-3xl">
              {ask.sent ? (
                <Sent ask={ask} words={words} className="min-h-80 justify-center" />
              ) : (
                <form
                  ref={ask.form}
                  noValidate
                  onSubmit={ask.submit}
                  aria-labelledby="ask-title"
                  className="grid gap-6"
                >
                  {(['name', 'email', 'message'] as const).map((name) => (
                    <Field
                      key={name}
                      ask={ask}
                      name={name}
                      rows={3}
                      className="grid gap-x-6 sm:grid-cols-[7rem_minmax(0,1fr)] [&>p]:sm:col-start-2"
                      labelClassName="pt-2.5 text-base text-muted-foreground"
                      inputClassName="text-xl"
                    />
                  ))}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
                    <Button type="submit" size="lg">
                      {words.write}
                    </Button>
                    <Ways email={email} links={links} words={words} />
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </Rise>
    </section>
  );
}
