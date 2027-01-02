import { cn } from '@/lib/utils';
import { Lit } from '../shared/lit';
import { Rise } from '../shared/rise';
import { turned } from '../shared/turned';
import { Ask } from './ask';
import { Header, type PageProps, page } from './header';
import { Hello } from './hello';
import { Hire } from './hire';
import { Pieces } from './pieces';
import { Questions } from './questions';
import { Skills } from './skills';
import { Split } from './split';
import { Way } from './way';
import { Week } from './week';

export function Home({ opening, ...props }: PageProps & { opening: number | null }) {
  const { content } = props;
  const { home, sides, words } = content;
  return (
    <>
      <Split {...props} opening={opening} />
      <Header {...props} path="/" />
      <section id="more" aria-label={content.name} className="scroll-mt-16">
        <div className={cn(page, 'py-24 lg:py-36')}>
          <Lit
            text={home.lead}
            className="max-w-6xl text-balance font-medium text-3xl leading-[1.16] tracking-[-0.03em] sm:text-6xl"
          />
          <dl className="mt-16 grid gap-x-10 border-foreground border-t-2 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
            {home.facts.map(([name, value], index) => (
              <Rise key={name} delay={(index % 3) * 80} className="border-border border-b py-6">
                <dt className="text-muted-foreground text-sm">{name}</dt>
                <dd className="mt-1 font-medium text-xl tracking-tight sm:text-2xl">{value}</dd>
              </Rise>
            ))}
          </dl>
        </div>
      </section>
      <Week week={home.week} sides={sides} label={words.days} />
      <Skills skills={home.skills} sides={sides} shared={words.shared} />
      <Pieces {...props} />
      <Ask ask={home.ask} sides={sides} />
      <div style={turned} className="bg-background text-foreground">
        <Way way={home.way} sides={sides} shared={words.shared} />
      </div>
      <Hire {...props} />
      <Questions questions={home.questions} />
      <Hello content={content} />
    </>
  );
}
