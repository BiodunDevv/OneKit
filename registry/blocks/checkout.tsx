'use client';

import { Check, Minus, Package, Plus, Trash2, Undo2 } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  type ComponentPropsWithRef,
  type FormEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';
import { EASE_OUT, SPRING_LAYOUT } from '@/lib/ease';
import { useMessages } from '@/lib/messages';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { DigitSwap } from '@/registry/ui/digit-swap';
import { Input } from '@/registry/ui/input';
import { RadioGroup, RadioGroupItem } from '@/registry/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/registry/ui/select';
import {
  type CheckoutDelivery,
  type CheckoutItem,
  checkoutCountries,
  checkoutDelivery,
  checkoutItems,
} from './checkout.data';

export type { CheckoutDelivery, CheckoutItem } from './checkout.data';

export const checkoutMessages = {
  title: 'Checkout',
  contact: 'Contact',
  email: 'Email',
  delivery: 'Delivery',
  name: 'Full name',
  address: 'Address',
  city: 'City',
  postcode: 'Postcode',
  country: 'Country',
  speed: 'Delivery speed',
  payment: 'Payment',
  basket: 'Your basket',
  quantity: 'Quantity of {name}',
  less: 'One less {name}',
  more: 'One more {name}',
  remove: 'Remove {name}',
  removed: '{name} removed',
  undo: 'Undo',
  empty: 'Your basket is empty.',
  subtotal: 'Subtotal',
  discount: 'Discount',
  free: 'Free',
  total: 'Total',
  code: 'Discount code',
  apply: 'Apply',
  applied: '{code} applied',
  badCode: 'That code does not work.',
  pay: 'Pay {total}',
  needed: 'Fill this in.',
  badEmail: 'Enter a full email address.',
  failed: 'The payment did not go through. You have not been charged. Try again.',
  doneTitle: 'Thank you, your order is in',
  doneText: 'We sent the details to {email}.',
};

export type CheckoutMessages = typeof checkoutMessages;

export interface CheckoutDetails {
  email: string;
  name: string;
  address: string;
  city: string;
  postcode: string;
  country: string;
}

export interface CheckoutOrder extends CheckoutDetails {
  items: CheckoutItem[];
  delivery: string;
  code?: string;
  total: number;
}

export interface CheckoutProps extends Omit<ComponentPropsWithRef<'div'>, 'children'> {
  items?: CheckoutItem[];
  delivery?: CheckoutDelivery[];
  countries?: string[];
  payment?: ReactNode;
  onPay?: (order: CheckoutOrder) => void | Promise<void>;
  onCode?: (code: string) => number | null | Promise<number | null>;
  onItemsChange?: (items: CheckoutItem[]) => void;
  currency?: string;
  locale?: string;
  labels?: Partial<CheckoutMessages>;
}

const fields = ['email', 'name', 'address', 'city', 'postcode'] as const;
type Field = (typeof fields)[number];

const blank: CheckoutDetails = {
  email: '',
  name: '',
  address: '',
  city: '',
  postcode: '',
  country: '',
};

const fills: Record<Field, string> = {
  email: 'email',
  name: 'name',
  address: 'street-address',
  city: 'address-level2',
  postcode: 'postal-code',
};

const ROUND =
  'grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-40 disabled:hover:bg-transparent [&_svg]:size-3.5';

export function Checkout({
  items: startItems = checkoutItems,
  delivery = checkoutDelivery,
  countries = checkoutCountries,
  payment,
  onPay,
  onCode,
  onItemsChange,
  currency = 'USD',
  locale = 'en-US',
  labels,
  className,
  ...props
}: CheckoutProps) {
  const say = useMessages('checkout', checkoutMessages, labels);
  const still = useReducedMotion() ?? false;
  const [items, setItems] = useState(startItems);
  const [gone, setGone] = useState<{ item: CheckoutItem; at: number } | null>(null);
  const [details, setDetails] = useState({ ...blank, country: countries[0] ?? '' });
  const [problems, setProblems] = useState<Partial<Record<Field, string>>>({});
  const [speed, setSpeed] = useState(delivery[0]?.id ?? '');
  const [code, setCode] = useState('');
  const [discount, setDiscount] = useState<{ code: string; off: number } | null>(null);
  const [codeProblem, setCodeProblem] = useState('');
  const [checking, setChecking] = useState(false);
  const [state, setState] = useState<'open' | 'paying' | 'failed' | 'done'>('open');
  const form = useRef<HTMLFormElement>(null);
  const undo = useRef<HTMLButtonElement>(null);
  const basket = useRef<HTMLHeadingElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (state === 'done') thanks.current?.focus();
  }, [state]);

  const money = (value: number) =>
    new Intl.NumberFormat(locale, { style: 'currency', currency }).format(value);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const off = Math.min(discount?.off ?? 0, subtotal);
  const shipping = delivery.find((one) => one.id === speed)?.price ?? 0;
  const total = subtotal - off + shipping;

  const change = (next: CheckoutItem[]) => {
    setItems(next);
    onItemsChange?.(next);
  };
  const count = (id: string, by: number) =>
    change(
      items.map((item) => (item.id === id ? { ...item, quantity: item.quantity + by } : item)),
    );
  const remove = (item: CheckoutItem) => {
    setGone({ item, at: items.indexOf(item) });
    change(items.filter((one) => one.id !== item.id));
    requestAnimationFrame(() => undo.current?.focus());
  };
  const putBack = () => {
    if (!gone) return;
    change(items.toSpliced(gone.at, 0, gone.item));
    setGone(null);
    basket.current?.focus();
  };

  const applyCode = async () => {
    const wanted = code.trim();
    if (!wanted || !onCode || checking) return;
    setChecking(true);
    setCodeProblem('');
    try {
      const value = await onCode(wanted);
      if (value === null) setCodeProblem(say('badCode'));
      else {
        setDiscount({ code: wanted, off: value });
        setCode('');
      }
    } catch {
      setCodeProblem(say('badCode'));
    }
    setChecking(false);
  };

  const check = (field: Field, value: string) => {
    if (!value.trim()) return say('needed');
    if (field === 'email' && !/^\S+@\S+\.\S+$/.test(value.trim())) return say('badEmail');
    return '';
  };

  const pay = async (event: FormEvent) => {
    event.preventDefault();
    if (state === 'paying' || items.length === 0) return;
    const found: Partial<Record<Field, string>> = {};
    for (const field of fields) {
      const problem = check(field, details[field]);
      if (problem) found[field] = problem;
    }
    setProblems(found);
    const first = fields.find((field) => found[field]);
    if (first) {
      form.current?.querySelector<HTMLInputElement>(`input[name="${first}"]`)?.focus();
      return;
    }
    setState('paying');
    try {
      await onPay?.({ ...details, items, delivery: speed, code: discount?.code, total });
      setState('done');
    } catch {
      setState('failed');
    }
  };

  const field = (name: Field, wide = true) => (
    <Input
      name={name}
      label={say(name)}
      type={name === 'email' ? 'email' : 'text'}
      autoComplete={fills[name]}
      aria-required="true"
      value={details[name]}
      error={problems[name]}
      onChange={(value) => {
        setDetails({ ...details, [name]: value });
        if (problems[name]) setProblems({ ...problems, [name]: undefined });
      }}
      className={wide ? '@md:col-span-2' : undefined}
    />
  );

  if (state === 'done')
    return (
      <div
        data-slot="checkout"
        className={cn('grid w-full min-h-80 place-items-center text-center', className)}
        {...props}
      >
        <motion.div
          initial={still ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE_OUT }}
          className="flex flex-col items-center"
        >
          <span className="grid size-12 place-items-center rounded-full bg-success text-success-foreground">
            <Check aria-hidden="true" className="size-6" />
          </span>
          <h2
            ref={thanks}
            tabIndex={-1}
            className="mt-5 text-balance font-semibold text-2xl tracking-tight outline-none"
          >
            {say('doneTitle')}
          </h2>
          <p className="mt-1.5 text-muted-foreground text-sm [overflow-wrap:anywhere]">
            {say('doneText', { email: details.email })}
          </p>
        </motion.div>
      </div>
    );

  return (
    <div data-slot="checkout" className={cn('@container w-full', className)} {...props}>
      <form
        ref={form}
        noValidate
        onSubmit={pay}
        aria-label={say('title')}
        className="grid items-start gap-8 @3xl:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] @3xl:gap-10"
      >
        <div className="flex min-w-0 flex-col gap-8">
          <section>
            <h2 className="mb-4 font-semibold text-lg tracking-tight">{say('contact')}</h2>
            {field('email')}
          </section>

          <section>
            <h2 className="mb-4 font-semibold text-lg tracking-tight">{say('delivery')}</h2>
            <div className="grid gap-4 @md:grid-cols-2">
              {field('name')}
              {field('address')}
              {field('city', false)}
              {field('postcode', false)}
              {countries.length ? (
                // biome-ignore lint/a11y/useSemanticElements: The select is a button, so a group names it.
                <div
                  role="group"
                  aria-label={say('country')}
                  className="flex flex-col gap-1.5 @md:col-span-2"
                >
                  <span aria-hidden="true" className="px-1 font-medium text-sm">
                    {say('country')}
                  </span>
                  <Select
                    value={details.country}
                    onValueChange={(country) => setDetails({ ...details, country })}
                  >
                    <SelectTrigger className="h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country} value={country}>
                          {country}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              ) : null}
            </div>
            <RadioGroup
              aria-label={say('speed')}
              value={speed}
              onValueChange={setSpeed}
              className="mt-5 gap-0 divide-y rounded-2xl border bg-card"
            >
              {delivery.map((one) => (
                <div key={one.id} className="flex items-center gap-3 px-4">
                  <RadioGroupItem
                    value={one.id}
                    label={one.name}
                    description={one.about}
                    className="flex-1 py-3.5"
                  />
                  <span className="text-sm tabular-nums">
                    {one.price ? money(one.price) : say('free')}
                  </span>
                </div>
              ))}
            </RadioGroup>
          </section>

          {payment ? (
            <section>
              <h2 className="mb-4 font-semibold text-lg tracking-tight">{say('payment')}</h2>
              {payment}
            </section>
          ) : null}
        </div>

        <section
          data-part="panel"
          className="min-w-0 rounded-3xl border bg-card p-5 @3xl:sticky @3xl:top-4"
        >
          <h2
            ref={basket}
            tabIndex={-1}
            className="font-semibold text-lg tracking-tight outline-none"
          >
            {say('basket')}
          </h2>
          {items.length === 0 ? (
            <p className="py-6 text-muted-foreground text-sm">{say('empty')}</p>
          ) : null}
          <ul className="divide-y">
            <AnimatePresence initial={false}>
              {items.map((item) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, height: still ? 'auto' : 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: still ? 'auto' : 0 }}
                  transition={still ? { duration: 0 } : SPRING_LAYOUT}
                  className="overflow-hidden"
                >
                  <div className="flex gap-3 py-4">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt=""
                        className="size-14 shrink-0 rounded-xl object-cover"
                      />
                    ) : (
                      <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-muted text-muted-foreground">
                        <Package aria-hidden="true" className="size-5" />
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <p className="min-w-0 truncate font-medium text-sm">{item.name}</p>
                        <p className="text-sm tabular-nums">{money(item.price * item.quantity)}</p>
                      </div>
                      {item.about ? (
                        <p className="truncate text-muted-foreground text-xs">{item.about}</p>
                      ) : null}
                      {/* biome-ignore lint/a11y/useSemanticElements: A fieldset cannot be laid out in a row. */}
                      <div
                        role="group"
                        aria-label={say('quantity', { name: item.name })}
                        className="-ms-2 mt-1 flex items-center"
                      >
                        <button
                          type="button"
                          aria-label={say('less', { name: item.name })}
                          disabled={item.quantity <= 1}
                          onClick={() => count(item.id, -1)}
                          className={ROUND}
                        >
                          <Minus aria-hidden="true" />
                        </button>
                        <span
                          aria-live="polite"
                          className="min-w-6 text-center text-sm tabular-nums"
                        >
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={say('more', { name: item.name })}
                          disabled={item.quantity >= (item.most ?? 99)}
                          onClick={() => count(item.id, 1)}
                          className={ROUND}
                        >
                          <Plus aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          aria-label={say('remove', { name: item.name })}
                          onClick={() => remove(item)}
                          className={cn(ROUND, 'ms-auto -me-2')}
                        >
                          <Trash2 aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          {gone ? (
            <div
              role="status"
              className="mb-3 flex items-center justify-between gap-2 rounded-xl bg-muted py-1.5 ps-3.5 pe-1.5 text-sm"
            >
              <span className="min-w-0 truncate">{say('removed', { name: gone.item.name })}</span>
              <Button ref={undo} type="button" size="sm" variant="ghost" onClick={putBack}>
                <Undo2 aria-hidden="true" />
                {say('undo')}
              </Button>
            </div>
          ) : null}

          {onCode ? (
            <div className="border-t py-4">
              {discount ? (
                <p role="status" className="flex items-center gap-2 text-sm">
                  <Check aria-hidden="true" className="size-4 text-success" />
                  {say('applied', { code: discount.code })}
                </p>
              ) : (
                <div className="flex items-start gap-2">
                  <Input
                    aria-label={say('code')}
                    placeholder={say('code')}
                    autoComplete="off"
                    value={code}
                    error={codeProblem}
                    onChange={(value) => {
                      setCode(value);
                      setCodeProblem('');
                    }}
                    onKeyDown={(event) => {
                      if (event.key !== 'Enter' || event.nativeEvent.isComposing) return;
                      event.preventDefault();
                      void applyCode();
                    }}
                    className="min-w-0 flex-1"
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    loading={checking}
                    onClick={applyCode}
                    className="min-h-11"
                  >
                    {say('apply')}
                  </Button>
                </div>
              )}
            </div>
          ) : null}

          <dl className="flex flex-col gap-2 border-t pt-4 text-sm tabular-nums">
            <div className="flex justify-between gap-3">
              <dt className="text-muted-foreground">{say('subtotal')}</dt>
              <dd>{money(subtotal)}</dd>
            </div>
            {off ? (
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">{say('discount')}</dt>
                <dd>−{money(off)}</dd>
              </div>
            ) : null}
            <div className="flex justify-between gap-3">
              <dt className="text-muted-foreground">{say('delivery')}</dt>
              <dd>{shipping ? money(shipping) : say('free')}</dd>
            </div>
            <div className="mt-1 flex items-baseline justify-between gap-3 border-t pt-3 font-semibold">
              <dt>{say('total')}</dt>
              <dd className="text-xl">
                <span className="sr-only">{money(total)}</span>
                <span aria-hidden="true">
                  <DigitSwap value={money(total)} />
                </span>
              </dd>
            </div>
          </dl>
          {state === 'failed' ? (
            <p role="alert" className="mt-4 text-destructive text-sm">
              {say('failed')}
            </p>
          ) : null}
          <Button
            type="submit"
            size="lg"
            loading={state === 'paying'}
            disabled={items.length === 0}
            className="mt-5 w-full"
          >
            {say('pay', { total: money(total) })}
          </Button>
        </section>
      </form>
    </div>
  );
}
