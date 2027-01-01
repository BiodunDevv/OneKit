'use client';

import { Camera, Link as LinkIcon, MapPin, Pencil } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  type ComponentPropsWithRef,
  type FormEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { EASE_OUT } from '@/lib/ease';
import { useMessages } from '@/lib/messages';
import { cn } from '@/lib/utils';
import { Avatar } from '@/registry/ui/avatar-group';
import { Button } from '@/registry/ui/button';
import { Input } from '@/registry/ui/input';
import { Textarea } from '@/registry/ui/textarea';

export const profileMessages = {
  edit: 'Edit profile',
  editing: 'Edit your profile',
  photo: 'Change photo',
  badPhoto: 'Choose a picture.',
  name: 'Name',
  role: 'What you do',
  place: 'Where you are',
  bio: 'About you',
  left: '{count} left',
  cancel: 'Cancel',
  save: 'Save',
  saved: 'Profile saved.',
  needed: 'Your name is needed.',
  failed: 'That did not save. Try again.',
  links: 'Links',
  work: 'Recent work',
};

export type ProfileMessages = typeof profileMessages;

export interface ProfilePerson {
  name: string;
  role?: string;
  place?: string;
  bio?: string;
  photo?: string;
  cover?: string;
  links?: { label: string; url: string }[];
}

export interface ProfileWork {
  id: string;
  title: string;
  about?: string;
  image: string;
  url?: string;
}

export interface ProfileProps extends Omit<ComponentPropsWithRef<'section'>, 'children'> {
  person: ProfilePerson;
  work?: ProfileWork[];
  onSave?: (person: ProfilePerson, photo?: File) => void | Promise<void>;
  actions?: ReactNode;
  children?: ReactNode;
  maxBio?: number;
  labels?: Partial<ProfileMessages>;
}

export function Profile({
  person: given,
  work = [],
  onSave,
  actions,
  children,
  maxBio = 160,
  labels,
  className,
  ...props
}: ProfileProps) {
  const say = useMessages('profile', profileMessages, labels);
  const still = useReducedMotion() ?? false;
  const id = useId();
  const [person, setPerson] = useState(given);
  const [source, setSource] = useState(given);
  const [draft, setDraft] = useState<ProfilePerson | null>(null);
  const [file, setFile] = useState<File>();
  const [problem, setProblem] = useState<'name' | 'photo' | 'save' | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const picker = useRef<HTMLInputElement>(null);
  const nameField = useRef<HTMLInputElement>(null);
  const editButton = useRef<HTMLButtonElement>(null);
  const pictures = useRef<string[]>([]);

  if (source !== given) {
    setSource(given);
    setPerson(given);
  }

  useEffect(() => {
    const made = pictures.current;
    return () => {
      for (const url of made) URL.revokeObjectURL(url);
      made.length = 0;
    };
  }, []);

  const shown = draft ?? person;
  const set = (change: Partial<ProfilePerson>) => {
    setDraft({ ...shown, ...change });
    setProblem(null);
  };

  const open = () => {
    setSaved(false);
    setProblem(null);
    setFile(undefined);
    setDraft(person);
    requestAnimationFrame(() => nameField.current?.focus());
  };
  const close = () => {
    setDraft(null);
    setProblem(null);
    requestAnimationFrame(() => editButton.current?.focus());
  };

  const pick = (next?: File) => {
    if (!next) return;
    if (!next.type.startsWith('image/')) {
      setProblem('photo');
      return;
    }
    const url = URL.createObjectURL(next);
    pictures.current.push(url);
    setFile(next);
    set({ photo: url });
  };

  const save = async (event: FormEvent) => {
    event.preventDefault();
    if (!draft || saving) return;
    const next = { ...draft, name: draft.name.trim() };
    if (!next.name) {
      setProblem('name');
      nameField.current?.focus();
      return;
    }
    setSaving(true);
    try {
      await onSave?.(next, file);
      setPerson(next);
      setSaved(true);
      close();
    } catch {
      setProblem('save');
    }
    setSaving(false);
  };

  return (
    <section
      aria-labelledby={`${id}-name`}
      data-slot="profile"
      className={cn('@container w-full max-w-3xl', className)}
      {...props}
    >
      <div
        data-part="picture"
        className="aspect-[3/1] max-h-56 w-full overflow-hidden rounded-3xl bg-primary"
      >
        {shown.cover ? <img src={shown.cover} alt="" className="size-full object-cover" /> : null}
      </div>

      <div className="px-1 @lg:px-6">
        <div className="-mt-10 flex items-end justify-between gap-4 @lg:-mt-12">
          <div className="relative">
            <Avatar
              name={shown.name || person.name}
              src={shown.photo}
              className="size-20 text-xl ring-4 @lg:size-28 @lg:text-3xl"
            />
            {draft ? (
              <button
                type="button"
                aria-label={say('photo')}
                onClick={() => picker.current?.click()}
                className="absolute -end-1 -bottom-1 grid size-9 place-items-center rounded-full border bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
              >
                <Camera aria-hidden="true" className="size-4" />
              </button>
            ) : null}
            <input
              ref={picker}
              type="file"
              accept="image/*"
              hidden
              onChange={(event) => {
                pick(event.target.files?.[0]);
                event.target.value = '';
              }}
            />
          </div>
          {draft ? null : (
            <div className="flex flex-wrap justify-end gap-2">
              {actions}
              {onSave ? (
                <Button ref={editButton} variant="secondary" onClick={open}>
                  <Pencil aria-hidden="true" />
                  {say('edit')}
                </Button>
              ) : null}
            </div>
          )}
        </div>
        <p role="status" className="sr-only">
          {saved ? say('saved') : ''}
        </p>

        <motion.div
          key={draft ? 'edit' : 'view'}
          initial={still || (!draft && !saved) ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: EASE_OUT }}
          className="mt-4"
        >
          {draft ? (
            <form noValidate onSubmit={save} aria-labelledby={`${id}-name`}>
              <h2 id={`${id}-name`} className="font-semibold text-xl tracking-tight">
                {say('editing')}
              </h2>
              {problem === 'photo' ? (
                <p role="alert" className="mt-2 text-destructive text-sm">
                  {say('badPhoto')}
                </p>
              ) : null}
              <div className="mt-5 grid gap-4 @md:grid-cols-2">
                <Input
                  ref={nameField}
                  label={say('name')}
                  autoComplete="name"
                  aria-required="true"
                  value={draft.name}
                  error={problem === 'name' ? say('needed') : undefined}
                  onChange={(name) => set({ name })}
                  className="@md:col-span-2"
                />
                <Input
                  label={say('role')}
                  autoComplete="organization-title"
                  value={draft.role ?? ''}
                  onChange={(role) => set({ role })}
                />
                <Input
                  label={say('place')}
                  autoComplete="off"
                  value={draft.place ?? ''}
                  onChange={(place) => set({ place })}
                />
                <div className="@md:col-span-2">
                  <div className="mb-1.5 flex items-baseline justify-between gap-3 px-1">
                    <label htmlFor={`${id}-bio`} className="font-medium text-sm">
                      {say('bio')}
                    </label>
                    <span id={`${id}-left`} className="text-muted-foreground text-xs tabular-nums">
                      {say('left', { count: maxBio - (draft.bio ?? '').length })}
                    </span>
                  </div>
                  <Textarea
                    id={`${id}-bio`}
                    aria-describedby={`${id}-left`}
                    maxLength={maxBio}
                    value={draft.bio ?? ''}
                    onChange={(event) => set({ bio: event.target.value })}
                    className="min-h-24 rounded-2xl border-border"
                  />
                </div>
              </div>
              {problem === 'save' ? (
                <p role="alert" className="mt-4 text-destructive text-sm">
                  {say('failed')}
                </p>
              ) : null}
              <div className="mt-5 flex justify-end gap-2">
                <Button type="button" variant="ghost" onClick={() => !saving && close()}>
                  {say('cancel')}
                </Button>
                <Button type="submit" loading={saving}>
                  {say('save')}
                </Button>
              </div>
            </form>
          ) : (
            <>
              <h2
                id={`${id}-name`}
                className="text-balance font-semibold text-2xl tracking-tight [overflow-wrap:anywhere]"
              >
                {person.name}
              </h2>
              {person.role || person.place ? (
                <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground text-sm">
                  {person.role ? <span>{person.role}</span> : null}
                  {person.place ? (
                    <span className="inline-flex items-center gap-1">
                      <MapPin aria-hidden="true" className="size-3.5" />
                      {person.place}
                    </span>
                  ) : null}
                </p>
              ) : null}
              {person.bio ? (
                <p className="mt-4 max-w-prose whitespace-pre-line text-pretty text-sm leading-6">
                  {person.bio}
                </p>
              ) : null}
              {person.links?.length ? (
                <ul aria-label={say('links')} className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
                  {person.links.map((link) => (
                    <li key={link.url}>
                      <a
                        href={link.url}
                        className="inline-flex min-h-8 items-center gap-1.5 rounded font-medium text-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                      >
                        <LinkIcon aria-hidden="true" className="size-3.5 text-muted-foreground" />
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </>
          )}
        </motion.div>

        {work.length ? (
          <div className="mt-8">
            <h3 className="font-semibold text-base tracking-tight">{say('work')}</h3>
            <ul className="mt-3 grid grid-cols-2 gap-3 @lg:grid-cols-3">
              {work.map((piece) => {
                const face = (
                  <>
                    <span className="block aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
                      <img
                        src={piece.image}
                        alt=""
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                      />
                    </span>
                    <span className="mt-2 block truncate px-1 font-medium text-sm">
                      {piece.title}
                    </span>
                    {piece.about ? (
                      <span className="block truncate px-1 text-muted-foreground text-xs">
                        {piece.about}
                      </span>
                    ) : null}
                  </>
                );
                return (
                  <li key={piece.id} className="min-w-0">
                    {piece.url ? (
                      <a
                        href={piece.url}
                        className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
                      >
                        {face}
                      </a>
                    ) : (
                      face
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}
