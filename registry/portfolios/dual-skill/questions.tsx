import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Rise } from '../shared/rise';
import { Big } from './big';
import { page } from './header';
import type { DualHome } from './types';

export function Questions({ questions }: { questions: DualHome['questions'] }) {
  return (
    <section
      aria-labelledby="questions-title"
      className={cn(page, 'grid gap-x-16 gap-y-10 pb-20 lg:grid-cols-[5fr_7fr] lg:pb-32')}
    >
      <div className="self-start lg:sticky lg:top-28">
        <Big
          id="questions-title"
          lines={questions.title}
          className="text-[clamp(3rem,7.4vw,7.5rem)]"
        />
      </div>
      <div className="border-foreground border-t-2">
        {questions.items.map((item, index) => (
          <Rise key={item.question} delay={index * 50}>
            <details className="group border-border border-b [interpolate-size:allow-keywords] [&::details-content]:h-0 [&::details-content]:overflow-clip [&::details-content]:transition-[height,content-visibility] [&::details-content]:transition-discrete [&::details-content]:duration-500 [&::details-content]:ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:[&::details-content]:transition-none open:[&::details-content]:h-auto">
              <summary className="flex min-h-18 cursor-pointer list-none items-center justify-between gap-6 py-4 font-medium text-xl tracking-tight focus-visible:outline-2 focus-visible:outline-ring sm:text-2xl [&::-webkit-details-marker]:hidden">
                <span className="text-pretty transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none">
                  {item.question}
                </span>
                <Plus
                  aria-hidden="true"
                  className="size-6 shrink-0 transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                />
              </summary>
              <p className="max-w-xl text-pretty pb-7 text-lg text-muted-foreground">
                {item.answer}
              </p>
            </details>
          </Rise>
        ))}
      </div>
    </section>
  );
}
