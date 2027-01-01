import type { ElementType } from 'react';
import { Button } from '@/registry/ui/button';
import { homeOf } from './paths';
import type { BasicWords } from './words';

export interface MissingProps {
  words: BasicWords;
  base: string;
  link: ElementType;
  className?: string;
}

export function Missing({ words, base, link: Link, className }: MissingProps) {
  return (
    <div className={className}>
      <h1 className="max-w-2xl text-balance font-semibold text-4xl tracking-tight sm:text-6xl">
        {words.missing}
      </h1>
      <p className="mt-4 max-w-lg text-lg text-muted-foreground">{words.missingAbout}</p>
      <Button asChild size="lg" className="mt-8">
        <Link href={homeOf(base)}>{words.backHome}</Link>
      </Button>
    </div>
  );
}
