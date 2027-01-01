'use client';

import { FileCode2 } from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { cn } from '@/lib/utils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/registry/ui/tabs';
import type { Say } from './messages';

export interface ChangedLine {
  kind: 'same' | 'added' | 'removed';
  text: string;
}

export interface ChangedFile {
  path: string;
  start?: number;
  lines: ChangedLine[];
}

const count = (file: ChangedFile, kind: ChangedLine['kind']) =>
  file.lines.filter((line) => line.kind === kind).length;

function Code({ file, say }: { file: ChangedFile; say: Say }) {
  let before = (file.start ?? 1) - 1;
  let after = before;
  const rows = file.lines.map((line) => {
    if (line.kind !== 'added') before++;
    if (line.kind !== 'removed') after++;
    return { ...line, number: line.kind === 'removed' ? before : after };
  });
  return (
    <section
      // biome-ignore lint/a11y/noNoninteractiveTabindex: people scroll the code with the keyboard
      tabIndex={0}
      aria-label={file.path}
      className="min-h-0 flex-1 overflow-auto bg-card py-2 font-mono text-xs leading-5 focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2"
    >
      <ol className="w-max min-w-full">
        {rows.map((row) => (
          <li
            key={`${row.kind}-${row.number}`}
            className={cn(
              'flex pe-4',
              row.kind === 'added' && 'bg-success/12',
              row.kind === 'removed' && 'bg-destructive/10',
            )}
          >
            <span
              aria-hidden="true"
              className="w-10 shrink-0 select-none pe-2 text-end text-muted-foreground tabular-nums"
            >
              {row.number}
            </span>
            <span aria-hidden="true" className="w-4 shrink-0 select-none">
              {row.kind === 'added' ? '+' : row.kind === 'removed' ? '−' : ''}
            </span>
            {row.kind === 'same' ? null : (
              <span className="sr-only">
                {say(row.kind === 'added' ? 'lineAdded' : 'lineRemoved')}
              </span>
            )}
            <code className="whitespace-pre">{row.text || ' '}</code>
          </li>
        ))}
      </ol>
    </section>
  );
}

export interface WorkspacePanelProps {
  changes: ChangedFile[];
  preview?: ReactNode;
  action?: ReactNode;
  say: Say;
}

export function WorkspacePanel({ changes, preview, action, say }: WorkspacePanelProps) {
  const [path, setPath] = useState<string>();
  const file = changes.find((one) => one.path === path) ?? changes[0];
  return (
    <Tabs defaultValue="changes" variant="segment" className="flex h-full min-h-0 w-full flex-col">
      <div className="flex h-14 shrink-0 items-center justify-between gap-2 border-b px-3">
        <TabsList aria-label={say('panel')} wrapperClassName="w-auto flex-1">
          <TabsTrigger value="changes">{say('changes')}</TabsTrigger>
          {preview ? <TabsTrigger value="preview">{say('preview')}</TabsTrigger> : null}
        </TabsList>
        {action}
      </div>
      <TabsContent value="changes" className="mt-0 flex min-h-0 flex-1 flex-col">
        {file ? (
          <>
            <ul
              aria-label={say('files')}
              className="max-h-48 shrink-0 overflow-y-auto border-b p-1.5"
            >
              {changes.map((one) => {
                const cut = one.path.lastIndexOf('/') + 1;
                const plus = count(one, 'added');
                const minus = count(one, 'removed');
                return (
                  <li key={one.path}>
                    <button
                      type="button"
                      aria-current={one === file ? 'true' : undefined}
                      onClick={() => setPath(one.path)}
                      className="flex min-h-9 w-full items-center gap-2 rounded-lg px-2 text-start text-sm transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring aria-[current=true]:bg-muted"
                    >
                      <FileCode2
                        aria-hidden="true"
                        className="size-4 shrink-0 text-muted-foreground"
                      />
                      <span className="shrink-0 font-medium">{one.path.slice(cut)}</span>
                      <span className="min-w-0 flex-1 truncate text-muted-foreground text-xs">
                        {one.path.slice(0, cut)}
                      </span>
                      {plus ? (
                        <span className="text-success text-xs tabular-nums">
                          <span aria-hidden="true">+{plus}</span>
                          <span className="sr-only">{say('added', { count: plus })}</span>
                        </span>
                      ) : null}
                      {minus ? (
                        <span className="text-destructive text-xs tabular-nums">
                          <span aria-hidden="true">−{minus}</span>
                          <span className="sr-only">{say('removed', { count: minus })}</span>
                        </span>
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
            <Code file={file} say={say} />
          </>
        ) : (
          <p className="m-auto px-6 text-center text-muted-foreground text-sm">
            {say('noChanges')}
          </p>
        )}
      </TabsContent>
      {preview ? (
        <TabsContent value="preview" className="mt-0 min-h-0 flex-1 overflow-auto">
          {preview}
        </TabsContent>
      ) : null}
    </Tabs>
  );
}
