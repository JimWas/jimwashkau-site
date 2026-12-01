/**
 * Personal bills ledger — edit this file to add/update real entries.
 * The /bills page reads only from this module (no API).
 * Screenshots: drop files under public/bills/<bill-id>/ then list their
 * public URLs here (e.g. '/bills/rent/statement-2026-04.jpg').
 * Placeholder rows below are labeled clearly; replace with Jim's data.
 */

export type BillStatus = 'due' | 'paid' | 'scheduled' | 'placeholder';

export interface BillScreenshot {
  /** Public URL under /bills/... (files live in public/bills/). */
  src: string;
  alt: string;
}

export interface Bill {
  id: string;
  name: string;
  category: string;
  amount: number | null;
  currency: 'USD';
  dueDay: number | null;
  status: BillStatus;
  notes: string;
  /** Screenshot paths Jim uploads into public/bills/<id>/. */
  screenshots: BillScreenshot[];
  /** When true, shown as scaffold/example — not a real bill. */
  isPlaceholder: boolean;
}

/** Folder Jim should drop screenshots into (repo path). */
export const billsScreenshotFolder = 'public/bills';

export const billsLedgerNote =
  'Scaffold only. Replace placeholder rows in src/data/bills.ts with real bill details, and drop screenshots into public/bills/<bill-id>/.';

export const bills: Bill[] = [
  {
    id: 'placeholder-rent',
    name: 'PLACEHOLDER — Housing / rent',
    category: 'Housing',
    amount: null,
    currency: 'USD',
    dueDay: 1,
    status: 'placeholder',
    notes: 'Replace with real landlord/provider, amount, and due date.',
    screenshots: [
      {
        src: '/bills/placeholder-rent/statement.jpg',
        alt: 'Placeholder rent statement screenshot (file not uploaded yet)',
      },
    ],
    isPlaceholder: true,
  },
  {
    id: 'placeholder-utilities',
    name: 'PLACEHOLDER — Utilities',
    category: 'Utilities',
    amount: null,
    currency: 'USD',
    dueDay: 15,
    status: 'placeholder',
    notes: 'Electric, water, gas, or internet — fill in provider and amount.',
    screenshots: [
      {
        src: '/bills/placeholder-utilities/bill.jpg',
        alt: 'Placeholder utilities bill screenshot (file not uploaded yet)',
      },
    ],
    isPlaceholder: true,
  },
  {
    id: 'placeholder-subscription',
    name: 'PLACEHOLDER — Subscription',
    category: 'Subscriptions',
    amount: null,
    currency: 'USD',
    dueDay: null,
    status: 'placeholder',
    notes: 'Example row for a recurring service. Delete if unused.',
    screenshots: [
      {
        src: '/bills/placeholder-subscription/receipt.jpg',
        alt: 'Placeholder subscription receipt screenshot (file not uploaded yet)',
      },
    ],
    isPlaceholder: true,
  },
];
