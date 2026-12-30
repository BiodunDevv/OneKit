'use client';

import { Mail } from 'lucide-react';
import { type ComponentProps, type FormEvent, type ReactNode, useId, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { Input } from '@/registry/ui/input';
import { PasswordReveal } from '@/registry/ui/password-reveal';

export interface SignInProps extends Omit<ComponentProps<'form'>, 'onSubmit' | 'title'> {
  onSignIn?: (values: { email: string; password: string }) => void;
  onEmailLink?: (email: string) => void;
  title?: string;
  about?: string;
  logo?: ReactNode;
}

export function SignIn({
  onSignIn,
  onEmailLink,
  title = 'Welcome back',
  about = 'Sign in to your workspace.',
  logo = <Mail aria-hidden="true" className="size-6" />,
  className,
  ...props
}: SignInProps) {
  const id = useId();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  function check() {
    const good = /^\S+@\S+\.\S+$/.test(email.trim());
    setError(good ? '' : 'Enter an email address.');
    return good;
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!check()) return;
    const password = String(new FormData(event.currentTarget).get('password') ?? '');
    if (password.length < 8) return setError('Use at least 8 characters for the password.');
    onSignIn?.({ email: email.trim(), password });
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      className={cn('flex w-full max-w-sm flex-col gap-4 text-foreground', className)}
      {...props}
    >
      <div className="flex flex-col items-center gap-2 pb-2 text-center">
        <span className="grid size-14 place-items-center rounded-2xl border bg-card">{logo}</span>
        <h2 className="font-semibold text-2xl tracking-tight">{title}</h2>
        <p className="text-muted-foreground text-sm">{about}</p>
      </div>
      <Input label="Email" type="email" autoComplete="email" value={email} onChange={setEmail} />
      <label htmlFor={`${id}-password`} className="flex flex-col gap-1.5 font-medium text-sm">
        Password
        <PasswordReveal id={`${id}-password`} name="password" />
      </label>
      <p role="alert" className="text-destructive text-sm empty:hidden">
        {error}
      </p>
      <Button type="submit" arrow>
        Sign in
      </Button>
      <div className="flex items-center gap-3 text-muted-foreground text-xs">
        <span aria-hidden="true" className="h-px flex-1 bg-border" />
        or
        <span aria-hidden="true" className="h-px flex-1 bg-border" />
      </div>
      <Button
        type="button"
        variant="secondary"
        onClick={() => check() && onEmailLink?.(email.trim())}
      >
        Email me a link
      </Button>
    </form>
  );
}
