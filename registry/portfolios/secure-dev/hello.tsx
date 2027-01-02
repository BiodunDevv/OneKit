'use client';

import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { Field, type HelloProps, Sent, useNote, Ways } from '../shared/note';
import { cutButton, Ruled } from './cut';
import { title } from './header';

const pins = [20, 30, 24];

function Lock({ set }: { set: number }) {
  const open = set === 3;
  return (
    <svg
      viewBox="0 0 120 150"
      aria-hidden="true"
      className="h-auto w-full max-w-60 overflow-visible"
    >
      <path
        d="M30 68V42a30 30 0 0 1 60 0v26"
        style={{
          transformOrigin: '90px 68px',
          transform: open ? 'translateY(-14px) rotate(16deg)' : undefined,
        }}
        className="fill-none stroke-[9] stroke-foreground transition-transform duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)] motion-reduce:transition-none"
      />
      <path d="M8 66h92l12 12v66H20L8 132z" className="fill-foreground" />
      {pins.map((height, pin) => {
        const up = set > pin;
        return (
          <g key={height} transform={`translate(${36 + pin * 19} 0)`}>
            <path d="M0 78h10v54H0z" className="fill-background/20" />
            <path
              d={`M0 ${132 - height}h10v${height}H0z`}
              style={{
                transform: up ? `translateY(${height - 46}px)` : undefined,
                transitionDelay: `${up ? 80 : 0}ms`,
              }}
              className={cn(
                'transition-[transform,fill] duration-400 ease-[cubic-bezier(0.34,1.4,0.64,1)] motion-reduce:transition-none',
                up ? 'fill-primary' : 'fill-background/60',
              )}
            />
          </g>
        );
      })}
    </svg>
  );
}

export function Hello({
  email,
  links,
  words,
  className,
}: HelloProps & { words: HelloProps['words'] & { pins: string } }) {
  const ask = useNote({ email, words });
  return (
    <section id="contact" aria-labelledby="ask-title" className={cn('scroll-mt-20', className)}>
      <Ruled className="grid bg-background lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
        <div className="p-6 sm:p-10 lg:p-14">
          <h2 id="ask-title" className={`${title} sm:text-6xl`}>
            {words.ask}
          </h2>
          <p className="mt-4 max-w-md text-pretty text-lg text-muted-foreground">
            {words.askAbout}
          </p>
          {ask.sent ? (
            <Sent ask={ask} words={words} className="mt-10 min-h-72" />
          ) : (
            <form
              ref={ask.form}
              noValidate
              onSubmit={ask.submit}
              aria-labelledby="ask-title"
              className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2"
            >
              <Field ask={ask} name="name" inputClassName="text-lg" />
              <Field ask={ask} name="email" inputClassName="text-lg" />
              <Field
                ask={ask}
                name="message"
                rows={3}
                className="sm:col-span-2"
                inputClassName="text-lg"
              />
              <Button type="submit" size="lg" className={`${cutButton} justify-self-start`}>
                {words.write}
                <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
              </Button>
            </form>
          )}
        </div>
        <div className="flex flex-col justify-between gap-10 border-border bg-muted p-6 max-lg:border-t sm:p-10 lg:border-s">
          <div className="grid flex-1 place-items-center py-6 max-lg:hidden">
            <Lock set={ask.sent ? 3 : ask.filled} />
          </div>
          <div>
            <p aria-live="polite" className="mb-5 text-muted-foreground max-lg:hidden">
              {words.pins.replace('{count}', String(ask.sent ? 3 : ask.filled))}
            </p>
            <Ways email={email} links={links} words={words} className="lg:flex-col" />
          </div>
        </div>
      </Ruled>
    </section>
  );
}
