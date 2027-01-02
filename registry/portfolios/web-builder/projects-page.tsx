import { enter } from '../shared/rise';
import { type PageProps, ProjectCards } from './cards';
import { page } from './header';

export function ProjectsPage(props: PageProps) {
  const { words } = props.content;
  return (
    <div className={`${page} pt-14 pb-28 sm:pt-20 lg:pb-40`}>
      <h1 className={`${enter} font-semibold text-5xl leading-none tracking-[-0.04em] sm:text-7xl`}>
        {words.projects}
      </h1>
      <p
        className={`${enter} mt-5 mb-12 max-w-lg text-pretty text-lg text-muted-foreground delay-100 lg:mb-16`}
      >
        {words.projectsAbout}
      </p>
      <ProjectCards {...props} level="h2" />
    </div>
  );
}
