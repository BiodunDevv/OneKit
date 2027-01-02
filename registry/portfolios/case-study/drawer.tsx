import { Folders } from './folders';
import type { CaseStudyContent } from './types';

export function Drawer({ content, className }: { content: CaseStudyContent; className?: string }) {
  const { services, words } = content;
  return (
    <section aria-labelledby="services-title" className={className}>
      <div className="grid items-end gap-x-16 gap-y-4 lg:grid-cols-[7fr_5fr]">
        <h2
          id="services-title"
          className="text-balance font-semibold text-4xl leading-[1.05] tracking-tight sm:text-6xl"
        >
          {words.services}
        </h2>
        <p className="max-w-md text-pretty text-lg text-muted-foreground">{words.servicesAbout}</p>
      </div>
      <Folders items={services} gets={words.gets} />
    </section>
  );
}
