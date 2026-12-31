'use client';

import { type ComponentPropsWithoutRef, useEffect, useId, useRef, useState } from 'react';
import { cn } from '@/registry/lib/utils';
import { AgentAvatar } from './avatar';
import type { AvatarConfig } from './shapes';

export type AgentAvatarPickerOption = Partial<AvatarConfig> & {
  label: string;

  value: string;
};

export type AgentAvatarPickerProps = Omit<
  ComponentPropsWithoutRef<'fieldset'>,
  'children' | 'defaultValue' | 'onChange'
> & {
  options: readonly AgentAvatarPickerOption[];

  label?: string;

  value?: string | null;

  defaultValue?: string;

  onValueChange?: (value: string) => void;

  name?: string;

  size?: number;
};

export const AgentAvatarPicker = ({
  className,
  defaultValue,
  form,
  label = 'Character',
  name,
  onValueChange,
  options,
  size = 64,
  value,
  ...props
}: AgentAvatarPickerProps) => {
  const fallbackName = useId();
  const [internal, setInternal] = useState<string | null>(defaultValue ?? null);
  const [, setResets] = useState(0);
  const selected = value === undefined ? internal : value;
  const ref = useRef<HTMLFieldSetElement>(null);
  const latestDefault = useRef(defaultValue);

  useEffect(() => {
    latestDefault.current = defaultValue;
  }, [defaultValue]);

  useEffect(() => {
    const root = ref.current?.getRootNode();
    const handleReset = (event: Event) => {
      const owner = ref.current?.form;
      if (!owner || event.target !== owner) {
        return;
      }
      setTimeout(() => {
        if (!event.defaultPrevented) {
          setInternal(latestDefault.current ?? null);
          setResets((count) => count + 1);
        }
      });
    };
    root?.addEventListener('reset', handleReset, true);
    return () => root?.removeEventListener('reset', handleReset, true);
  }, []);

  return (
    <fieldset
      className={cn('grid min-w-0 grid-cols-5 gap-1 border-0 p-0 disabled:opacity-50', className)}
      data-slot="agent-avatar-picker"
      form={form}
      ref={ref}
      {...props}
    >
      <legend className="sr-only">{label}</legend>
      {options.map(({ label: optionLabel, value: optionValue, ...look }) => (
        <label
          className="transition-colors relative grid min-h-10 cursor-pointer place-items-center rounded-xl p-1 hover:bg-foreground/5 has-disabled:cursor-not-allowed has-checked:bg-primary/10 has-checked:ring-2 has-checked:ring-primary has- has-checked:ring-inset"
          key={optionValue}
        >
          <input
            aria-label={optionLabel}
            checked={selected === optionValue}
            className="absolute inset-0 size-full cursor-[inherit] appearance-none opacity-0"
            form={form}
            name={name ?? fallbackName}
            onChange={() => {
              setInternal(optionValue);
              onValueChange?.(optionValue);
            }}
            type="radio"
            value={optionValue}
          />
          <AgentAvatar
            aria-hidden="true"
            className="pointer-events-none"
            seed={optionLabel}
            size={size}
            {...look}
          />
        </label>
      ))}
    </fieldset>
  );
};
