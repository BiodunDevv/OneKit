'use client';

import { Plus, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { type KeyboardEvent, type Ref, useId, useRef, useState } from 'react';
import { EASE_OUT, SPRING_LAYOUT } from '@/lib/ease';
import { mergeRefs } from '@/lib/merge-refs';
import { cn } from '@/lib/utils';
import { useMessages } from '@/registry/lib/i18n';

export const tagsInputMessages = {
  placeholder: 'Type and press Enter',
  remove: 'Remove {tag}',
  added: '{tag} added.',
  removed: '{tag} removed.',
  repeated: '{tag} is already there.',
  full: 'You can add up to {max}.',
  suggestions: 'Suggestions',
};

export type TagsInputMessages = typeof tagsInputMessages;

export interface TagsInputProps {
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (tags: string[]) => void;
  suggestions?: string[];
  max?: number;
  validate?: (tag: string) => string | undefined;
  disabled?: boolean;
  id?: string;
  name?: string;
  placeholder?: string;
  onBlur?: () => void;
  className?: string;
  labels?: Partial<TagsInputMessages>;
  ref?: Ref<HTMLInputElement>;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean;
}

const same = (a: string, b: string) => a.toLocaleLowerCase() === b.toLocaleLowerCase();

export function TagsInput({
  value: given,
  defaultValue = [],
  onValueChange,
  suggestions = [],
  max,
  validate,
  disabled = false,
  id: idProp,
  name,
  placeholder,
  onBlur,
  className,
  labels,
  ref,
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
  ...aria
}: TagsInputProps) {
  const t = useMessages('tagsInput', tagsInputMessages, labels);
  const reduce = useReducedMotion() ?? false;
  const own = useId();
  const id = idProp ?? own;
  const [inner, setInner] = useState(defaultValue);
  const tags = given ?? inner;
  const [text, setText] = useState('');
  const [note, setNote] = useState<{ text: string; bad: boolean; tag?: string } | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const full = max !== undefined && tags.length >= max;

  const change = (next: string[]) => {
    if (given === undefined) setInner(next);
    onValueChange?.(next);
  };

  const add = (words: string[]) => {
    const next = [...tags];
    let last: typeof note = null;
    let kept = '';
    for (const word of words) {
      const tag = word.trim().replace(/\s+/g, ' ');
      if (!tag) continue;
      const repeated = next.find((item) => same(item, tag));
      const wrong = validate?.(tag);
      if (repeated) last = { text: t('repeated', { tag: repeated }), bad: true, tag: repeated };
      else if (max !== undefined && next.length >= max)
        last = { text: t('full', { max }), bad: true };
      else if (wrong) {
        last = { text: wrong, bad: true };
        kept = tag;
      } else {
        next.push(tag);
        last = { text: t('added', { tag }), bad: false };
      }
    }
    if (next.length !== tags.length) change(next);
    setNote(last);
    setText(kept);
  };

  const remove = (index: number, focus: 'input' | 'near' = 'near') => {
    const tag = tags[index];
    if (tag === undefined) return;
    change(tags.filter((_, at) => at !== index));
    setNote({ text: t('removed', { tag }), bad: false });
    if (focus === 'input' || tags.length === 1) input.current?.focus();
    else focusTag(index === tags.length - 1 ? index - 1 : index + 1);
  };

  const buttons = () => [
    ...(list.current?.querySelectorAll<HTMLButtonElement>('button[data-tag]') ?? []),
  ];
  const focusTag = (index: number) => {
    const all = buttons();
    if (index >= all.length) input.current?.focus();
    else all[Math.max(index, 0)]?.focus();
  };

  const onInputKey = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Enter' || event.key === ',') {
      if (event.key === 'Enter' && !text.trim()) return;
      event.preventDefault();
      add([text]);
    } else if (event.key === 'Backspace' && !text) {
      event.preventDefault();
      remove(tags.length - 1, 'input');
    } else if (event.key === 'ArrowLeft' && event.currentTarget.selectionStart === 0) {
      if (!tags.length) return;
      event.preventDefault();
      focusTag(tags.length - 1);
    }
  };

  const onTagKey = (event: KeyboardEvent, index: number) => {
    const moves: Record<string, () => void> = {
      ArrowLeft: () => focusTag(index - 1),
      ArrowRight: () => focusTag(index + 1),
      Home: () => focusTag(0),
      End: () => input.current?.focus(),
      Backspace: () => remove(index),
      Delete: () => remove(index),
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    move();
  };

  const offered = suggestions.filter((word) => !tags.some((tag) => same(tag, word)));

  return (
    <div className={cn('flex w-full flex-col gap-2', className)}>
      <div
        onPointerDown={(event) => {
          if ((event.target as Element).closest('button, input')) return;
          event.preventDefault();
          input.current?.focus();
        }}
        className={cn(
          'flex min-h-11 w-full cursor-text flex-wrap items-center gap-1.5 rounded-[1.375rem] border border-border px-2 py-1.5 transition-[border-color,box-shadow] hover:border-foreground/30 focus-within:border-foreground/40 focus-within:ring-2 focus-within:ring-ring/40',
          invalid && 'border-destructive',
          disabled && 'cursor-not-allowed opacity-60',
        )}
      >
        <ul ref={list} className="contents">
          <AnimatePresence initial={false} mode="popLayout">
            {tags.map((tag, index) => (
              <motion.li
                key={tag}
                layout={reduce ? false : 'position'}
                initial={{ opacity: 0, scale: reduce ? 1 : 0.8 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: note?.tag === tag && !reduce ? [0, -4, 4, -2, 0] : 0,
                }}
                exit={{ opacity: 0, scale: reduce ? 1 : 0.8, transition: { duration: 0.12 } }}
                transition={{
                  layout: SPRING_LAYOUT,
                  duration: 0.24,
                  ease: EASE_OUT,
                }}
                className="inline-flex h-7 max-w-full items-center rounded-full bg-primary/10 pl-3 font-medium text-xs"
              >
                <span className="truncate">{tag}</span>
                <button
                  type="button"
                  data-tag=""
                  tabIndex={-1}
                  disabled={disabled}
                  aria-label={t('remove', { tag })}
                  onClick={() => remove(index, 'input')}
                  onKeyDown={(event) => onTagKey(event, index)}
                  className="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2"
                >
                  <X aria-hidden="true" className="size-3" />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <span className="flex min-w-24 flex-1 items-center">
          <input
            {...aria}
            ref={mergeRefs(ref, input)}
            id={id}
            type="text"
            autoComplete="off"
            enterKeyHint="done"
            disabled={disabled}
            aria-invalid={invalid || undefined}
            aria-describedby={cn(`${id}-note`, describedBy)}
            value={text}
            placeholder={tags.length ? '' : (placeholder ?? t('placeholder'))}
            onChange={(event) => {
              setNote(null);
              setText(event.target.value);
            }}
            onPaste={(event) => {
              const pasted = event.clipboardData.getData('text');
              if (!/[,;\n\t]/.test(pasted)) return;
              event.preventDefault();
              add(`${text}${pasted}`.split(/[,;\n\t]+/));
            }}
            onKeyDown={onInputKey}
            onBlur={() => {
              if (text.trim()) add([text]);
              onBlur?.();
            }}
            className="h-7 w-full min-w-0 flex-1 bg-transparent px-1.5 text-base outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed sm:text-sm"
          />
          {max === undefined ? null : (
            <span aria-hidden="true" className="px-1.5 text-muted-foreground text-xs tabular-nums">
              {tags.length}/{max}
            </span>
          )}
        </span>
        {name ? tags.map((tag) => <input key={tag} type="hidden" name={name} value={tag} />) : null}
      </div>
      <p
        id={`${id}-note`}
        role="status"
        className={cn('px-1 text-xs', note?.bad ? 'text-destructive' : 'sr-only')}
      >
        {note?.text}
      </p>
      {offered.length && !full && !disabled ? (
        // biome-ignore lint/a11y/useSemanticElements: a row of buttons
        <div role="group" aria-label={t('suggestions')} className="flex flex-wrap gap-1.5">
          {offered.map((word) => (
            <button
              key={word}
              type="button"
              onClick={() => add([word])}
              className="inline-flex h-8 items-center gap-1 rounded-full border border-dashed px-2.5 text-muted-foreground text-xs transition-colors hover:border-foreground/40 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              <Plus aria-hidden="true" className="size-3" />
              {word}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
