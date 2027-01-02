import { cn } from '@/lib/utils';
import { enter, Rise } from '../shared/rise';
import { turned } from '../shared/turned';
import { Big } from './big';
import { Head } from './head';
import { page } from './header';
import { Hello } from './hello';
import { poster } from './style';
import type { DualContent } from './types';

export function About({ content }: { content: DualContent }) {
  const { about, sides } = content;
  return (
    <>
      <section className={cn(page, 'grid items-end gap-x-16 pt-12 lg:grid-cols-[7fr_5fr]')}>
        <div className="pb-14 lg:self-center lg:pb-24">
          <Big
            as="h1"
            lines={about.headline}
            soft={0}
            className="text-[clamp(3.4rem,9.4vw,10rem)] leading-[1.02]!"
          />
          <div className={cn('mt-8 grid max-w-2xl gap-5 text-pretty text-lg sm:text-xl', enter)}>
            {about.story.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
        <div className="relative mx-auto h-[min(100vw,38rem)] w-full max-w-[34rem] overflow-hidden">
          {sides.map((side, index) => (
            <span
              key={side.id}
              className={cn(
                'absolute inset-0',
                index ? '[clip-path:inset(0_0_0_50%)]' : '[clip-path:inset(0_50%_0_0)]',
              )}
            >
              <Head craft={side.craft} className="mx-auto max-w-[30rem]" />
            </span>
          ))}
        </div>
      </section>
      <section style={turned} className="bg-background text-foreground">
        <ol className={cn(page, 'py-16 lg:py-24')}>
          {about.history.map((item) => (
            <li key={item.years + item.role} className="border-border border-b last:border-0">
              <Rise className="grid gap-x-12 gap-y-2 py-7 lg:grid-cols-[2fr_6fr_4fr] lg:items-baseline">
                <span className="text-muted-foreground">{item.years}</span>
                <span>
                  <span
                    className={cn(poster, 'block text-[clamp(1.9rem,4.2vw,4rem)] leading-[1.1]')}
                  >
                    {item.role}
                  </span>
                  <span className="font-medium">{item.place}</span>
                </span>
                <span className="text-pretty text-muted-foreground">{item.about}</span>
              </Rise>
            </li>
          ))}
        </ol>
      </section>
      <Hello content={content} />
    </>
  );
}
