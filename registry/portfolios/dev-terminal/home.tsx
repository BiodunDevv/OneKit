import { ArrowRight } from 'lucide-react';
import type { ElementType } from 'react';
import { Button } from '@/registry/ui/button';
import { Rise } from '../shared/rise';
import { Folder } from './folder';
import { Hello } from './hello';
import { Man } from './man';
import { at, focus, page, projectOf } from './paths';
import { Race } from './race';
import { Screen } from './screen';
import type { DevTerminalContent } from './types';

export interface HomeProps {
  content: DevTerminalContent;
  base: string;
  link: ElementType;
}

export function Home({ content, base, link: Link }: HomeProps) {
  const { about, projects, words } = content;
  return (
    <>
      <Screen content={content} base={base} link={Link} />
      <section
        id="projects"
        aria-labelledby="projects-title"
        className={`${page} scroll-mt-16 pt-20 lg:pt-28`}
      >
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 id="projects-title" className="font-semibold text-3xl tracking-tight sm:text-4xl">
            {words.projects}
          </h2>
          <Button asChild variant="outline">
            <Link href={at(base, 'projects')}>
              {words.allProjects}
              <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
            </Link>
          </Button>
        </div>
        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
          {projects.map((project) => (
            <li key={project.slug}>
              <Rise>
                <Link
                  href={projectOf(base, project.slug)}
                  className={`${focus} group block rounded-3xl`}
                >
                  <span
                    data-part="picture"
                    className="block aspect-[8/5] overflow-hidden rounded-3xl bg-muted"
                  >
                    <span className="block size-full transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none">
                      {project.picture}
                    </span>
                  </span>
                  <span className="mt-5 block font-semibold text-xl tracking-tight">
                    {project.name}
                  </span>
                  <span className="mt-1 block text-muted-foreground">{project.line}</span>
                </Link>
              </Rise>
            </li>
          ))}
        </ul>
      </section>
      <Race content={content} className={`${page} pt-28 lg:pt-40`} />
      <section aria-labelledby="about-title" className={`${page} pt-24 lg:pt-32`}>
        <Rise>
          <h2 id="about-title" className="font-medium text-muted-foreground">
            {words.about}
          </h2>
          <p className="mt-4 max-w-5xl text-balance font-semibold text-3xl leading-[1.15] tracking-tight sm:text-5xl">
            {about.headline}
          </p>
          <Button asChild size="lg" variant="outline" className="mt-8">
            <Link href={at(base, 'about')}>
              {words.moreAbout}
              <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
            </Link>
          </Button>
        </Rise>
      </section>
      <Folder content={content} className={`${page} pt-28 lg:pt-40`} />
      <Man content={content} className={`${page} pt-24 lg:pt-32`} />
      <Hello content={content} />
    </>
  );
}
