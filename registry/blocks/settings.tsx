'use client';

import { type ComponentProps, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { Switch } from '@/registry/ui/switch';

const options = [
  { id: 'email', name: 'Email updates', about: 'A summary every Monday.' },
  { id: 'push', name: 'Push alerts', about: 'When someone mentions you.' },
  { id: 'public', name: 'Public profile', about: 'Anyone can see your name.' },
];

export interface SettingsProps extends ComponentProps<'div'> {
  onSave?: (enabled: string[]) => void;
}

export function Settings({ onSave, className, ...props }: SettingsProps) {
  const [on, setOn] = useState(['email']);
  const [saved, setSaved] = useState(false);

  return (
    <div className={cn('w-full max-w-md rounded-3xl border bg-card p-6', className)} {...props}>
      <h2 className="font-semibold text-xl tracking-tight">Notifications</h2>
      <ul className="my-4 divide-y">
        {options.map((option) => (
          <li key={option.id} className="flex items-center justify-between gap-4 py-3">
            <span className="min-w-0">
              <span className="block font-medium text-sm">{option.name}</span>
              <span className="block text-muted-foreground text-sm">{option.about}</span>
            </span>
            <Switch
              aria-label={option.name}
              checked={on.includes(option.id)}
              onCheckedChange={(checked) => {
                setSaved(false);
                setOn((current) =>
                  checked ? [...current, option.id] : current.filter((id) => id !== option.id),
                );
              }}
            />
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-end gap-3">
        <p role="status" className="text-sm text-success">
          {saved ? 'Saved.' : ''}
        </p>
        <Button
          onClick={() => {
            setSaved(true);
            onSave?.(on);
          }}
        >
          Save changes
        </Button>
      </div>
    </div>
  );
}
