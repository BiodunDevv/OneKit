'use client';

import { CircleAlert } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { type ComponentProps, type ReactNode, useEffect, useId, useRef } from 'react';
import {
  type ControllerRenderProps,
  type FieldPath,
  type FieldValues,
  FormProvider,
  type RegisterOptions,
  type SubmitHandler,
  type UseFormReturn,
  useController,
  useFormContext,
  useFormState,
} from 'react-hook-form';
import { EASE_OUT } from '@/lib/ease';
import { cn } from '@/lib/utils';
import { useMessages } from '@/registry/lib/i18n';
import { StatefulButton } from '@/registry/ui/motion-button/index';

export const formMessages = {
  optional: 'Optional',
  summary: 'Fix these before you send it:',
  saving: 'Saving',
  saved: 'Saved',
  retry: 'Try again',
  failed: 'That did not go through. Try again.',
};

export type FormMessages = typeof formMessages;

export interface FormProps<Values extends FieldValues>
  extends Omit<ComponentProps<'form'>, 'onSubmit'> {
  form: UseFormReturn<Values>;
  onSubmit: SubmitHandler<Values>;
  failed?: string;
}

export function Form<Values extends FieldValues>({
  form,
  onSubmit,
  failed,
  className,
  children,
  ...props
}: FormProps<Values>) {
  const t = useMessages('form', formMessages);
  const { errors } = useFormState({ control: form.control });

  return (
    <FormProvider {...form}>
      <form
        noValidate
        onSubmit={form.handleSubmit(async (values, event) => {
          try {
            await onSubmit(values, event);
          } catch (error) {
            form.setError('root.server', {
              message: (error instanceof Error && error.message) || failed || t('failed'),
            });
          }
        })}
        className={cn('flex w-full flex-col gap-5 text-foreground', className)}
        {...props}
      >
        {children}
        {errors.root?.server?.message ? (
          <p
            role="alert"
            className="flex items-start gap-2 rounded-2xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-destructive text-sm"
          >
            <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            {errors.root.server.message}
          </p>
        ) : null}
      </form>
    </FormProvider>
  );
}

export type FormFieldControl<
  Values extends FieldValues,
  Name extends FieldPath<Values>,
> = ControllerRenderProps<Values, Name> & {
  id: string;
  'aria-invalid'?: true;
  'aria-describedby'?: string;
  'aria-labelledby': string;
};

export interface FormFieldProps<Values extends FieldValues, Name extends FieldPath<Values>> {
  name: Name;
  label: ReactNode;
  hint?: ReactNode;
  optional?: boolean;
  inline?: boolean;
  rules?: Omit<
    RegisterOptions<Values, Name>,
    'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'
  >;
  children: (
    field: FormFieldControl<Values, Name>,
    state: { invalid: boolean; dirty: boolean },
  ) => ReactNode;
  className?: string;
}

export function FormField<
  Values extends FieldValues = FieldValues,
  Name extends FieldPath<Values> = FieldPath<Values>,
>({
  name,
  label,
  hint,
  optional = false,
  inline = false,
  rules,
  children,
  className,
}: FormFieldProps<Values, Name>) {
  const t = useMessages('form', formMessages);
  const still = useReducedMotion();
  const id = useId();
  const { control } = useFormContext<Values>();
  const { field, fieldState } = useController({ name, control, rules });
  const error = fieldState.error?.message;
  const described = [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean);

  const title = (
    <label
      id={`${id}-label`}
      htmlFor={id}
      className="flex items-baseline gap-2 font-medium text-sm"
    >
      {label}
      {optional ? (
        <span className="font-normal text-muted-foreground text-xs">{t('optional')}</span>
      ) : null}
    </label>
  );
  const about = hint ? (
    <p id={`${id}-hint`} className="text-muted-foreground text-xs">
      {hint}
    </p>
  ) : null;
  const part = children(
    {
      ...field,
      id,
      'aria-invalid': fieldState.invalid || undefined,
      'aria-describedby': described.length ? described.join(' ') : undefined,
      'aria-labelledby': `${id}-label`,
    },
    { invalid: fieldState.invalid, dirty: fieldState.isDirty },
  );

  return (
    <div data-field={name} className={cn('flex min-w-0 flex-col gap-1.5', className)}>
      {inline ? (
        <div className="flex items-center justify-between gap-4">
          <span className="flex min-w-0 flex-col gap-0.5">
            {title}
            {about}
          </span>
          {part}
        </div>
      ) : (
        <>
          {title}
          {part}
          {error ? null : about}
        </>
      )}
      <AnimatePresence initial={false} mode="wait">
        {error ? (
          <motion.p
            key={error}
            id={`${id}-error`}
            initial={{ opacity: 0, y: still ? 0 : -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            className="text-destructive text-xs"
          >
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export interface FormSectionProps extends Omit<ComponentProps<'fieldset'>, 'title' | 'about'> {
  title: ReactNode;
  about?: ReactNode;
}

export function FormSection({ title, about, className, children, ...props }: FormSectionProps) {
  return (
    <fieldset className={cn('min-w-0', className)} {...props}>
      <legend className="font-semibold text-base">{title}</legend>
      {about ? <p className="mt-0.5 text-muted-foreground text-sm">{about}</p> : null}
      <div className="mt-4 grid gap-4 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

const flatten = (errors: object, path = ''): { name: string; message: string }[] =>
  Object.entries(errors).flatMap(([key, error]) => {
    if (!error || typeof error !== 'object' || (!path && key === 'root')) return [];
    const name = path ? `${path}.${key}` : key;
    if ('message' in error && typeof error.message === 'string' && error.message)
      return [{ name, message: error.message }];
    return 'ref' in error ? [] : flatten(error, name);
  });

export function FormSummary({ className }: { className?: string }) {
  const t = useMessages('form', formMessages);
  const { control, setFocus } = useFormContext();
  const { errors, submitCount } = useFormState({ control });
  const box = useRef<HTMLDivElement>(null);
  const seen = useRef(submitCount);
  const list = flatten(errors);

  useEffect(() => {
    if (seen.current === submitCount) return;
    seen.current = submitCount;
    if (list.length) box.current?.focus();
  }, [list.length, submitCount]);

  if (!submitCount || !list.length) return null;
  return (
    <div
      ref={box}
      role="alert"
      tabIndex={-1}
      className={cn(
        'rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-sm outline-none',
        className,
      )}
    >
      <p className="font-medium">{t('summary')}</p>
      <ul className="mt-1.5 flex flex-col items-start">
        {list.map((error) => (
          <li key={error.name}>
            <button
              type="button"
              onClick={() => setFocus(error.name)}
              className="min-h-7 rounded text-left text-destructive underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
            >
              {error.message}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export type FormSubmitProps = Omit<
  ComponentProps<typeof StatefulButton>,
  'state' | 'type' | 'labels'
> & { labels?: Partial<FormMessages> };

export function FormSubmit({ labels, ...props }: FormSubmitProps) {
  const t = useMessages('form', formMessages, labels);
  const { control } = useFormContext();
  const { isSubmitting, isSubmitSuccessful, isDirty, errors } = useFormState({ control });
  const state = isSubmitting
    ? 'loading'
    : errors.root?.server
      ? 'error'
      : isSubmitSuccessful && !isDirty
        ? 'success'
        : 'idle';

  return (
    <StatefulButton
      type="submit"
      state={state}
      loadingText={t('saving')}
      successText={t('saved')}
      errorText={t('retry')}
      {...props}
    />
  );
}
