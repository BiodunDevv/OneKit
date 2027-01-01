'use client';

import { FileText, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SPRING_LAYOUT } from '@/lib/ease';
import { cn } from '@/lib/utils';
import type { Say } from './messages';
import type { ChatFile } from './types';

export const readSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${Math.round((bytes / 1024 / 1024) * 10) / 10} MB`;
};

export const accepts = (file: Pick<File, 'name' | 'type'>, accept?: string) =>
  !accept ||
  accept.split(',').some((raw) => {
    const rule = raw.trim().toLowerCase();
    if (rule.startsWith('.')) return file.name.toLowerCase().endsWith(rule);
    if (rule.endsWith('/*')) return file.type.toLowerCase().startsWith(rule.slice(0, -1));
    return file.type.toLowerCase() === rule;
  });

export function Files({
  files,
  onRemove,
  say,
  className,
}: {
  files: ChatFile[];
  onRemove?: (id: string) => void;
  say: Say;
  className?: string;
}) {
  const still = useReducedMotion() ?? false;
  return (
    <ul aria-label={say('attached')} className={cn('flex flex-wrap gap-2', className)}>
      <AnimatePresence initial={false} mode="popLayout">
        {files.map((file) => (
          <motion.li
            key={file.id}
            layout={still ? false : 'position'}
            initial={{ opacity: 0, scale: still ? 1 : 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: still ? 1 : 0.9 }}
            transition={still ? { duration: 0.1 } : SPRING_LAYOUT}
            className="flex h-12 min-w-0 max-w-56 items-center gap-2.5 rounded-xl border bg-background p-1.5"
          >
            {file.url && file.type.startsWith('image/') ? (
              <img src={file.url} alt="" className="size-9 shrink-0 rounded-lg object-cover" />
            ) : (
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">
                <FileText aria-hidden="true" className="size-4" />
              </span>
            )}
            <span className="min-w-0 flex-1 pe-1.5 text-start">
              <span className="block truncate font-medium text-xs leading-4">{file.name}</span>
              <span className="block text-muted-foreground text-xs leading-4">
                {readSize(file.size)}
              </span>
            </span>
            {onRemove ? (
              <button
                type="button"
                aria-label={say('removeFile', { name: file.name })}
                onClick={() => onRemove(file.id)}
                className="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              >
                <X aria-hidden="true" className="size-3.5" />
              </button>
            ) : null}
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
