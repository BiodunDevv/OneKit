import { Foot } from '../shared/foot';
import { page, serif, Two } from './header';
import type { SecureDevContent } from './types';
import { Waves } from './waves';

export function End({ content }: { content: SecureDevContent }) {
  const { words } = content;
  return (
    <div className="relative isolate overflow-clip border-border border-t">
      <Waves />
      <section aria-labelledby="end-title">
        <p
          id="end-title"
          className={`${page} ${serif} text-balance py-24 text-center text-[clamp(3rem,9vw,8.5rem)] leading-[0.95] tracking-[-0.045em] lg:py-40`}
        >
          <Two text={words.end} />
        </p>
      </section>
      <div className="bg-background">
        <Foot {...content} words={words} className={page} />
      </div>
    </div>
  );
}
