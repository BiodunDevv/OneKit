import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Big } from './big';
import { page } from './header';
import { poster } from './style';
import type { Side } from './types';

export function Services({ side, gets }: { side: Side; gets: string }) {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className={cn(page, 'scroll-mt-16 py-20 lg:py-28')}
    >
      <Big id="services-title" lines={side.servicesTitle} className="text-[clamp(3rem,9vw,9rem)]" />
      <div className="mt-10 border-foreground border-t-2 lg:mt-14">
        {side.services.map((item, index) => (
          <details
            key={item.name}
            name="services"
            open={!index}
            className="group border-foreground border-b-2 [interpolate-size:allow-keywords] [&::details-content]:h-0 [&::details-content]:overflow-clip [&::details-content]:transition-[height,content-visibility] [&::details-content]:transition-discrete [&::details-content]:duration-500 [&::details-content]:ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:[&::details-content]:transition-none open:[&::details-content]:h-auto"
          >
            <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-8 py-5 focus-visible:outline-2 focus-visible:outline-ring sm:grid-cols-[1fr_auto_auto] [&::-webkit-details-marker]:hidden">
              <span
                className={cn(
                  poster,
                  'text-[clamp(1.9rem,4.6vw,4.25rem)] leading-[1.1] transition-transform duration-300 group-hover:translate-x-2 motion-reduce:transition-none',
                )}
              >
                {item.name}
              </span>
              <span className="text-muted-foreground max-sm:order-3">{item.price}</span>
              <Plus
                aria-hidden="true"
                className="size-7 transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
              />
            </summary>
            <div className="grid gap-x-16 gap-y-6 pt-2 pb-9 lg:grid-cols-[7fr_5fr]">
              <p className="max-w-2xl text-pretty text-xl leading-snug sm:text-2xl">{item.text}</p>
              <div>
                <p className="font-medium">{gets}</p>
                <ul className="mt-2 text-muted-foreground">
                  {item.gets.map((thing) => (
                    <li key={thing} className="border-border border-b py-2 last:border-0">
                      {thing}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
