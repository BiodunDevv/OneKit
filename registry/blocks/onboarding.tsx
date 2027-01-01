'use client';

import { ArrowLeft, Check } from 'lucide-react';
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
import { Button } from '@/registry/ui/button';
import { Input } from '@/registry/ui/input';
import { TagsInput } from '@/registry/ui/tags-input';
import { type OnboardingStep, type OnboardingValues, onboardingSteps } from './onboarding.data';

export type {
  OnboardingField,
  OnboardingOption,
  OnboardingStep,
  OnboardingValues,
} from './onboarding.data';

export const onboardingMessages = {
  region: 'Set up',
  progress: 'Step {step} of {total}',
  back: 'Back',
  skip: 'Skip',
  next: 'Continue',
  finish: 'Finish',
  needed: 'Fill this in.',
  badEmail: 'Enter a full email address.',
  badLink: 'Enter a full web address.',
  choose: 'Choose one to go on.',
  failed: 'That did not save. Try again.',
  doneTitle: 'You are all set',
  doneText: 'Everything is ready for you.',
};

export type OnboardingMessages = typeof onboardingMessages;

export interface OnboardingProps extends Omit<ComponentPropsWithRef<'section'>, 'children'> {
  steps?: OnboardingStep[];
  defaultValues?: OnboardingValues;
  onStepChange?: (step: number, values: OnboardingValues) => void;
  onFinish?: (values: OnboardingValues) => void | Promise<void>;
  done?: ReactNode;
  labels?: Partial<OnboardingMessages>;
}

const isEmail = (value: string) => /^\S+@\S+\.\S+$/.test(value);

export function Onboarding({
  steps = onboardingSteps,
  defaultValues = {},
  onStepChange,
  onFinish,
  done,
  labels,
  className,
  ...props
}: OnboardingProps) {
  const say = useMessages('onboarding', onboardingMessages, labels);
  const still = useReducedMotion() ?? false;
  const id = useId();
  const [at, setAt] = useState(0);
  const [back, setBack] = useState(false);
  const [values, setValues] = useState(defaultValues);
  const [problems, setProblems] = useState<Record<string, string>>({});
  const [state, setState] = useState<'open' | 'saving' | 'failed' | 'done'>('open');
  const form = useRef<HTMLFormElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const place = state === 'done' ? steps.length : at;

  // biome-ignore lint/correctness/useExhaustiveDependencies: Each new step takes the focus.
  useEffect(() => {
    if (moved.current) title.current?.focus();
  }, [place]);

  const text = (name: string) => {
    const value = values[name];
    return typeof value === 'string' ? value : '';
  };
  const list = (name: string) => {
    const value = values[name];
    return Array.isArray(value) ? value : [];
  };
  const set = (name: string, value: string | string[]) => {
    setValues((old) => ({ ...old, [name]: value }));
    setProblems({});
  };

  const go = (next: number) => {
    moved.current = true;
    setBack(next < at);
    setProblems({});
    setState('open');
    setAt(next);
    onStepChange?.(next, values);
  };

  const finish = async (answers: OnboardingValues) => {
    setState('saving');
    try {
      await onFinish?.(answers);
      moved.current = true;
      setState('done');
    } catch {
      setState('failed');
    }
  };

  const step = steps[at];
  const last = at === steps.length - 1;

  const check = (one: OnboardingStep) => {
    const found: Record<string, string> = {};
    if (one.kind === 'fields') {
      for (const field of one.fields) {
        const value = text(field.name).trim();
        if (!value) {
          if (!field.optional && !one.optional) found[field.name] = say('needed');
        } else if (field.type === 'email' && !isEmail(value)) found[field.name] = say('badEmail');
        else if (field.type === 'url' && !URL.canParse(value)) found[field.name] = say('badLink');
      }
    } else if (one.kind === 'choice' && !one.optional) {
      if (one.multiple ? list(one.id).length === 0 : !text(one.id)) found[one.id] = say('choose');
    }
    return found;
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!step || state === 'saving') return;
    const found = check(step);
    setProblems(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.current?.querySelector<HTMLInputElement>(`input[name="${CSS.escape(first)}"]`)?.focus();
      return;
    }
    if (last) void finish(values);
    else go(at + 1);
  };

  const skip = () => {
    if (!step || state === 'saving') return;
    const names = step.kind === 'fields' ? step.fields.map((field) => field.name) : [step.id];
    const rest = Object.fromEntries(
      Object.entries(values).filter(([name]) => !names.includes(name)),
    );
    setValues(rest);
    if (last) void finish(rest);
    else go(at + 1);
  };

  return (
    <section
      aria-label={say('region')}
      data-slot="onboarding"
      className={cn('@container w-full max-w-lg', className)}
      {...props}
    >
      <div
        role="progressbar"
        aria-label={say('region')}
        aria-valuemin={0}
        aria-valuemax={steps.length}
        aria-valuenow={place}
        aria-valuetext={
          state === 'done'
            ? say('doneTitle')
            : say('progress', { step: at + 1, total: steps.length })
        }
        className="flex gap-1.5"
      >
        {steps.map((one, index) => (
          <span
            key={one.id}
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted-foreground/25"
          >
            <motion.span
              className="block h-full origin-left rounded-full bg-primary rtl:origin-right"
              initial={false}
              animate={{ scaleX: index < place ? 1 : index === place ? 0.5 : 0 }}
              transition={still ? { duration: 0 } : { duration: 0.4, ease: EASE_OUT }}
            />
          </span>
        ))}
      </div>

      <motion.div
        key={place}
        initial={still || !moved.current ? false : { opacity: 0, x: back ? -20 : 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.28, ease: EASE_OUT }}
        className="pt-8"
      >
        {state === 'done' || !step ? (
          <div className="flex min-h-72 flex-col items-start justify-center">
            <span className="mb-5 grid size-12 place-items-center rounded-full bg-success text-success-foreground">
              <Check aria-hidden="true" className="size-6" />
            </span>
            <h2
              ref={title}
              tabIndex={-1}
              className="text-balance font-semibold text-2xl tracking-tight outline-none"
            >
              {say('doneTitle')}
            </h2>
            <p className="mt-1.5 text-muted-foreground text-sm">{say('doneText')}</p>
            {done ? <div className="mt-6">{done}</div> : null}
          </div>
        ) : (
          <form ref={form} noValidate onSubmit={submit} aria-labelledby={`${id}-title`}>
            <div className="min-h-72">
              <p className="text-muted-foreground text-sm">
                {say('progress', { step: at + 1, total: steps.length })}
              </p>
              <h2
                id={`${id}-title`}
                ref={title}
                tabIndex={-1}
                className="mt-1 text-balance font-semibold text-2xl tracking-tight outline-none"
              >
                {step.title}
              </h2>
              {step.text ? (
                <p className="mt-1.5 text-pretty text-muted-foreground text-sm">{step.text}</p>
              ) : null}

              <div className="mt-6">
                {step.kind === 'fields' ? (
                  <div className="flex flex-col gap-4">
                    {step.fields.map((field) => (
                      <Input
                        key={field.name}
                        name={field.name}
                        label={field.label}
                        type={field.type ?? 'text'}
                        placeholder={field.placeholder}
                        autoComplete={field.autoComplete}
                        aria-required={!field.optional && !step.optional}
                        value={text(field.name)}
                        error={problems[field.name]}
                        onChange={(value) => set(field.name, value)}
                      />
                    ))}
                  </div>
                ) : null}

                {step.kind === 'choice' ? (
                  <fieldset aria-describedby={problems[step.id] ? `${id}-problem` : undefined}>
                    <legend className="sr-only">{step.title}</legend>
                    <div className="grid gap-2.5 @sm:grid-cols-2">
                      {step.options.map((option) => {
                        const on = step.multiple
                          ? list(step.id).includes(option.value)
                          : text(step.id) === option.value;
                        return (
                          <label
                            key={option.value}
                            className={cn(
                              'relative flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border bg-card px-4 py-3 transition-[border-color,background-color] has-focus-visible:outline-2 has-focus-visible:outline-ring has-focus-visible:outline-offset-2',
                              on ? 'border-primary bg-primary/5' : 'hover:border-foreground/30',
                            )}
                          >
                            <input
                              type={step.multiple ? 'checkbox' : 'radio'}
                              name={step.id}
                              value={option.value}
                              checked={on}
                              onChange={() =>
                                set(
                                  step.id,
                                  step.multiple
                                    ? on
                                      ? list(step.id).filter((one) => one !== option.value)
                                      : [...list(step.id), option.value]
                                    : option.value,
                                )
                              }
                              className="sr-only"
                            />
                            <span className="min-w-0 flex-1">
                              <span className="block font-medium text-sm">{option.label}</span>
                              {option.about ? (
                                <span className="block text-muted-foreground text-xs">
                                  {option.about}
                                </span>
                              ) : null}
                            </span>
                            <span
                              aria-hidden="true"
                              className={cn(
                                'grid size-5 shrink-0 place-items-center border-2 transition-colors',
                                step.multiple ? 'rounded-md' : 'rounded-full',
                                on
                                  ? 'border-primary bg-primary text-primary-foreground'
                                  : 'border-input',
                              )}
                            >
                              {on ? <Check className="size-3" strokeWidth={3} /> : null}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                    {problems[step.id] ? (
                      <p
                        id={`${id}-problem`}
                        role="alert"
                        className="mt-3 px-1 text-destructive text-sm"
                      >
                        {problems[step.id]}
                      </p>
                    ) : null}
                  </fieldset>
                ) : null}

                {step.kind === 'people' ? (
                  <TagsInput
                    aria-label={step.label}
                    placeholder={step.placeholder}
                    value={list(step.id)}
                    onValueChange={(people) => set(step.id, people)}
                    validate={(value) => (isEmail(value) ? undefined : say('badEmail'))}
                  />
                ) : null}
              </div>
            </div>

            {state === 'failed' ? (
              <p role="alert" className="mt-4 text-destructive text-sm">
                {say('failed')}
              </p>
            ) : null}
            <div className="mt-6 flex items-center gap-2">
              {at > 0 ? (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => state !== 'saving' && go(at - 1)}
                  className="-ms-3 px-3"
                >
                  <ArrowLeft aria-hidden="true" className="rtl:rotate-180" />
                  {say('back')}
                </Button>
              ) : null}
              <span className="ms-auto flex gap-2">
                {step.optional ? (
                  <Button type="button" variant="ghost" onClick={skip}>
                    {say('skip')}
                  </Button>
                ) : null}
                <Button type="submit" loading={state === 'saving'}>
                  {say(last ? 'finish' : 'next')}
                </Button>
              </span>
            </div>
          </form>
        )}
      </motion.div>
    </section>
  );
}
