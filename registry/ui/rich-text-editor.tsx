'use client';

import { type Editor, EditorContent, useEditor, useEditorState } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import {
  Bold,
  Check,
  ChevronDown,
  Code,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  Quote,
  Redo2,
  SquareCode,
  Strikethrough,
  Underline,
  Undo2,
  Unlink,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { type ComponentType, type KeyboardEvent, useEffect, useId, useRef, useState } from 'react';
import { EASE_OUT } from '@/lib/ease';
import { cn } from '@/lib/utils';
import { useMessages } from '@/registry/lib/i18n';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/registry/ui/dropdown-menu';

export const richTextEditorMessages = {
  label: 'Text',
  placeholder: 'Write something',
  toolbar: 'Formatting',
  style: 'Text style, {name}',
  text: 'Text',
  heading1: 'Title',
  heading2: 'Heading',
  heading3: 'Subheading',
  bold: 'Bold',
  italic: 'Italic',
  underline: 'Underline',
  strike: 'Strikethrough',
  code: 'Code',
  link: 'Link',
  bulletList: 'Bulleted list',
  orderedList: 'Numbered list',
  blockquote: 'Quote',
  codeBlock: 'Code block',
  divider: 'Divider',
  undo: 'Undo',
  redo: 'Redo',
  address: 'Web address',
  apply: 'Add link',
  unlink: 'Remove link',
  badLink: 'Enter a full web address.',
  words: '{count} words',
  characters: '{count} of {max}',
};

export type RichTextEditorMessages = typeof richTextEditorMessages;
type Key = keyof RichTextEditorMessages;

export interface RichTextEditorProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (html: string, text: string) => void;
  placeholder?: string;
  maxLength?: number;
  disabled?: boolean;
  id?: string;
  name?: string;
  onBlur?: () => void;
  className?: string;
  contentClassName?: string;
  labels?: Partial<RichTextEditorMessages>;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean;
}

const styles = ['text', 'heading1', 'heading2', 'heading3'] as const;

const address = (text: string) => {
  const given = text.trim();
  if (/^(mailto|tel):\S+$/i.test(given)) return given;
  const full = /^https?:\/\//i.test(given) ? given : `https://${given}`;
  try {
    const url = new URL(full);
    return url.hostname.includes('.') && !/\s/.test(given) ? url.href : null;
  } catch {
    return null;
  }
};

const html = (editor: Editor) => (editor.isEmpty ? '' : editor.getHTML());

const prose =
  '[&_.ProseMirror]:min-h-36 [&_.ProseMirror]:px-4 [&_.ProseMirror]:py-3.5 [&_.ProseMirror]:outline-none [&_a]:text-ring [&_a]:underline [&_a]:underline-offset-4 [&_blockquote]:border-l-2 [&_blockquote]:border-ember-via [&_blockquote]:pl-4 [&_blockquote]:text-muted-foreground [&_code]:rounded-md [&_code]:bg-foreground/[0.07] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.9em] [&_h1]:font-semibold [&_h1]:text-2xl [&_h1]:tracking-tight [&_h2]:font-semibold [&_h2]:text-xl [&_h2]:tracking-tight [&_h3]:font-semibold [&_h3]:text-base [&_hr]:my-5 [&_hr.ProseMirror-selectednode]:border-ring [&_li>p]:my-0.5 [&_ol]:list-decimal [&_ol]:pl-6 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-foreground/[0.06] [&_pre]:p-3.5 [&_pre]:text-sm [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_ul]:list-disc [&_ul]:pl-6 [&_.ProseMirror>*+*]:mt-2.5';

export function RichTextEditor({
  value,
  defaultValue = '',
  onValueChange,
  placeholder,
  maxLength,
  disabled = false,
  id: idProp,
  name,
  onBlur,
  className,
  contentClassName,
  labels,
  'aria-label': ariaLabel,
  'aria-labelledby': labelledBy,
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
}: RichTextEditorProps) {
  const t = useMessages('richTextEditor', richTextEditorMessages, labels);
  const still = useReducedMotion();
  const own = useId();
  const id = idProp ?? own;
  const [linking, setLinking] = useState(false);
  const [url, setUrl] = useState('');
  const [bad, setBad] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const latest = useRef({ onValueChange, onBlur });

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
        link: { openOnClick: false, defaultProtocol: 'https' },
      }),
    ],
    content: value ?? defaultValue,
    editable: !disabled,
    immediatelyRender: false,
    editorProps: {
      attributes: { role: 'textbox', 'aria-multiline': 'true' },
    },
    onCreate: ({ editor: now }) => now.view.dispatch(now.state.tr.setMeta('addToHistory', false)),
    onUpdate: ({ editor: now }) => latest.current.onValueChange?.(html(now), now.getText()),
    onBlur: () => latest.current.onBlur?.(),
  });

  useEffect(() => {
    latest.current = { onValueChange, onBlur };
  });

  useEffect(() => {
    if (!editor || value === undefined || value === html(editor)) return;
    editor.commands.setContent(value, { emitUpdate: false });
  }, [editor, value]);

  useEffect(() => {
    if (editor && editor.isEditable === disabled) editor.setEditable(!disabled, false);
  }, [disabled, editor]);

  useEffect(() => {
    const box = editor?.view.dom;
    if (!box) return;
    const facts: Record<string, string | undefined> = {
      id,
      'aria-label': labelledBy ? undefined : (ariaLabel ?? t('label')),
      'aria-labelledby': labelledBy,
      'aria-describedby': describedBy,
      'aria-invalid': invalid ? 'true' : undefined,
      'aria-disabled': disabled ? 'true' : undefined,
    };
    for (const [key, fact] of Object.entries(facts))
      if (fact) box.setAttribute(key, fact);
      else box.removeAttribute(key);
  }, [ariaLabel, describedBy, disabled, editor, id, invalid, labelledBy, t]);

  const now = useEditorState({
    editor,
    selector: ({ editor: at }) => {
      if (!at) return null;
      const text = at.getText();
      return {
        empty: at.isEmpty,
        html: html(at),
        words: text.trim() ? text.trim().split(/\s+/).length : 0,
        characters: text.length,
        style: at.isActive('heading', { level: 1 })
          ? styles[1]
          : at.isActive('heading', { level: 2 })
            ? styles[2]
            : at.isActive('heading', { level: 3 })
              ? styles[3]
              : styles[0],
        bold: at.isActive('bold'),
        italic: at.isActive('italic'),
        underline: at.isActive('underline'),
        strike: at.isActive('strike'),
        code: at.isActive('code'),
        link: at.isActive('link'),
        bulletList: at.isActive('bulletList'),
        orderedList: at.isActive('orderedList'),
        blockquote: at.isActive('blockquote'),
        codeBlock: at.isActive('codeBlock'),
        undo: at.can().undo(),
        redo: at.can().redo(),
      };
    },
  });

  const run = () => editor?.chain().focus();

  const setStyle = (style: (typeof styles)[number]) => {
    if (style === 'text') run()?.setParagraph().run();
    else
      run()
        ?.setHeading({ level: Number(style.at(-1)) as 1 | 2 | 3 })
        .run();
  };

  const startLink = () => {
    setUrl(String(editor?.getAttributes('link').href ?? ''));
    setBad(false);
    setLinking(true);
    requestAnimationFrame(() => field.current?.focus());
  };
  const endLink = () => {
    setLinking(false);
    editor?.commands.focus();
  };
  const addLink = () => {
    const href = address(url);
    if (!href) {
      setBad(true);
      return;
    }
    const chain = run()?.extendMarkRange('link');
    if (editor?.state.selection.empty && !now?.link)
      chain
        ?.insertContent({
          type: 'text',
          text: url.trim(),
          marks: [{ type: 'link', attrs: { href } }],
        })
        .run();
    else chain?.setLink({ href }).run();
    setLinking(false);
  };

  const groups: { key: Key; icon: ComponentType<{ className?: string }>; act: () => void }[][] = [
    [
      { key: 'bold', icon: Bold, act: () => run()?.toggleBold().run() },
      { key: 'italic', icon: Italic, act: () => run()?.toggleItalic().run() },
      { key: 'underline', icon: Underline, act: () => run()?.toggleUnderline().run() },
      { key: 'strike', icon: Strikethrough, act: () => run()?.toggleStrike().run() },
      { key: 'code', icon: Code, act: () => run()?.toggleCode().run() },
      { key: 'link', icon: Link2, act: () => (linking ? endLink() : startLink()) },
    ],
    [
      { key: 'bulletList', icon: List, act: () => run()?.toggleBulletList().run() },
      { key: 'orderedList', icon: ListOrdered, act: () => run()?.toggleOrderedList().run() },
      { key: 'blockquote', icon: Quote, act: () => run()?.toggleBlockquote().run() },
      { key: 'codeBlock', icon: SquareCode, act: () => run()?.toggleCodeBlock().run() },
      { key: 'divider', icon: Minus, act: () => run()?.setHorizontalRule().run() },
    ],
    [
      { key: 'undo', icon: Undo2, act: () => run()?.undo().run() },
      { key: 'redo', icon: Redo2, act: () => run()?.redo().run() },
    ],
  ];

  const onBarKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1, Home: 0, End: 0 }[event.key];
    if (step === undefined || (event.target as Element).closest('[role=menu]')) return;
    const all = [
      ...(bar.current?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)') ?? []),
    ];
    const at = all.indexOf(document.activeElement as HTMLButtonElement);
    if (at < 0) return;
    event.preventDefault();
    const to =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? all.length - 1
          : (at + step + all.length) % all.length;
    all[to]?.focus();
  };

  const over = maxLength !== undefined && (now?.characters ?? 0) > maxLength;
  const button =
    'grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-35 aria-pressed:bg-primary/10 aria-pressed:text-foreground [&_svg]:size-4';

  return (
    <div
      data-part="panel"
      className={cn(
        'w-full overflow-hidden rounded-2xl border bg-card text-foreground transition-[border-color,box-shadow] has-[.ProseMirror-focused]:border-foreground/40 has-[.ProseMirror-focused]:ring-2 has-[.ProseMirror-focused]:ring-ring/40',
        (invalid || over) && 'border-destructive',
        disabled && 'opacity-60',
        className,
      )}
    >
      <div
        ref={bar}
        role="toolbar"
        aria-label={t('toolbar')}
        aria-controls={editor ? id : undefined}
        onKeyDown={onBarKey}
        className={cn(
          'flex items-center gap-0.5 border-b p-1.5 [scrollbar-width:none]',
          editor ? 'overflow-x-auto' : 'overflow-hidden',
        )}
      >
        <DropdownMenu>
          <DropdownMenuTrigger>
            <button
              type="button"
              disabled={disabled || !editor}
              aria-label={t('style', { name: t(now?.style ?? 'text') })}
              className="flex h-9 w-32 shrink-0 items-center justify-between gap-2 rounded-full px-3 text-sm transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
            >
              {t(now?.style ?? 'text')}
              <ChevronDown aria-hidden="true" className="size-3.5 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="min-w-44">
            {styles.map((style) => (
              <DropdownMenuItem key={style} onSelect={() => setStyle(style)}>
                <span
                  className={cn(
                    style === 'heading1' && 'font-semibold text-xl',
                    style === 'heading2' && 'font-semibold text-lg',
                    style === 'heading3' && 'font-semibold',
                  )}
                >
                  {t(style)}
                </span>
                {now?.style === style ? (
                  <Check aria-hidden="true" className="ml-auto size-4" />
                ) : null}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        {groups.map((group, at) => (
          <span
            key={group[0]?.key}
            className={cn(
              'flex shrink-0 items-center gap-0.5 border-l pl-1.5 ml-1',
              at === groups.length - 1 && 'sm:ml-auto sm:border-l-0',
            )}
          >
            {group.map(({ key, icon: Icon, act }) => {
              const once = key === 'undo' || key === 'redo' || key === 'divider';
              const on = Boolean(now?.[key as 'bold']);
              return (
                <button
                  key={key}
                  type="button"
                  title={t(key)}
                  aria-label={t(key)}
                  aria-pressed={once ? undefined : on}
                  aria-expanded={key === 'link' ? linking : undefined}
                  disabled={
                    disabled || !editor || ((key === 'undo' || key === 'redo') && !now?.[key])
                  }
                  onPointerDown={(event) => event.preventDefault()}
                  onClick={act}
                  className={button}
                >
                  <Icon aria-hidden="true" className="size-4" />
                </button>
              );
            })}
          </span>
        ))}
      </div>
      <AnimatePresence initial={false}>
        {linking ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: still ? 0 : 0.2, ease: EASE_OUT }}
            className="overflow-hidden border-b"
          >
            <div className="flex items-center gap-1 p-1.5 pl-4">
              <input
                ref={field}
                type="url"
                inputMode="url"
                autoComplete="off"
                aria-label={t('address')}
                aria-invalid={bad || undefined}
                aria-describedby={bad ? `${id}-link` : undefined}
                placeholder="example.com"
                value={url}
                onChange={(event) => {
                  setBad(false);
                  setUrl(event.target.value);
                }}
                onKeyDown={(event) => {
                  if (event.key !== 'Escape' && event.key !== 'Enter') return;
                  event.preventDefault();
                  event.stopPropagation();
                  if (event.key === 'Enter') addLink();
                  else endLink();
                }}
                className="h-9 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-sm"
              />
              {bad ? (
                <span id={`${id}-link`} role="alert" className="text-destructive text-xs">
                  {t('badLink')}
                </span>
              ) : null}
              {now?.link ? (
                <button
                  type="button"
                  aria-label={t('unlink')}
                  onClick={() => {
                    run()?.extendMarkRange('link').unsetLink().run();
                    setLinking(false);
                  }}
                  className={button}
                >
                  <Unlink aria-hidden="true" />
                </button>
              ) : null}
              <button
                type="button"
                onClick={addLink}
                className="h-9 shrink-0 rounded-full bg-primary px-4 font-medium text-primary-foreground text-sm focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
              >
                {t('apply')}
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
      <div className="relative">
        {!now || now.empty ? (
          <p
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-3.5 text-muted-foreground"
          >
            {placeholder ?? t('placeholder')}
          </p>
        ) : null}
        <EditorContent
          editor={editor}
          className={cn('min-h-36 max-h-96 overflow-y-auto leading-7', prose, contentClassName)}
        />
      </div>
      <p
        className={cn(
          'flex justify-end gap-3 px-4 pb-2.5 text-muted-foreground text-xs tabular-nums',
          over && 'text-destructive',
        )}
      >
        <span>{t('words', { count: now?.words ?? 0 })}</span>
        {maxLength === undefined ? null : (
          <span role={over ? 'alert' : undefined}>
            {t('characters', { count: now?.characters ?? 0, max: maxLength })}
          </span>
        )}
      </p>
      {name ? <input type="hidden" name={name} value={now?.html ?? defaultValue} /> : null}
    </div>
  );
}
