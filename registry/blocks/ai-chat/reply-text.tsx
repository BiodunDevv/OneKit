import { Fragment, type ReactNode } from 'react';
import { CopyButton } from '@/registry/ui/copy-button';
import type { Say } from './messages';
import type { ChatSource } from './types';

type Block =
  | { kind: 'text' | 'heading'; text: string }
  | { kind: 'list'; ordered: boolean; start: number; items: string[] }
  | { kind: 'code'; language: string; text: string };

export const safeLink = (url: string) =>
  /^(https?:|mailto:|\/(?!\/)|#)/i.test(url) ? url : undefined;

export function readBlocks(text: string): Block[] {
  const blocks: Block[] = [];
  let paragraph: string[] = [];
  const flush = () => {
    if (paragraph.length) blocks.push({ kind: 'text', text: paragraph.join('\n') });
    paragraph = [];
  };
  const lines = text.split('\n');
  for (let at = 0; at < lines.length; at += 1) {
    const line = lines[at] ?? '';
    const fence = /^\s*```(\S*)/.exec(line);
    if (fence) {
      flush();
      const code: string[] = [];
      at += 1;
      while (at < lines.length && !/^\s*```/.test(lines[at] ?? '')) {
        code.push(lines[at] ?? '');
        at += 1;
      }
      blocks.push({ kind: 'code', language: fence[1] ?? '', text: code.join('\n') });
      continue;
    }
    const heading = /^#{1,6}\s+(.*)$/.exec(line);
    if (heading) {
      flush();
      blocks.push({ kind: 'heading', text: heading[1] ?? '' });
      continue;
    }
    const item = /^\s*(?:[-*]|(\d+)[.)])\s+(.*)$/.exec(line);
    if (item) {
      flush();
      const ordered = item[1] !== undefined;
      const last = blocks.at(-1);
      if (last?.kind === 'list' && last.ordered === ordered) last.items.push(item[2] ?? '');
      else
        blocks.push({
          kind: 'list',
          ordered,
          start: Number(item[1] ?? 1),
          items: [item[2] ?? ''],
        });
      continue;
    }
    if (line.trim()) paragraph.push(line);
    else flush();
  }
  flush();
  return blocks;
}

const INLINE = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\)|\[\d+\])/g;

function inline(text: string, sources: ChatSource[], say: Say): ReactNode {
  const open = (text.match(/\*\*/g)?.length ?? 0) % 2 === 1;
  const whole = open ? (text.endsWith('**') ? text.slice(0, -2) : `${text}**`) : text;
  return whole
    .replace(/ (?=\[\d+\])/g, '\u00a0')
    .split(INLINE)
    .map((piece, at) => {
      const key = `${at}-${piece.length}`;
      if (at % 2 === 0) return <Fragment key={key}>{piece}</Fragment>;
      if (piece.startsWith('`')) return <code key={key}>{piece.slice(1, -1)}</code>;
      if (piece.startsWith('**')) return <strong key={key}>{piece.slice(2, -2)}</strong>;
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(piece);
      if (link) {
        const href = safeLink(link[2] ?? '');
        return href ? (
          <a key={key} href={href} target="_blank" rel="noreferrer">
            {link[1]}
          </a>
        ) : (
          <Fragment key={key}>{link[1]}</Fragment>
        );
      }
      const number = Number(piece.slice(1, -1));
      const source = sources[number - 1];
      const href = source && safeLink(source.url);
      if (!source || !href) return <Fragment key={key} />;
      return (
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={say('source', { number, title: source.title })}
          title={source.title}
          data-slot="ai-chat-citation"
          className="relative -top-0.5 rounded-full bg-muted px-1.5 py-0.5 font-medium text-[10px] text-foreground tabular-nums no-underline! transition-colors after:absolute after:-inset-1 hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-ring"
        >
          {number}
        </a>
      );
    });
}

export function ReplyText({
  text,
  sources,
  writing,
  say,
}: {
  text: string;
  sources: ChatSource[];
  writing: boolean;
  say: Say;
}) {
  const blocks = readBlocks(text);
  const caret = writing ? (
    <span
      aria-hidden="true"
      className="ms-1 inline-block size-2 animate-pulse rounded-full bg-primary align-middle motion-reduce:animate-none"
    />
  ) : null;
  return (
    <div className="flex w-full min-w-0 flex-col gap-3 text-pretty text-sm leading-6 [overflow-wrap:anywhere] [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-4 [&_li]:ps-1 [&_p_code]:rounded-md [&_p_code]:bg-muted [&_p_code]:px-1.5 [&_p_code]:py-0.5 [&_p_code]:font-mono [&_p_code]:text-[0.9em] [&_strong]:font-semibold">
      {blocks.map((block, at) => {
        const end = at === blocks.length - 1 ? caret : null;
        const key = `${block.kind}-${at}`;
        if (block.kind === 'code')
          return (
            <div key={key} className="overflow-hidden rounded-xl border bg-muted/50">
              <div className="flex min-h-9 items-center justify-between gap-2 border-b ps-3.5 pe-1 text-muted-foreground text-xs">
                {block.language}
                <CopyButton
                  value={block.text}
                  labels={{ copy: say('copyCode') }}
                  className="border-transparent"
                />
              </div>
              <pre
                // biome-ignore lint/a11y/noNoninteractiveTabindex: Long lines need to scroll with the keyboard.
                tabIndex={0}
                className="overflow-x-auto p-3.5 font-mono text-xs leading-5 [overflow-wrap:normal] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
              >
                <code>{block.text}</code>
                {end}
              </pre>
            </div>
          );
        if (block.kind === 'list') {
          const List = block.ordered ? 'ol' : 'ul';
          return (
            <List
              key={key}
              start={block.ordered ? block.start : undefined}
              className={
                block.ordered
                  ? 'flex list-decimal flex-col gap-1.5 ps-5 marker:text-muted-foreground'
                  : 'flex list-disc flex-col gap-1.5 ps-5 marker:text-muted-foreground'
              }
            >
              {block.items.map((item, index) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: Lines only ever grow at the end.
                <li key={index}>
                  {inline(item, sources, say)}
                  {index === block.items.length - 1 ? end : null}
                </li>
              ))}
            </List>
          );
        }
        return (
          <p
            key={key}
            className={block.kind === 'heading' ? 'font-semibold text-base' : 'whitespace-pre-line'}
          >
            {inline(block.text, sources, say)}
            {end}
          </p>
        );
      })}
    </div>
  );
}
