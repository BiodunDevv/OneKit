import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface ScreensProps {
  views: ReactNode[];
  label: string;
  words: { beforeScreen: string; afterScreen: string; screen: string };
  className?: string;
}

export const screenWord = (text: string, at: number, count: number) =>
  text.replace('{at}', `${at + 1}`).replace('{count}', `${count}`);

export function ScreenRow({
  views,
  label,
  className,
}: Pick<ScreensProps, 'views' | 'label' | 'className'>) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset is for form controls
    <div
      role="group"
      aria-label={label}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: it can be scrolled with the keys
      tabIndex={0}
      className={cn(
        'flex snap-x gap-5 overflow-x-auto scroll-px-5 px-5 py-6 focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2 sm:scroll-px-8 sm:gap-8 sm:px-8',
        className,
      )}
    >
      {views.map((view, index) => (
        <div
          // biome-ignore lint/suspicious/noArrayIndexKey: the screens never change places
          key={index}
          className="w-[clamp(13rem,22vw,18rem)] shrink-0 snap-start [&>*]:w-full!"
        >
          {view}
        </div>
      ))}
    </div>
  );
}
