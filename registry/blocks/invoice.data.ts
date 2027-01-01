export interface InvoiceParty {
  name: string;
  lines: string[];
}

export interface InvoiceLine {
  id: string;
  name: string;
  about?: string;
  quantity: number;
  price: number;
}

export type InvoiceStatus = 'draft' | 'due' | 'paid' | 'overdue';

export interface InvoiceData {
  number: string;
  status: InvoiceStatus;
  issued: string;
  due: string;
  from: InvoiceParty;
  to: InvoiceParty;
  lines: InvoiceLine[];
  tax?: { name: string; rate: number };
  discount?: number;
  note?: string;
}

export const sampleInvoice: InvoiceData = {
  number: '0042',
  status: 'due',
  issued: '2027-01-04',
  due: '2027-01-18',
  from: { name: 'Harbour Studio', lines: ['12 Quay Street', 'Bristol', 'hello@example.com'] },
  to: { name: 'Corner Bakery', lines: ['8 Mill Lane', 'Bath', 'accounts@example.com'] },
  lines: [
    {
      id: 'design',
      name: 'Website design',
      about: 'Home, menu and order pages',
      quantity: 1,
      price: 1800,
    },
    { id: 'photos', name: 'Photography', about: 'Half days', quantity: 2, price: 320 },
    { id: 'print', name: 'Printed menus', quantity: 50, price: 2.4 },
  ],
  tax: { name: 'VAT', rate: 0.2 },
  note: 'Please put the invoice number on your payment.',
};
