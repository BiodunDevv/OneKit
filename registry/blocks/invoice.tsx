'use client';

import { Printer } from 'lucide-react';
import { type ComponentPropsWithRef, type ReactNode, useId, useRef, useState } from 'react';
import { useMessages } from '@/lib/messages';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import {
  type InvoiceData,
  type InvoiceParty,
  type InvoiceStatus,
  sampleInvoice,
} from './invoice.data';

export type { InvoiceData, InvoiceLine, InvoiceParty, InvoiceStatus } from './invoice.data';

export const invoiceMessages = {
  title: 'Invoice {number}',
  draft: 'Draft',
  due: 'Due',
  paid: 'Paid',
  overdue: 'Overdue',
  issued: 'Issued',
  dueOn: 'Pay by',
  from: 'From',
  to: 'To',
  item: 'Item',
  quantity: 'Quantity',
  price: 'Price',
  amount: 'Amount',
  each: '{quantity} × {price}',
  subtotal: 'Subtotal',
  discount: 'Discount',
  tax: '{name} ({rate})',
  total: 'Total',
  print: 'Print or save',
  pay: 'Pay {total}',
  failed: 'The payment did not go through. Try again.',
};

export type InvoiceMessages = typeof invoiceMessages;

export interface InvoiceProps extends Omit<ComponentPropsWithRef<'div'>, 'children'> {
  invoice?: InvoiceData;
  logo?: ReactNode;
  onPay?: (invoice: InvoiceData, total: number) => void | Promise<void>;
  onPrint?: (invoice: InvoiceData) => void;
  currency?: string;
  locale?: string;
  labels?: Partial<InvoiceMessages>;
}

const tones: Record<InvoiceStatus, string> = {
  draft: 'bg-muted-foreground',
  due: 'bg-warning',
  paid: 'bg-success',
  overdue: 'bg-destructive',
};

const PRINT = `@media print {
  html[data-print-invoice] body *:not([data-print-path], [data-printing], [data-printing] *) { display: none !important; }
  html[data-print-invoice], html[data-print-invoice] body, [data-print-path] { display: block !important; position: static !important; zoom: 1 !important; width: 100% !important; max-width: none !important; height: auto !important; min-height: 0 !important; max-height: none !important; margin: 0 !important; padding: 0 !important; border: 0 !important; overflow: visible !important; transform: none !important; filter: none !important; opacity: 1 !important; background: Canvas !important; color-scheme: light !important; }
  [data-printing] { color-scheme: light; background: Canvas !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; padding: 0 !important; }
  [data-printing] * { color: CanvasText !important; border-color: GrayText !important; }
}`;

function Party({ title, party }: { title: string; party: InvoiceParty }) {
  return (
    <div className="min-w-0">
      <h3 className="text-muted-foreground text-xs">{title}</h3>
      <address className="mt-1 text-sm not-italic leading-6 [overflow-wrap:anywhere]">
        <span className="block font-medium">{party.name}</span>
        {party.lines.map((line) => (
          <span key={line} className="block text-muted-foreground">
            {line}
          </span>
        ))}
      </address>
    </div>
  );
}

export function Invoice({
  invoice = sampleInvoice,
  logo,
  onPay,
  onPrint,
  currency = 'GBP',
  locale = 'en-GB',
  labels,
  className,
  ...props
}: InvoiceProps) {
  const say = useMessages('invoice', invoiceMessages, labels);
  const id = useId();
  const paper = useRef<HTMLElement>(null);
  const [state, setState] = useState<'open' | 'paying' | 'failed'>('open');

  const money = (value: number) =>
    new Intl.NumberFormat(locale, { style: 'currency', currency }).format(value);
  const day = (value: string) =>
    new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(value));
  const digits = new Intl.NumberFormat(locale, { style: 'currency', currency }).resolvedOptions()
    .maximumFractionDigits;
  const places = 10 ** (digits ?? 2);
  const rounded = (value: number) => Math.round(value * places) / places;

  const subtotal = rounded(
    invoice.lines.reduce((sum, line) => sum + rounded(line.quantity * line.price), 0),
  );
  const off = Math.min(invoice.discount ?? 0, subtotal);
  const tax = rounded((subtotal - off) * (invoice.tax?.rate ?? 0));
  const total = rounded(subtotal - off + tax);
  const owed = invoice.status === 'due' || invoice.status === 'overdue';

  const print = () => {
    if (onPrint) return onPrint(invoice);
    const page = document.documentElement;
    const sheet = paper.current;
    page.dataset.printInvoice = '';
    const path: HTMLElement[] = [];
    for (let up = sheet?.parentElement; up && up !== document.body; up = up.parentElement)
      path.push(up);
    sheet?.setAttribute('data-printing', '');
    for (const one of path) one.dataset.printPath = '';
    const clean = () => {
      delete page.dataset.printInvoice;
      sheet?.removeAttribute('data-printing');
      for (const one of path) delete one.dataset.printPath;
    };
    window.addEventListener('afterprint', clean, { once: true });
    window.print();
  };

  const pay = async () => {
    if (state === 'paying') return;
    setState('paying');
    try {
      await onPay?.(invoice, total);
      setState('open');
    } catch {
      setState('failed');
    }
  };

  return (
    <div data-slot="invoice" className={cn('@container w-full max-w-2xl', className)} {...props}>
      <style href="onekit-invoice" precedence="default">
        {PRINT}
      </style>
      <div className="mb-4 flex flex-wrap items-center justify-end gap-2">
        <Button variant="secondary" onClick={print}>
          <Printer aria-hidden="true" />
          {say('print')}
        </Button>
        {owed && onPay ? (
          <Button loading={state === 'paying'} onClick={pay}>
            {say('pay', { total: money(total) })}
          </Button>
        ) : null}
      </div>
      {state === 'failed' ? (
        <p role="alert" className="mb-4 text-end text-destructive text-sm">
          {say('failed')}
        </p>
      ) : null}

      <article
        ref={paper}
        aria-labelledby={`${id}-title`}
        data-part="panel"
        className="rounded-3xl border bg-card p-5 text-card-foreground @lg:p-8"
      >
        <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
          <div className="min-w-0">
            {logo ? <div className="mb-5">{logo}</div> : null}
            <h2
              id={`${id}-title`}
              className="font-semibold text-2xl tabular-nums tracking-tight [overflow-wrap:anywhere]"
            >
              {say('title', { number: invoice.number })}
            </h2>
            <p className="mt-1.5 flex items-center gap-2 text-sm">
              <span
                aria-hidden="true"
                className={cn('size-2 rounded-full', tones[invoice.status])}
              />
              {say(invoice.status)}
            </p>
          </div>
          <dl className="grid grid-cols-[auto_auto] gap-x-5 gap-y-1 text-sm">
            <dt className="text-muted-foreground">{say('issued')}</dt>
            <dd>
              <time dateTime={invoice.issued}>{day(invoice.issued)}</time>
            </dd>
            <dt className="text-muted-foreground">{say('dueOn')}</dt>
            <dd>
              <time dateTime={invoice.due}>{day(invoice.due)}</time>
            </dd>
          </dl>
        </header>

        <div className="mt-8 grid gap-6 @sm:grid-cols-2">
          <Party title={say('from')} party={invoice.from} />
          <Party title={say('to')} party={invoice.to} />
        </div>

        <table className="mt-8 w-full text-sm">
          <thead className="border-b text-muted-foreground text-xs">
            <tr>
              <th scope="col" className="pb-2.5 text-start font-normal">
                {say('item')}
              </th>
              <th scope="col" className="w-20 pb-2.5 text-end font-normal @max-lg:sr-only">
                {say('quantity')}
              </th>
              <th scope="col" className="w-28 pb-2.5 text-end font-normal @max-lg:sr-only">
                {say('price')}
              </th>
              <th scope="col" className="w-28 pb-2.5 text-end font-normal">
                {say('amount')}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {invoice.lines.map((line) => (
              <tr key={line.id} className="break-inside-avoid align-top">
                <th scope="row" className="py-3.5 pe-3 text-start font-medium">
                  {line.name}
                  {line.about ? (
                    <span className="block font-normal text-muted-foreground text-xs leading-5">
                      {line.about}
                    </span>
                  ) : null}
                  <span
                    aria-hidden="true"
                    className="block font-normal text-muted-foreground text-xs tabular-nums leading-5 @lg:hidden"
                  >
                    {say('each', { quantity: line.quantity, price: money(line.price) })}
                  </span>
                </th>
                <td className="py-3.5 text-end tabular-nums @max-lg:sr-only">{line.quantity}</td>
                <td className="py-3.5 text-end tabular-nums @max-lg:sr-only">
                  {money(line.price)}
                </td>
                <td className="py-3.5 text-end tabular-nums">
                  {money(rounded(line.quantity * line.price))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex break-inside-avoid justify-end border-t pt-4">
          <dl className="flex w-full max-w-72 flex-col gap-2 text-sm tabular-nums">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">{say('subtotal')}</dt>
              <dd>{money(subtotal)}</dd>
            </div>
            {off ? (
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">{say('discount')}</dt>
                <dd>−{money(off)}</dd>
              </div>
            ) : null}
            {invoice.tax ? (
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">
                  {say('tax', {
                    name: invoice.tax.name,
                    rate: new Intl.NumberFormat(locale, {
                      style: 'percent',
                      maximumFractionDigits: 2,
                    }).format(invoice.tax.rate),
                  })}
                </dt>
                <dd>{money(tax)}</dd>
              </div>
            ) : null}
            <div className="mt-1 flex items-baseline justify-between gap-4 border-t pt-3 font-semibold">
              <dt>{say('total')}</dt>
              <dd className="text-xl">{money(total)}</dd>
            </div>
          </dl>
        </div>
        {invoice.note ? (
          <p className="mt-8 text-pretty text-muted-foreground text-sm">{invoice.note}</p>
        ) : null}
      </article>
    </div>
  );
}
