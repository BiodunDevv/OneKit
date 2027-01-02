import type { ElementType } from 'react';
import { Rise } from '../shared/rise';
import { focus, page, projectOf } from './paths';
import type { DevTerminalContent } from './types';

export interface ProjectsProps {
  content: DevTerminalContent;
  base: string;
  link: ElementType;
}

export function Projects({ content, base, link: Link }: ProjectsProps) {
  const { projects, words } = content;
  return (
    <div className={`${page} pb-24 lg:pb-32`}>
      <header className="pt-14 pb-12 sm:pt-20">
        <h1 className="font-semibold text-4xl tracking-tight sm:text-6xl">{words.projects}</h1>
        <p className="mt-4 max-w-xl text-pretty text-lg text-muted-foreground">
          {words.projectsAbout}
        </p>
      </header>
      <ul className="border-border border-t">
        {projects.map((project) => (
          <li key={project.slug} className="border-border border-b">
            <Rise>
              <div className="group relative grid items-center gap-x-12 gap-y-6 py-8 md:grid-cols-[minmax(0,1fr)_20rem]">
                <div>
                  <h2 className="font-medium font-mono text-3xl tracking-tight sm:text-5xl">
                    <Link
                      href={projectOf(base, project.slug)}
                      className={`${focus} after:absolute after:inset-0`}
                    >
                      {project.slug}
                    </Link>
                  </h2>
                  <span className="mt-4 block max-w-xl text-pretty text-lg">{project.about}</span>
                  <span className="mt-4 block text-muted-foreground">
                    {project.language}, {project.year}
                  </span>
                </div>
                <span
                  data-part="picture"
                  className="block aspect-[8/5] overflow-hidden rounded-2xl bg-muted"
                >
                  <span className="block size-full transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none">
                    {project.picture}
                  </span>
                </span>
              </div>
            </Rise>
          </li>
        ))}
      </ul>
    </div>
  );
}
