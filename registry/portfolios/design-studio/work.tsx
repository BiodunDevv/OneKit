import { Grid, type PageProps, page } from './home';

export function Work(props: PageProps) {
  const { words } = props.content;
  return (
    <div className={`${page} pt-14 pb-28 sm:pt-20 lg:pb-44`}>
      <h1 className="font-semibold text-[clamp(3.25rem,9vw,8rem)] leading-[0.95] tracking-[-0.05em]">
        {words.work}
      </h1>
      <p className="mt-5 mb-14 max-w-lg text-pretty text-lg text-muted-foreground">
        {words.workAbout}
      </p>
      <Grid {...props} level="h2" />
    </div>
  );
}
