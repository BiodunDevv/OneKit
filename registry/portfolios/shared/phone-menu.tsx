'use client';

import { X } from 'lucide-react';
import { type ElementType, type ReactNode, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

export interface PhoneMenuItem {
  label: string;
  href: string;
  about?: string;
  items?: { label: string; href: string; picture?: ReactNode }[];
}

export interface PhoneMenuProps {
  items: PhoneMenuItem[];
  current?: string;
  label: string;
  closeLabel: string;
  link: ElementType;
  title?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function PhoneMenu({
  items,
  current,
  label,
  closeLabel,
  link: Link,
  title,
  action,
  className,
}: PhoneMenuProps) {
  const sheet = useRef<HTMLDialogElement>(null);
  const close = () => sheet.current?.close();

  useEffect(() => {
    const wide = matchMedia('(min-width: 64rem)');
    const leave = () => wide.matches && sheet.current?.close();
    wide.addEventListener?.('change', leave);
    return () => wide.removeEventListener?.('change', leave);
  }, []);

  return (
    <>
      <button
        type="button"
        aria-label={label}
        aria-haspopup="dialog"
        onClick={() => sheet.current?.showModal()}
        className={cn(
          'grid size-11 place-items-center rounded-full transition-colors hover:bg-foreground/10 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2',
          className,
        )}
      >
        <span aria-hidden="true" className="flex w-5 flex-col gap-1.5">
          <span className="h-0.5 rounded-full bg-current" />
          <span className="h-0.5 rounded-full bg-current" />
        </span>
      </button>
      <dialog
        ref={sheet}
        aria-label={label}
        data-lenis-prevent=""
        className="m-0 h-dvh max-h-none w-full max-w-none flex-col overscroll-contain bg-background text-foreground opacity-0 transition-[opacity,translate,display,overlay] transition-discrete duration-300 ease-out -translate-y-3 open:flex open:translate-y-0 open:opacity-100 motion-reduce:transition-none starting:open:-translate-y-3 starting:open:opacity-0"
      >
        <div className="flex h-16 shrink-0 items-center justify-between px-5">
          <div className="flex items-center gap-2.5 font-semibold text-lg tracking-tight">
            {title}
          </div>
          <button
            type="button"
            aria-label={closeLabel}
            onClick={close}
            className="grid size-11 place-items-center rounded-full bg-muted transition-colors hover:bg-muted/70 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        <nav aria-label={label} className="flex-1 px-5 pt-4">
          <ul>
            {items.map((item) => (
              <li key={item.label} className="border-border border-b">
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={current === item.href ? 'page' : undefined}
                  className="flex min-h-16 items-center font-semibold text-3xl tracking-tight focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {item.label}
                </Link>
                {item.items ? (
                  <ul className="-mt-1 grid grid-cols-2 gap-x-4 pb-4">
                    {item.items.map((inner) => (
                      <li key={inner.href}>
                        <Link
                          href={inner.href}
                          onClick={close}
                          aria-current={current === inner.href ? 'page' : undefined}
                          className="flex min-h-11 items-center gap-3 text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring aria-[current=page]:text-foreground"
                        >
                          {inner.picture ? (
                            <span
                              aria-hidden="true"
                              className="my-1.5 size-10 shrink-0 overflow-hidden rounded-xl bg-muted"
                            >
                              {inner.picture}
                            </span>
                          ) : null}
                          {inner.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>
        {action ? (
          // biome-ignore lint/a11y/useKeyWithClickEvents: pressing Enter on a link is also a click
          // biome-ignore lint/a11y/noStaticElementInteractions: it only closes after a link inside it
          <div className="p-5" onClick={close}>
            {action}
          </div>
        ) : null}
      </dialog>
    </>
  );
}
