import { Ruled } from './cut';
import { title } from './header';
import type { SecureDevContent, SecureDevProject } from './types';

export function Made({
  made,
  words,
}: {
  made: NonNullable<SecureDevProject['made']>;
  words: SecureDevContent['words'];
}) {
  return (
    <section
      aria-labelledby="made-title"
      className="grid items-start gap-x-16 gap-y-10 border-border border-t py-16 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:py-24"
    >
      <div>
        <h2 id="made-title" className={title}>
          {words.made}
        </h2>
        <p className="mt-5 max-w-sm text-pretty text-lg text-muted-foreground">{made.about}</p>
      </div>
      <Ruled>
        <figure>
          <figcaption className="border-border border-b px-5 py-3 font-mono text-muted-foreground text-sm sm:px-8">
            {made.file}
          </figcaption>
          <pre
            // biome-ignore lint/a11y/noNoninteractiveTabindex: a wide block of code scrolls with the keys
            tabIndex={0}
            className="overflow-x-auto px-5 py-7 font-mono text-[0.9rem] leading-7 focus-visible:outline-2 focus-visible:outline-ring sm:px-8 sm:py-10 sm:text-base sm:leading-8"
          >
            <code>{made.code}</code>
          </pre>
        </figure>
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 border-border border-t px-5 py-4 sm:px-8">
          <h3 className="text-muted-foreground text-sm">{words.tools}</h3>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-medium">
            {made.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </Ruled>
    </section>
  );
}
