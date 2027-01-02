import { enter } from '../shared/rise';
import { type PageProps, page, Two } from './header';
import { Cards } from './reel';

export function Work(props: PageProps) {
  const { words } = props.content;
  return (
    <div className={`${page} pt-36 pb-28 sm:pt-44 lg:pb-44`}>
      <h1
        className={`${enter} max-w-4xl text-balance font-semibold text-[clamp(2.7rem,7vw,6rem)] leading-[0.97] tracking-[-0.055em]`}
      >
        <Two text={words.workTitle} />
      </h1>
      <p
        className={`${enter} mt-6 mb-16 max-w-lg text-pretty text-lg text-muted-foreground delay-100 lg:mb-24`}
      >
        {words.workAbout}
      </p>
      <Cards {...props} level="h2" />
    </div>
  );
}
