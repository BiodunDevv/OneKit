import {
  CalendarDays,
  Check,
  FileText,
  Image,
  Mail,
  MessageSquare,
  Mic,
  Smartphone,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { AuroraHero } from '@/registry/ui/aurora-hero';
import { Button } from '@/registry/ui/button';
import { IntegrationHub } from '@/registry/ui/integration-hub';
import { ThinkingOrb } from '@/registry/ui/thinking-orb';
import { Hello } from '../shared/hello';
import { Rise } from '../shared/rise';
import { Answers } from './answers';
import { lights, type PageProps, page, Two, title } from './header';
import { Hero } from './hero';
import { Layers } from './layers';
import { Promises } from './promises';
import { Reel } from './reel';

const hears = [Mic, Image, MessageSquare, FileText];
const answers = [Smartphone, Mail, CalendarDays];
const nodes = (names: string[], icons: typeof hears) =>
  names.map((label, index) => {
    const Icon = icons[index % icons.length] ?? FileText;
    return { id: label, label, icon: <Icon aria-hidden="true" /> };
  });

export function Home(props: PageProps) {
  const { content } = props;
  const { offers, words } = content;
  return (
    <>
      <Hero {...props} />
      <Reel {...props} />
      <Layers content={content} />

      <section aria-labelledby="hub-title" className="border-border border-t">
        <div
          className={`${page} grid items-center gap-x-16 gap-y-14 py-24 lg:grid-cols-[1fr_1.3fr] lg:py-36`}
        >
          <div>
            <h2 id="hub-title" className={title}>
              <Two text={words.hub} />
            </h2>
            <p className="mt-5 max-w-sm text-pretty text-lg text-muted-foreground">
              {words.hubAbout}
            </p>
          </div>
          <Rise>
            <IntegrationHub
              from={nodes(words.hears, hears)}
              to={nodes(words.answers, answers)}
              center={<ThinkingOrb state="working" speed={0.5} size={72} label={words.assistant} />}
              className="h-96 max-w-none sm:h-[30rem] sm:[&_li]:size-16 sm:[&_li>svg]:size-6 sm:[&>div:last-child]:size-32"
            />
          </Rise>
        </div>
      </section>

      <Promises content={content} />

      <section aria-labelledby="offers-title" className="border-border border-t">
        <div className={`${page} py-24 lg:py-36`}>
          <Rise className="text-center">
            <h2 id="offers-title" className={title}>
              <Two text={words.offers} />
            </h2>
            <p className="mx-auto mt-5 max-w-md text-pretty text-lg text-muted-foreground">
              {words.offersAbout}
            </p>
          </Rise>
          <ul className="mt-12 grid gap-4 lg:mt-20 lg:grid-cols-3 lg:gap-5">
            {offers.map((offer, place) => {
              const body = (
                <>
                  <h3 className="font-semibold text-3xl tracking-[-0.04em]">{offer.name}</h3>
                  <p className="mt-2 text-pretty text-lg">{offer.about}</p>
                  <ul className="mt-8 mb-10 grid gap-3">
                    {offer.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <Check
                          aria-hidden="true"
                          className="mt-1 size-4 shrink-0"
                          strokeWidth={3}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-auto border-current/20 border-t pt-5 font-medium">
                    {offer.time}
                  </p>
                  <Button
                    asChild
                    size="lg"
                    variant={place === 1 ? 'primary' : 'outline'}
                    className="mt-5 w-full"
                  >
                    <a href="#contact">
                      {words.choose}
                      <span className="sr-only">: {offer.name}</span>
                    </a>
                  </Button>
                </>
              );
              const shape = 'flex min-h-[30rem] flex-col rounded-3xl p-7 text-start';
              return (
                <li key={offer.name} className="grid">
                  <Rise delay={place * 90} className="grid">
                    {place === 1 ? (
                      <AuroraHero colors={lights} className={cn(shape, 'place-content-stretch')}>
                        {body}
                      </AuroraHero>
                    ) : (
                      <div
                        data-part="panel"
                        className={cn(shape, 'border border-border bg-card text-card-foreground')}
                      >
                        {body}
                      </div>
                    )}
                  </Rise>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Answers content={content} />

      <div className="border-border border-t">
        <Hello
          email={content.email}
          links={content.links}
          words={words}
          className={`${page} py-24 lg:py-36`}
        />
      </div>
    </>
  );
}
