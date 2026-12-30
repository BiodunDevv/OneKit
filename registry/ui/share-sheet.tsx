'use client';

import {
  ArrowLeft,
  Check,
  Download,
  Ellipsis,
  Link2,
  Mail,
  MessageCircle,
  QrCode,
  Send,
  Share2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import qrcode from 'qrcode-generator';
import {
  type ComponentPropsWithRef,
  type ReactNode,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { EASE_OUT } from '@/lib/ease';
import { PresenceGate } from '@/lib/presence-gate';
import { useScrollLock } from '@/lib/scroll-lock';
import { useFocusTrap } from '@/lib/use-focus-trap';
import { cn } from '@/lib/utils';

export type ShareChannel = 'copy' | 'whatsapp' | 'telegram' | 'x' | 'email' | 'qr' | 'more';

export interface ShareSheetProps extends Omit<ComponentPropsWithRef<'button'>, 'title'> {
  url: string;
  title: string;
  channels?: ShareChannel[];
  onShare?: (channel: ShareChannel) => void;
}

const all: ShareChannel[] = ['copy', 'whatsapp', 'telegram', 'x', 'email', 'qr', 'more'];
const EDGE = 4;

const tile =
  'group flex flex-col items-center gap-2 rounded-2xl py-2 text-center font-medium text-muted-foreground text-xs outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring';
const round =
  'grid size-9 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4';

const names: Record<ShareChannel, [string, ReactNode]> = {
  copy: ['Copy link', <Link2 key="i" />],
  whatsapp: ['WhatsApp', <MessageCircle key="i" />],
  telegram: ['Telegram', <Send key="i" />],
  x: [
    'X',
    <svg
      key="i"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M4 4h4l12 16h-4L4 4ZM19.5 4 13 11.3M11 13.5 4.5 20" />
    </svg>,
  ],
  email: ['Email', <Mail key="i" />],
  qr: ['QR code', <QrCode key="i" />],
  more: ['More', <Ellipsis key="i" />],
};

function safe(value: string) {
  try {
    const link = new URL(value);
    return /^https?:$/.test(link.protocol) ? link.href : '';
  } catch {
    return '';
  }
}

function drawCode(link: string) {
  try {
    const code = qrcode(0, 'M');
    code.addData(link, 'Byte');
    code.make();
    const cells = code.getModuleCount();
    let path = '';
    for (let y = 0; y < cells; y += 1) {
      for (let x = 0; x < cells; x += 1) {
        if (code.isDark(y, x)) path += `M${x + EDGE} ${y + EDGE}h1v1h-1z`;
      }
    }
    return { path, size: cells + EDGE * 2 };
  } catch {
    return null;
  }
}

function Tile({ channel, done }: { channel: ShareChannel; done?: boolean }) {
  const [name, icon] = names[channel];
  return (
    <>
      <span
        aria-hidden="true"
        className="grid size-12 place-items-center rounded-full bg-muted text-foreground transition-transform duration-200 group-hover:scale-105 group-active:scale-95 motion-reduce:transform-none [&_svg]:size-5"
      >
        {done ? <Check className="text-success" /> : icon}
      </span>
      {done ? 'Copied' : name}
    </>
  );
}

export function ShareSheet({
  url,
  title,
  channels = all,
  onShare,
  children,
  className,
  onClick,
  ...props
}: ShareSheetProps) {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [problem, setProblem] = useState('');
  const [body, setBody] = useState<HTMLElement | null>(null);
  const [native, setNative] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const picture = useRef<SVGSVGElement>(null);
  const swap = useRef<HTMLButtonElement>(null);
  const label = useId();
  const still = useReducedMotion();
  const link = safe(url);
  const art = useMemo(() => (open && code && link ? drawCode(link) : null), [open, code, link]);

  useEffect(() => {
    setBody(document.body);
    setNative(typeof navigator.share === 'function');
  }, []);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);
  useEffect(() => {
    if (code) swap.current?.focus();
  }, [code]);

  const close = () => setOpen(false);
  useFocusTrap(open, panel, { onEscape: close });
  useScrollLock(open);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setProblem('');
      onShare?.('copy');
    } catch {
      setProblem('The link was not copied. Select it and copy it yourself.');
    }
  };
  const more = async () => {
    try {
      await navigator.share({ title, url: link });
      onShare?.('more');
    } catch {}
  };
  const save = () => {
    if (!picture.current) return;
    const file = new Blob([new XMLSerializer().serializeToString(picture.current)], {
      type: 'image/svg+xml',
    });
    const place = URL.createObjectURL(file);
    Object.assign(document.createElement('a'), { href: place, download: 'qr-code.svg' }).click();
    setTimeout(() => URL.revokeObjectURL(place), 1000);
  };

  const words = encodeURIComponent(title);
  const at = encodeURIComponent(link);
  const places: Partial<Record<ShareChannel, string>> = {
    whatsapp: `https://wa.me/?text=${words}%20${at}`,
    telegram: `https://t.me/share/url?url=${at}&text=${words}`,
    x: `https://x.com/intent/post?url=${at}&text=${words}`,
    email: `mailto:?subject=${words}&body=${at}`,
  };
  const actions: Partial<Record<ShareChannel, () => void>> = {
    copy,
    more,
    qr: () => {
      setCode(true);
      onShare?.('qr');
    },
  };
  const move = { duration: still ? 0 : 0.28, ease: EASE_OUT };

  return (
    <>
      <button
        type="button"
        data-slot="share-sheet"
        aria-haspopup="dialog"
        aria-expanded={open}
        {...props}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented) return;
          setCode(false);
          setProblem('');
          setOpen(true);
        }}
        className={cn(
          'inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 font-medium text-primary-foreground text-sm outline-none transition-transform focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 motion-reduce:transform-none [&_svg]:size-4',
          className,
        )}
      >
        {children ?? (
          <>
            <Share2 aria-hidden="true" />
            Share
          </>
        )}
      </button>
      {body
        ? createPortal(
            <AnimatePresence>
              {open ? (
                <PresenceGate key="sheet">
                  {({ gate }) => (
                    <div
                      {...gate}
                      className="fixed inset-0 z-50 flex items-end justify-center p-3 sm:items-center"
                    >
                      <motion.div
                        aria-hidden="true"
                        onClick={close}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={move}
                        className="absolute inset-0 bg-[color-mix(in_oklab,black_45%,transparent)]"
                      />
                      <motion.div
                        ref={panel}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby={label}
                        tabIndex={-1}
                        initial={{ opacity: 0, y: still ? 0 : 32, scale: still ? 1 : 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: still ? 0 : 20, scale: still ? 1 : 0.98 }}
                        transition={move}
                        className="relative max-h-full w-full max-w-sm overflow-y-auto rounded-3xl border bg-popover p-5 text-popover-foreground shadow-2xl outline-none"
                      >
                        <div className="flex items-center gap-3">
                          {code ? (
                            <button
                              ref={swap}
                              type="button"
                              aria-label="Back"
                              onClick={() => setCode(false)}
                              className={round}
                            >
                              <ArrowLeft aria-hidden="true" />
                            </button>
                          ) : null}
                          <h2 id={label} className="min-w-0 flex-1 truncate font-semibold">
                            {code ? 'Scan to open' : title}
                          </h2>
                          <button
                            type="button"
                            aria-label="Close"
                            onClick={close}
                            className={round}
                          >
                            <X aria-hidden="true" />
                          </button>
                        </div>

                        {!link ? (
                          <p role="alert" className="mt-4 text-muted-foreground text-sm">
                            This link cannot be shared. It must start with http or https.
                          </p>
                        ) : code ? (
                          <div className="mt-4 flex flex-col items-center gap-4">
                            {art ? (
                              <svg
                                ref={picture}
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox={`0 0 ${art.size} ${art.size}`}
                                width="208"
                                height="208"
                                role="img"
                                aria-label="QR code for the link"
                                shapeRendering="crispEdges"
                                className="rounded-2xl"
                              >
                                <path fill="white" d={`M0 0h${art.size}v${art.size}H0z`} />
                                <path fill="black" d={art.path} />
                              </svg>
                            ) : (
                              <p role="alert" className="text-muted-foreground text-sm">
                                This link is too long for a QR code.
                              </p>
                            )}
                            <button
                              type="button"
                              disabled={!art}
                              onClick={save}
                              className="inline-flex h-10 items-center gap-2 rounded-full bg-muted px-5 font-medium text-foreground text-sm outline-none transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 [&_svg]:size-4"
                            >
                              <Download aria-hidden="true" />
                              Download
                            </button>
                          </div>
                        ) : (
                          <>
                            <ul className="mt-4 grid grid-cols-4 gap-1">
                              {channels.map((channel) =>
                                channel === 'more' && !native ? null : (
                                  <li key={channel}>
                                    {places[channel] ? (
                                      <a
                                        href={places[channel]}
                                        target={channel === 'email' ? undefined : '_blank'}
                                        rel="noreferrer"
                                        onClick={() => onShare?.(channel)}
                                        className={cn(tile, 'w-full')}
                                      >
                                        <Tile channel={channel} />
                                      </a>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={actions[channel]}
                                        className={cn(tile, 'w-full')}
                                      >
                                        <Tile
                                          channel={channel}
                                          done={channel === 'copy' && copied}
                                        />
                                      </button>
                                    )}
                                  </li>
                                ),
                              )}
                            </ul>
                            <p className="mt-4 select-all truncate rounded-xl bg-muted px-3 py-2.5 text-muted-foreground text-xs">
                              {link}
                            </p>
                          </>
                        )}
                        <p role="status" className={problem ? 'mt-3 text-sm' : 'sr-only'}>
                          {problem || (copied ? 'Link copied' : '')}
                        </p>
                      </motion.div>
                    </div>
                  )}
                </PresenceGate>
              ) : null}
            </AnimatePresence>,
            body,
          )
        : null}
    </>
  );
}
