import { cn } from '@/lib/utils';
import type { WalletAccount } from './types';

const tints = ['var(--ember-via)', 'var(--info)', 'var(--success)', 'var(--warning)'];

function glass(name: string) {
  const at = [...name].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % tints.length;
  const mix = (index: number, amount: number) =>
    `color-mix(in oklab, ${tints[index % tints.length]} ${amount}%, var(--card))`;
  return `radial-gradient(circle at 30% 25%, ${mix(at + 1, 55)}, ${mix(at, 40)} 70%)`;
}

export function AccountAvatar({
  account,
  className,
}: {
  account: WalletAccount;
  className?: string;
}) {
  if (account.avatar) return <>{account.avatar}</>;
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid h-7 w-7 shrink-0 place-items-center rounded-full font-semibold text-foreground text-xs shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--foreground)_12%,transparent)]',
        className,
      )}
      style={{ background: glass(account.name) }}
    >
      {account.name.slice(0, 1)}
    </span>
  );
}
