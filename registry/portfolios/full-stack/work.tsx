import { enter } from '../shared/rise';
import { type PageProps, page, Two } from './header';
import { Jobs } from './jobs';

export function Work(props: PageProps) {
  const { words } = props.content;
  return (
    <div className={`${page} pt-14 pb-28 sm:pt-24 lg:pb-44`}>
      <h1
        className={`${enter} max-w-4xl text-balance font-medium text-[clamp(2.6rem,7vw,6rem)] leading-[0.98] tracking-[-0.05em]`}
      >
        <Two text={words.workTitle} />
      </h1>
      <p
        className={`${enter} mt-6 mb-16 max-w-lg text-pretty text-lg text-muted-foreground delay-100 lg:mb-24`}
      >
        {words.workAbout}
      </p>
      <Jobs {...props} level="h2" />
    </div>
  );
}
