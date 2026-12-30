'use client';

import { FileText, ImagePlus, Paperclip, UploadCloud, X } from 'lucide-react';
import { type ChangeEvent, type DragEvent, useEffect, useId, useState } from 'react';
import { cn } from '@/lib/utils';

export interface UploadProps {
  /** How the picker looks. */
  variant?: 'drop' | 'row' | 'avatar' | 'gallery';
  onFiles?: (files: File[]) => void;
  accept?: string;
  className?: string;
}

const size = (bytes: number) =>
  bytes < 1_000_000
    ? `${Math.max(1, Math.round(bytes / 1000))} KB`
    : `${(bytes / 1_000_000).toFixed(1)} MB`;

const keys = new WeakMap<File, string>();
function keyOf(file: File) {
  const known = keys.get(file);
  if (known) return known;
  const made = crypto.randomUUID();
  keys.set(file, made);
  return made;
}

function useLinks(files: File[]) {
  const [links, setLinks] = useState<string[]>([]);
  useEffect(() => {
    const next = files.map((file) =>
      file.type.startsWith('image/') ? URL.createObjectURL(file) : '',
    );
    setLinks(next);
    return () => {
      for (const link of next) if (link) URL.revokeObjectURL(link);
    };
  }, [files]);
  return links;
}

const remove =
  'grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring';

export function Upload({ variant = 'drop', onFiles, accept, className }: UploadProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [over, setOver] = useState(false);
  const id = useId();
  const links = useLinks(files);
  const one = variant === 'avatar';
  const pictures = one || variant === 'gallery';

  const take = (list: FileList | null) => {
    if (!list?.length) return;
    const next = one ? [...list].slice(0, 1) : [...files, ...list];
    setFiles(next);
    onFiles?.(next);
  };
  const drop = (index: number) => {
    const next = files.filter((_, at) => at !== index);
    setFiles(next);
    onFiles?.(next);
  };
  const zone = {
    onDragOver: (event: DragEvent) => {
      event.preventDefault();
      setOver(true);
    },
    onDragLeave: () => setOver(false),
    onDrop: (event: DragEvent) => {
      event.preventDefault();
      setOver(false);
      take(event.dataTransfer.files);
    },
  };
  const input = (
    <input
      id={id}
      type="file"
      accept={accept ?? (pictures ? 'image/*' : undefined)}
      multiple={!one}
      className="peer sr-only"
      onChange={(event: ChangeEvent<HTMLInputElement>) => {
        take(event.target.files);
        event.target.value = '';
      }}
    />
  );
  const ring =
    'cursor-pointer transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-ring peer-focus-visible:outline-offset-2 hover:border-ring';

  return (
    <div className={cn('flex w-full max-w-sm flex-col gap-3 text-foreground', className)}>
      {variant === 'drop' ? (
        <div>
          {input}
          <label
            htmlFor={id}
            {...zone}
            className={cn(
              'flex flex-col items-center gap-2 rounded-3xl border border-input border-dashed bg-card p-8 text-center',
              ring,
              over && 'border-ring bg-muted',
            )}
          >
            <span className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground">
              <UploadCloud aria-hidden="true" className="size-5" />
            </span>
            <span className="font-medium text-sm">Drop files here</span>
            <span className="text-muted-foreground text-xs">or choose from your device</span>
          </label>
        </div>
      ) : null}

      {variant === 'row' ? (
        <div>
          {input}
          <label
            htmlFor={id}
            {...zone}
            className={cn(
              'flex items-center gap-3 rounded-full border border-input bg-card py-1.5 pr-1.5 pl-4',
              ring,
              over && 'border-ring bg-muted',
            )}
          >
            <Paperclip aria-hidden="true" className="size-4 text-muted-foreground" />
            <span className="flex-1 truncate text-muted-foreground text-sm">
              {files.length ? `${files.length} attached` : 'Attach a file'}
            </span>
            <span className="rounded-full bg-primary px-4 py-2 font-medium text-primary-foreground text-xs">
              Browse
            </span>
          </label>
        </div>
      ) : null}

      {variant === 'avatar' ? (
        <div className="flex items-center gap-4">
          {input}
          <label
            htmlFor={id}
            {...zone}
            className={cn(
              'grid size-24 shrink-0 place-items-center overflow-hidden rounded-full border border-input border-dashed bg-card',
              ring,
              over && 'border-ring bg-muted',
            )}
          >
            {links[0] ? (
              <img src={links[0]} alt="Preview of your choice" className="size-full object-cover" />
            ) : (
              <ImagePlus aria-hidden="true" className="size-6 text-muted-foreground" />
            )}
            <span className="sr-only">Choose a profile picture</span>
          </label>
          <p className="text-sm">
            <span className="block font-medium">Profile picture</span>
            <span className="text-muted-foreground text-xs">A square image looks best.</span>
          </p>
        </div>
      ) : null}

      {variant === 'gallery' ? (
        <ul className="grid grid-cols-3 gap-2">
          {files.map((file, index) => (
            <li key={keyOf(file)} className="relative aspect-square">
              <img
                src={links[index]}
                alt={file.name}
                className="size-full rounded-2xl border border-border object-cover"
              />
              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                onClick={() => drop(index)}
                className={cn(remove, 'absolute top-1 right-1 bg-background')}
              >
                <X aria-hidden="true" className="size-3.5" />
              </button>
            </li>
          ))}
          <li className="aspect-square">
            {input}
            <label
              htmlFor={id}
              {...zone}
              className={cn(
                'grid size-full place-items-center rounded-2xl border border-input border-dashed bg-card',
                ring,
                over && 'border-ring bg-muted',
              )}
            >
              <ImagePlus aria-hidden="true" className="size-6 text-muted-foreground" />
              <span className="sr-only">Add pictures</span>
            </label>
          </li>
        </ul>
      ) : null}

      {!pictures && files.length ? (
        <ul className="flex flex-col gap-2">
          {files.map((file, index) => (
            <li
              key={keyOf(file)}
              className="flex items-center gap-3 rounded-2xl border border-border bg-card px-3 py-2"
            >
              <FileText aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium text-sm">{file.name}</span>
                <span className="block text-muted-foreground text-xs">{size(file.size)}</span>
              </span>
              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                onClick={() => drop(index)}
                className={remove}
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <p role="status" className="sr-only">
        {files.length ? `${files.length} selected` : ''}
      </p>
    </div>
  );
}
