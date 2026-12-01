/**
 * Personal bills ledger — edit this file to add/update entries.
 * The /bills page reads only from this module (no API).
 *
 * Screenshots: drop files under public/bills/<id>/ then set screenshot
 * to the public URL (e.g. '/bills/google-workspace/2026-12.png').
 */

/** Calendar month constrained to 1–12 so Date formatting cannot silently roll over. */
export type BillMonth = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export interface BillEntry {
  id: string;
  label: string;
  month: BillMonth;
  year: number;
  /** USD total shown as text on the page (ending balance / card balance). */
  amount: number;
  /** Short label for the amount, e.g. "Ending balance" or "Balance". */
  amountLabel: string;
  /** Public URL under /bills/... (file lives in public/bills/). */
  screenshot: string;
}

/** Folder for bill screenshots (repo path). */
export const billsScreenshotFolder = 'public/bills';

export function formatBillPeriod(entry: BillEntry): string {
  if (entry.month < 1 || entry.month > 12) {
    throw new Error(`Invalid bill month: ${entry.month} (expected 1–12)`);
  }
  const date = new Date(entry.year, entry.month - 1, 1);
  return date.toLocaleString('en-US', { month: 'long', year: 'numeric' });
}

export function formatBillAmount(entry: BillEntry): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(entry.amount);
}

/** Recurring / utility-style bills. */
export const bills: BillEntry[] = [
  {
    id: 'google-workspace',
    label: 'Google Workspace',
    month: 12,
    year: 2026,
    // Ending balance from admin.google.com billing transactions Dec 1, 2026.
    amount: 29.9,
    amountLabel: 'Ending balance',
    screenshot: '/bills/google-workspace/2026-12.png',
  },
];

/** Credit card balance screenshots (separate section on the page). */
export const creditCardBalances: BillEntry[] = [
  {
    id: 'pnc-rewards',
    label: 'PNC Rewards Card Balance',
    month: 12,
    year: 2026,
    // Card balance from PNC Credit Card Accounts screenshot (past due).
    amount: 10853.96,
    amountLabel: 'Balance',
    screenshot: '/bills/pnc-rewards/2026-12.png',
  },
];
