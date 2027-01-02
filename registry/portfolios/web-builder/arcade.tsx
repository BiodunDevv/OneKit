'use client';

import { ArrowRight } from 'lucide-react';
import { useMotionValueEvent, useScroll } from 'motion/react';
import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { itemOf, at as to } from '../shared/paths';
import { useStill } from '../shared/still';
import { Swap, stepped } from './blocks';
import { type PageProps, ProjectCards } from './cards';
import { page } from './header';
import { title } from './home';

export function Arcade({ content, base, link: Link }: PageProps) {
  const { projects, words } = content;
  const box = useRef<HTMLElement>(null);
  const still = useStill();
  const [at, setAt] = useState(0);
  const { scrollYProgress } = useScroll({ target: box, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (part) =>
    setAt(Math.min(projects.length - 1, Math.floor(part * projects.length))),
  );
  const shown = projects[at];

  const head = (
    <div>
      <h2 id="projects-title" className={title}>
        {words.projects}
      </h2>
      <p className="mt-3 max-w-md text-pretty text-lg text-muted-foreground max-lg:hidden">
        {words.projectsAbout}
      </p>
    </div>
  );

  if (still)
    return (
      <section aria-labelledby="projects-title" className={`${page} pt-24 lg:pt-36`}>
        {head}
        <div className="mt-10">
          <ProjectCards content={content} base={base} link={Link} />
        </div>
      </section>
    );

  const go = (index: number) => {
    const node = box.current;
    if (!node || index === at) return;
    const top = node.getBoundingClientRect().top + scrollY;
    const range = node.offsetHeight - innerHeight;
    scrollTo({ top: top + (range * (index + 0.5)) / projects.length, behavior: 'instant' });
  };

  return (
    <section
      ref={box}
      aria-labelledby="projects-title"
      style={{ height: `${projects.length * 75 + 100}svh` }}
      className="relative mt-16 lg:mt-24"
    >
      <div className="sticky top-0 h-svh pt-20 pb-6 lg:pt-24 lg:pb-10">
        <div
          className={`${page} grid h-full grid-rows-[auto_minmax(0,1fr)_auto] gap-x-14 gap-y-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:grid-rows-[auto_minmax(0,1fr)]`}
        >
          {head}
          <div
            data-part="picture"
            style={stepped}
            className="min-h-0 lg:col-start-2 lg:row-span-2 lg:row-start-1"
          >
            <Swap at={at} views={projects.map((item) => item.picture)} />
          </div>
          <div className="lg:self-end">
            <ul>
              {projects.map((item, index) => (
                <li key={item.slug} className={cn(index !== at && 'max-lg:sr-only')}>
                  <Link
                    href={itemOf(base, 'projects', item.slug)}
                    onFocus={() => go(index)}
                    aria-current={index === at ? 'true' : undefined}
                    className={cn(
                      'group flex items-center gap-4 py-1.5 font-semibold text-4xl tracking-[-0.035em] transition-colors focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4 lg:text-5xl',
                      index === at
                        ? 'text-foreground'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'h-6 w-4 shrink-0 bg-primary transition-[margin,opacity] duration-200 [clip-path:polygon(0_0,34%_0,34%_17%,67%_17%,67%_34%,100%_34%,100%_66%,67%_66%,67%_83%,34%_83%,34%_100%,0_100%)] [transition-timing-function:steps(3)]',
                        index !== at && '-ms-8 opacity-0',
                      )}
                    />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 min-h-14 max-w-md text-pretty text-lg text-muted-foreground lg:mt-6">
              {shown?.line} {shown?.kind}, {shown?.year}.
            </p>
            <Button asChild variant="outline" size="lg" className="mt-4 max-lg:hidden">
              <Link href={to(base, 'projects')}>
                {words.allProjects}
                <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
