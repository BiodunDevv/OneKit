import { cn } from '@/lib/utils';

const words =
  /(\/\/.*$)|('[^']*')|(?<![.\w])(export|const|await|async|function|return|if|import|from|test|expect|alter|table|add|constraint|exclude|using|with)\b/g;

function Line({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const found of text.matchAll(words)) {
    parts.push(text.slice(last, found.index));
    last = found.index + found[0].length;
    parts.push(
      <span
        key={found.index}
        className={
          found[1] ? 'text-muted-foreground italic' : found[2] ? 'text-(--said)' : 'font-semibold'
        }
      >
        {found[0]}
      </span>,
    );
  }
  parts.push(text.slice(last));
  return parts;
}

export interface CodeProps {
  file: string;
  lines: string[];
  lit?: number[];
  className?: string;
}

export function Code({ file, lines, lit, className }: CodeProps) {
  return (
    <figure className={cn('min-w-0 font-mono text-[13px] leading-6', className)}>
      <figcaption className="border-border border-b px-5 py-3 text-muted-foreground">
        {file}
      </figcaption>
      <pre
        // biome-ignore lint/a11y/noNoninteractiveTabindex: long lines can be scrolled with the keys
        tabIndex={0}
        className="overflow-x-auto py-4 focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2"
      >
        <code className="grid min-w-max">
          {lines.map((text, index) => (
            <span
              // biome-ignore lint/suspicious/noArrayIndexKey: the lines never change places
              key={index}
              className={cn(
                'min-h-6 border-s-2 border-transparent px-5 transition-[background-color,border-color] duration-300 motion-reduce:transition-none',
                lit?.includes(index) && 'border-primary bg-primary/10',
              )}
            >
              <Line text={text} />
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
