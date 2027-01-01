'use client';

import { ArrowUp, LoaderCircle, Mic, Paperclip, X } from 'lucide-react';
import { type ClipboardEvent, type DragEvent, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { PromptInput, type PromptModel } from '@/registry/ui/prompt-input';
import { Tooltip } from '@/registry/ui/tooltip';
import { accepts, Files, readSize } from './files';
import type { Say } from './messages';
import type { ChatFile } from './types';
import { useRecorder } from './use-recorder';

const ROUND =
  'grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-50 [&_svg]:size-4';

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

let count = 0;

export interface ComposerProps {
  text: string;
  onTextChange: (text: string) => void;
  onSend: (text: string, files: ChatFile[]) => void;
  busy: boolean;
  onStop: () => void;
  models?: PromptModel[];
  model?: string;
  onModelChange: (model: string) => void;
  canAttach: boolean;
  accept?: string;
  maxFiles: number;
  maxSize: number;
  onVoice?: (recording: Blob, signal: AbortSignal) => Promise<string>;
  say: Say;
}

export function Composer({
  text,
  onTextChange,
  onSend,
  busy,
  onStop,
  models,
  model,
  onModelChange,
  canAttach,
  accept,
  maxFiles,
  maxSize,
  onVoice,
  say,
}: ComposerProps) {
  const root = useRef<HTMLDivElement>(null);
  const picker = useRef<HTMLInputElement>(null);
  const meter = useRef<HTMLDivElement>(null);
  const links = useRef(new Map<string, string>());
  const [files, setFiles] = useState<ChatFile[]>([]);
  const [problem, setProblem] = useState('');
  const [over, setOver] = useState(false);

  const focusText = () =>
    requestAnimationFrame(() => root.current?.querySelector('textarea')?.focus());

  const voice = useRecorder(
    onVoice,
    (said) => {
      onTextChange(text.trim() ? `${text.trimEnd()} ${said}` : said);
      focusText();
    },
    meter,
  );

  useEffect(() => {
    const made = links.current;
    return () => {
      for (const url of made.values()) URL.revokeObjectURL(url);
      made.clear();
    };
  }, []);

  const add = (list: Iterable<File>) => {
    const next = [...files];
    let trouble = '';
    for (const file of list) {
      if (next.length >= maxFiles) {
        trouble = say('tooMany', { count: maxFiles });
        break;
      }
      if (!accepts(file, accept)) {
        trouble = say('wrongType', { name: file.name });
        continue;
      }
      if (file.size > maxSize) {
        trouble = say('tooBig', { name: file.name, size: readSize(maxSize) });
        continue;
      }
      count += 1;
      const id = `file-${count}`;
      const url = file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined;
      if (url) links.current.set(id, url);
      next.push({ id, name: file.name, type: file.type, size: file.size, file, url });
    }
    setFiles(next);
    setProblem(trouble);
  };

  const remove = (id: string) => {
    const url = links.current.get(id);
    if (url) URL.revokeObjectURL(url);
    links.current.delete(id);
    setFiles(files.filter((file) => file.id !== id));
    setProblem('');
    focusText();
  };

  const holdsFiles = (event: DragEvent) => canAttach && event.dataTransfer.types.includes('Files');
  const message = problem || (voice.problem ? say(voice.problem) : '');
  const listening = voice.state === 'recording' || voice.state === 'writing';

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: Dropping files is an extra. The button does the same.
    <div
      ref={root}
      data-slot="ai-chat-composer"
      onDragOver={(event) => {
        if (!holdsFiles(event)) return;
        event.preventDefault();
        setOver(true);
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOver(false);
      }}
      onDrop={(event) => {
        setOver(false);
        if (!holdsFiles(event)) return;
        event.preventDefault();
        add(event.dataTransfer.files);
      }}
      className="relative"
    >
      <p role="alert" className={cn('px-3 text-destructive text-sm', message && 'pb-2')}>
        {message}
      </p>
      {listening ? (
        <div
          data-slot="ai-chat-recorder"
          className="flex min-h-14 items-center gap-2 rounded-3xl border border-input bg-card p-2 shadow-sm"
        >
          <button
            type="button"
            aria-label={say('cancelRecording')}
            onClick={() => {
              voice.cancel();
              focusText();
            }}
            className={ROUND}
          >
            <X aria-hidden="true" />
          </button>
          <span role="status" className="sr-only">
            {say(voice.state === 'writing' ? 'writing' : 'recording')}
          </span>
          {voice.state === 'writing' ? (
            <span
              aria-hidden="true"
              className="min-w-0 flex-1 truncate px-1 text-muted-foreground text-sm"
            >
              {say('writing')}
            </span>
          ) : (
            <>
              <div
                ref={meter}
                aria-hidden="true"
                className="flex h-8 min-w-0 flex-1 items-center justify-end gap-[3px] overflow-hidden"
              >
                {Array.from({ length: voice.bars }, (_, bar) => (
                  <span
                    // biome-ignore lint/suspicious/noArrayIndexKey: The bars never move.
                    key={bar}
                    className="h-full w-[3px] shrink-0 rounded-full bg-primary"
                    style={{ transform: 'scaleY(0.12)' }}
                  />
                ))}
              </div>
              <span className="w-10 text-end text-muted-foreground text-sm tabular-nums">
                {clock(voice.seconds)}
              </span>
            </>
          )}
          <button
            type="button"
            // biome-ignore lint/a11y/noAutofocus: The button that was pressed has just gone.
            autoFocus
            aria-label={say('finishRecording')}
            aria-disabled={voice.state === 'writing'}
            onClick={voice.finish}
            className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
          >
            {voice.state === 'writing' ? (
              <LoaderCircle
                aria-hidden="true"
                className="size-4 animate-spin motion-reduce:animate-none"
              />
            ) : (
              <ArrowUp aria-hidden="true" className="size-4" />
            )}
          </button>
        </div>
      ) : (
        <PromptInput
          value={text}
          onValueChange={onTextChange}
          minRows={1}
          loading={busy}
          onStop={onStop}
          models={models}
          model={model}
          onModelChange={onModelChange}
          placeholder={say('placeholder')}
          aria-label={say('placeholder')}
          onPaste={(event: ClipboardEvent<HTMLTextAreaElement>) => {
            if (!canAttach || !event.clipboardData.files.length) return;
            event.preventDefault();
            add(event.clipboardData.files);
          }}
          onSubmit={(value) => {
            onSend(value, files);
            onTextChange('');
            setFiles([]);
            setProblem('');
          }}
          attachments={
            files.length ? (
              <Files files={files} onRemove={remove} say={say} className="px-1 pt-1 pb-2" />
            ) : null
          }
          leadingAction={
            <>
              {canAttach ? (
                <Tooltip content={say('attach')} side="top">
                  <button
                    type="button"
                    aria-label={say('attach')}
                    onClick={() => picker.current?.click()}
                    className={ROUND}
                  >
                    <Paperclip aria-hidden="true" />
                  </button>
                </Tooltip>
              ) : null}
              {onVoice ? (
                <Tooltip content={say('record')} side="top">
                  <button
                    type="button"
                    aria-label={say('record')}
                    disabled={voice.state === 'starting'}
                    onClick={() => {
                      setProblem('');
                      void voice.start();
                    }}
                    className={ROUND}
                  >
                    <Mic aria-hidden="true" />
                  </button>
                </Tooltip>
              ) : null}
            </>
          }
        />
      )}
      {canAttach ? (
        <input
          ref={picker}
          type="file"
          multiple
          hidden
          accept={accept}
          onChange={(event) => {
            add(event.target.files ?? []);
            event.target.value = '';
            focusText();
          }}
        />
      ) : null}
      {over ? (
        <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center rounded-3xl border-2 border-primary border-dashed bg-card font-medium text-sm">
          {say('drop')}
        </div>
      ) : null}
    </div>
  );
}
