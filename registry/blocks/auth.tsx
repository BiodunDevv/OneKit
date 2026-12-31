'use client';

import { CircleAlert, Eye, EyeOff, LoaderCircle, Lock, Mail, MailCheck, User } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { EASE_OUT, SPRING_LAYOUT } from '@/lib/ease';
import { cn } from '@/lib/utils';
import { useMessages } from '@/registry/lib/i18n';
import { Checkbox } from '@/registry/ui/checkbox';
import { Input } from '@/registry/ui/input';
import { StatefulButton } from '@/registry/ui/motion-button/index';

export const authMessages = {
  toggle: 'Sign in or create an account',
  signIn: 'Sign in',
  signUp: 'Sign up',
  signInTitle: 'Welcome back',
  signInAbout: 'Sign in to pick up where you left off.',
  signUpTitle: 'Create your account',
  signUpAbout: 'It takes less than a minute.',
  signInButton: 'Sign in',
  signUpButton: 'Create account',
  signingIn: 'Signing in',
  signingUp: 'Creating account',
  signedIn: 'Signed in',
  signedUp: 'Account created',
  retry: 'Try again',
  name: 'Name',
  email: 'Email',
  password: 'Password',
  passwordHint: 'At least {count} characters',
  show: 'Show password',
  hide: 'Hide password',
  forgot: 'Forgot password?',
  or: 'or',
  provider: 'Continue with {name}',
  emailLink: 'Email me a link instead',
  linkSent: 'We sent a sign in link to {email}.',
  resetSent: 'We sent a reset link to {email}.',
  terms: 'I agree to the terms and privacy policy',
  strength: 'Password strength: {level}',
  weak: 'Weak',
  fair: 'Fair',
  good: 'Good',
  strong: 'Strong',
  nameMissing: 'Enter your name.',
  emailMissing: 'Enter your email.',
  emailWrong: 'That does not look like an email address.',
  passwordMissing: 'Enter your password.',
  passwordShort: 'Use at least {count} characters.',
  termsMissing: 'Accept the terms to continue.',
  failed: 'That did not go through. Try again.',
};

export type AuthMessages = typeof authMessages;
export type AuthMode = 'sign-in' | 'sign-up';

export interface AuthProvider {
  id: string;
  name: string;
  icon: ReactNode;
}

export interface AuthProps {
  mode?: AuthMode;
  defaultMode?: AuthMode;
  onModeChange?: (mode: AuthMode) => void;
  onSignIn?: (values: { email: string; password: string }) => void | Promise<void>;
  onSignUp?: (values: { name: string; email: string; password: string }) => void | Promise<void>;
  providers?: AuthProvider[];
  onProvider?: (id: string) => void | Promise<void>;
  onForgotPassword?: (email: string) => void | Promise<void>;
  onEmailLink?: (email: string) => void | Promise<void>;
  layout?: 'page' | 'split' | 'card' | 'plain';
  aside?: ReactNode;
  logo?: ReactNode;
  terms?: ReactNode;
  minPassword?: number;
  className?: string;
  labels?: Partial<AuthMessages>;
}

type Field = 'name' | 'email' | 'password' | 'terms';
type Status = 'idle' | 'loading' | 'success' | 'error';

const levels = ['weak', 'fair', 'good', 'strong'] as const;
const paints = ['bg-destructive', 'bg-warning', 'bg-warning', 'bg-success'];
const modes: AuthMode[] = ['sign-in', 'sign-up'];
const link =
  'rounded text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2';

export function passwordStrength(password: string, least = 8) {
  if (password.length < least) return 0;
  const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((kind) => kind.test(password));
  const score = 1 + Number(password.length >= 12) + Number(password.length >= 16);
  return Math.min(score + Number(kinds.length > 2), levels.length);
}

export function Auth({
  mode: given,
  defaultMode = 'sign-in',
  onModeChange,
  onSignIn,
  onSignUp,
  providers = [],
  onProvider,
  onForgotPassword,
  onEmailLink,
  layout = 'card',
  aside,
  logo,
  terms,
  minPassword = 8,
  className,
  labels,
}: AuthProps) {
  const t = useMessages('auth', authMessages, labels);
  const still = useReducedMotion();
  const id = useId();
  const [inner, setInner] = useState(defaultMode);
  const mode = given ?? inner;
  const joining = mode === 'sign-up';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [failure, setFailure] = useState('');
  const [sent, setSent] = useState('');
  const [busy, setBusy] = useState('');
  const form = useRef<HTMLFormElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>();
  const waiting = status === 'loading' || Boolean(busy);
  const strength = passwordStrength(password, minPassword);

  // biome-ignore lint/correctness/useExhaustiveDependencies: each layout draws its own box
  useLayoutEffect(() => {
    const box = body.current;
    if (!box) return;
    const watch = new ResizeObserver(() => setHeight(box.offsetHeight));
    watch.observe(box);
    return () => watch.disconnect();
  }, [layout]);

  const pick = (next: AuthMode) => {
    if (next === mode || waiting) return;
    if (given === undefined) setInner(next);
    onModeChange?.(next);
    setErrors({});
    setFailure('');
    setSent('');
    setStatus('idle');
  };

  const onTabKey = (event: KeyboardEvent) => {
    const next = { ArrowRight: 1, ArrowLeft: 0, Home: 0, End: 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const target = event.key?.startsWith('Arrow') ? (joining ? 0 : 1) : next;
    pick(modes[target] ?? mode);
    document.getElementById(`${id}-${modes[target]}`)?.focus();
  };

  const checkEmail = () =>
    !email.trim()
      ? t('emailMissing')
      : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ? ''
        : t('emailWrong');

  const check = () => {
    const found: Partial<Record<Field, string>> = {};
    if (joining && !name.trim()) found.name = t('nameMissing');
    const wrong = checkEmail();
    if (wrong) found.email = wrong;
    if (!password) found.password = t('passwordMissing');
    else if (joining && password.length < minPassword)
      found.password = t('passwordShort', { count: minPassword });
    if (joining && !agreed) found.terms = t('termsMissing');
    return found;
  };

  const show = (found: typeof errors) => {
    setErrors(found);
    const first = (['name', 'email', 'password', 'terms'] as const).find((field) => found[field]);
    if (first)
      form.current
        ?.querySelector<HTMLElement>(first === 'terms' ? '[role=checkbox]' : `[name="${first}"]`)
        ?.focus();
    return !first;
  };

  const reason = (error: unknown) => (error instanceof Error && error.message) || t('failed');

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (waiting) return;
    setFailure('');
    setSent('');
    if (!show(check())) return;
    setStatus('loading');
    try {
      if (joining) await onSignUp?.({ name: name.trim(), email: email.trim(), password });
      else await onSignIn?.({ email: email.trim(), password });
      setStatus('success');
    } catch (error) {
      setFailure(reason(error));
      setStatus('error');
    }
  };

  const away = async (key: string, run: () => void | Promise<void>, done?: string) => {
    if (waiting) return;
    setFailure('');
    setSent('');
    setBusy(key);
    try {
      await run();
      if (done) setSent(done);
    } catch (error) {
      setFailure(reason(error));
    }
    setBusy('');
  };

  const mail = (
    key: string,
    run: ((to: string) => void | Promise<void>) | undefined,
    done: 'linkSent' | 'resetSent',
  ) => {
    const wrong = checkEmail();
    if (!show(wrong ? { email: wrong } : {})) return;
    away(key, () => run?.(email.trim()), t(done, { email: email.trim() }));
  };

  const fix = (field: Field) => {
    setErrors((all) => ({ ...all, [field]: undefined }));
    if (status !== 'loading') setStatus('idle');
  };

  const reveal = {
    initial: { height: 0, opacity: 0 },
    animate: { height: 'auto', opacity: 1 },
    exit: { height: 0, opacity: 0 },
    transition: { duration: still ? 0 : 0.24, ease: EASE_OUT },
  };

  const panel = (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <header className="flex flex-col items-center gap-1.5 text-center">
        {logo ? <span className="mb-2 grid place-items-center">{logo}</span> : null}
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: still ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: still ? 0 : -8 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
          >
            <h2 className="font-semibold text-2xl tracking-tight">
              {t(joining ? 'signUpTitle' : 'signInTitle')}
            </h2>
            <p className="mt-1 text-muted-foreground text-sm">
              {t(joining ? 'signUpAbout' : 'signInAbout')}
            </p>
          </motion.div>
        </AnimatePresence>
      </header>

      <div
        role="tablist"
        aria-label={t('toggle')}
        data-part="well"
        onKeyDown={onTabKey}
        className="grid grid-cols-2 rounded-full bg-muted p-1"
      >
        {modes.map((item) => (
          <button
            key={item}
            id={`${id}-${item}`}
            type="button"
            role="tab"
            aria-selected={mode === item}
            aria-controls={`${id}-form`}
            tabIndex={mode === item ? 0 : -1}
            onClick={() => pick(item)}
            className={cn(
              'relative isolate h-9 rounded-full font-medium text-sm transition-colors focus-visible:outline-2 focus-visible:outline-ring',
              mode === item ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {mode === item ? (
              <motion.span
                aria-hidden="true"
                layoutId={`${id}-tab`}
                transition={still ? { duration: 0 } : SPRING_LAYOUT}
                className="absolute inset-0 -z-10 rounded-full bg-card shadow-sm"
              />
            ) : null}
            {t(item === 'sign-in' ? 'signIn' : 'signUp')}
          </button>
        ))}
      </div>

      <motion.div
        initial={false}
        animate={{ height: height ?? 'auto' }}
        transition={{ duration: still ? 0 : 0.24, ease: EASE_OUT }}
        className="-m-1"
      >
        <div
          ref={body}
          id={`${id}-form`}
          role="tabpanel"
          aria-labelledby={`${id}-${mode}`}
          className="p-1"
        >
          <form ref={form} noValidate onSubmit={submit} className="flex flex-col">
            <AnimatePresence initial={false}>
              {joining ? (
                <motion.div key="name" {...reveal} className="-mx-1 overflow-hidden px-1">
                  <Input
                    label={t('name')}
                    name="name"
                    autoComplete="name"
                    leftIcon={<User />}
                    value={name}
                    disabled={waiting}
                    error={errors.name}
                    onChange={(next) => {
                      setName(next);
                      fix('name');
                    }}
                    className="pb-4"
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>
            <Input
              label={t('email')}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              leftIcon={<Mail />}
              value={email}
              disabled={waiting}
              error={errors.email}
              onChange={(next) => {
                setEmail(next);
                fix('email');
              }}
              className="pb-4"
            />
            <div className="relative">
              <Input
                label={t('password')}
                name="password"
                type={visible ? 'text' : 'password'}
                autoComplete={joining ? 'new-password' : 'current-password'}
                placeholder={joining ? t('passwordHint', { count: minPassword }) : undefined}
                leftIcon={<Lock />}
                rightIcon={
                  <button
                    type="button"
                    aria-label={t(visible ? 'hide' : 'show')}
                    aria-pressed={visible}
                    onClick={() => setVisible(!visible)}
                    className="rounded-full hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-4"
                  >
                    {visible ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
                  </button>
                }
                value={password}
                disabled={waiting}
                error={errors.password}
                onChange={(next) => {
                  setPassword(next);
                  fix('password');
                }}
              />
              {!joining && onForgotPassword ? (
                <button
                  type="button"
                  onClick={() => mail('reset', onForgotPassword, 'resetSent')}
                  className={cn(link, 'absolute top-0 right-1 text-xs leading-5')}
                >
                  {t('forgot')}
                </button>
              ) : null}
            </div>

            <AnimatePresence initial={false}>
              {joining ? (
                <motion.div key="more" {...reveal} className="-mx-1 overflow-hidden px-1">
                  {password ? (
                    <div className="px-1 pt-3">
                      <div aria-hidden="true" className="flex gap-1.5">
                        {levels.map((level, at) => (
                          <span
                            key={level}
                            className="h-1 flex-1 overflow-hidden rounded-full bg-foreground/10"
                          >
                            <motion.span
                              initial={false}
                              animate={{ scaleX: at < Math.max(strength, 1) ? 1 : 0 }}
                              transition={still ? { duration: 0 } : SPRING_LAYOUT}
                              className={cn(
                                'block h-full origin-left rounded-full',
                                paints[Math.max(strength, 1) - 1],
                              )}
                            />
                          </span>
                        ))}
                      </div>
                      <p aria-live="polite" className="pt-1.5 text-muted-foreground text-xs">
                        {t('strength', { level: t(levels[Math.max(strength, 1) - 1] ?? 'weak') })}
                      </p>
                    </div>
                  ) : null}
                  <div className="px-1 pt-4">
                    <span className="flex items-start gap-3">
                      <Checkbox
                        checked={agreed}
                        disabled={waiting}
                        aria-labelledby={`${id}-terms`}
                        aria-invalid={errors.terms ? true : undefined}
                        aria-describedby={errors.terms ? `${id}-terms-error` : undefined}
                        onCheckedChange={(on) => {
                          setAgreed(on);
                          fix('terms');
                        }}
                      />
                      <span id={`${id}-terms`} className="text-sm leading-5">
                        {terms ?? t('terms')}
                      </span>
                    </span>
                    {errors.terms ? (
                      <p
                        id={`${id}-terms-error`}
                        role="alert"
                        className="pt-1.5 text-destructive text-xs"
                      >
                        {errors.terms}
                      </p>
                    ) : null}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>

            {failure ? (
              <p
                role="alert"
                className="mt-4 flex items-start gap-2 rounded-2xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-destructive text-sm"
              >
                <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                {failure}
              </p>
            ) : null}
            <p
              role="status"
              className={cn(
                sent &&
                  'mt-4 flex items-start gap-2 rounded-2xl border bg-card px-3.5 py-2.5 text-sm [overflow-wrap:anywhere]',
              )}
            >
              {sent ? (
                <>
                  <MailCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-ember-via" />
                  {sent}
                </>
              ) : null}
            </p>

            <StatefulButton
              type="submit"
              size="lg"
              state={status}
              loadingText={t(joining ? 'signingUp' : 'signingIn')}
              successText={t(joining ? 'signedUp' : 'signedIn')}
              errorText={t('retry')}
              className="mt-5 w-full"
            >
              {t(joining ? 'signUpButton' : 'signInButton')}
            </StatefulButton>
          </form>

          {providers.length || onEmailLink ? (
            <div className="flex flex-col gap-4 pt-5">
              <p className="flex items-center gap-3 text-muted-foreground text-xs">
                <span aria-hidden="true" className="h-px flex-1 bg-border" />
                {t('or')}
                <span aria-hidden="true" className="h-px flex-1 bg-border" />
              </p>
              {providers.length ? (
                <div className="grid auto-cols-fr grid-flow-col gap-2">
                  {providers.map((provider) => (
                    <button
                      key={provider.id}
                      type="button"
                      disabled={waiting}
                      aria-busy={busy === provider.id || undefined}
                      aria-label={t('provider', { name: provider.name })}
                      onClick={() => away(provider.id, () => onProvider?.(provider.id))}
                      className="flex h-11 min-w-0 items-center justify-center gap-2 rounded-full border bg-card px-3 font-medium text-sm transition-[background-color,scale] hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none [&_svg]:size-4 [&_svg]:shrink-0"
                    >
                      {busy === provider.id ? (
                        <LoaderCircle
                          aria-hidden="true"
                          className="animate-spin motion-reduce:animate-none"
                        />
                      ) : (
                        provider.icon
                      )}
                      <span
                        aria-hidden="true"
                        className={cn('truncate', providers.length > 3 && 'sr-only')}
                      >
                        {provider.name}
                      </span>
                    </button>
                  ))}
                </div>
              ) : null}
              {onEmailLink && !joining ? (
                <button
                  type="button"
                  disabled={waiting}
                  onClick={() => mail('link', onEmailLink, 'linkSent')}
                  className={cn(link, 'min-h-8 self-center px-1 text-sm disabled:opacity-60')}
                >
                  {t('emailLink')}
                </button>
              ) : null}
            </div>
          ) : null}
        </div>
      </motion.div>
    </div>
  );

  if (layout === 'plain')
    return (
      <div className={cn('flex w-full justify-center text-foreground', className)}>{panel}</div>
    );

  if (layout === 'page')
    return (
      <div
        className={cn(
          '@container flex min-h-dvh w-full flex-col bg-background text-foreground',
          className,
        )}
      >
        <div className="grid flex-1 @3xl:grid-cols-2">
          <div className="flex items-center justify-center px-5 py-16 @3xl:px-10">{panel}</div>
          <div className="relative hidden overflow-hidden bg-muted @3xl:block">{aside}</div>
        </div>
      </div>
    );

  if (layout === 'split')
    return (
      <div className={cn('@container w-full max-w-4xl text-foreground', className)}>
        <div
          data-part="panel"
          className="grid overflow-hidden rounded-3xl border bg-card @3xl:grid-cols-2"
        >
          <div className="flex items-center justify-center px-5 py-8 @md:p-10">{panel}</div>
          <div className="relative hidden min-h-full overflow-hidden bg-muted @3xl:block">
            {aside}
          </div>
        </div>
      </div>
    );

  return (
    <div
      data-part="panel"
      className={cn(
        'flex w-full max-w-md justify-center rounded-3xl border bg-card px-5 py-8 text-foreground sm:p-8',
        className,
      )}
    >
      {panel}
    </div>
  );
}
