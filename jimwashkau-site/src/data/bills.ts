/**
 * Personal bills ledger — edit this file to add/update entries.
 * The /bills page reads only from this module (no API).
 *
 * Screenshots: drop files under public/bills/<id>/ then set screenshot
 * to the public URL (e.g. '/bills/google-workspace/2026-12.png').
 */

export interface BillEntry {
  id: string;
  label: string;
  /** Calendar month 1–12 */
  month: number;
  year: number;
  /** Public URL under /bills/... (file lives in public/bills/). */
  screenshot: string;
}

/** Folder for bill screenshots (repo path). */
export const billsScreenshotFolder = 'public/bills';

export function formatBillPeriod(entry: BillEntry): string {
  const date = new Date(entry.year, entry.month - 1, 1);
  return date.toLocaleString('en-US', { month: 'long', year: 'numeric' });
}

/** Recurring / utility-style bills. */
export const bills: BillEntry[] = [
  {
    id: 'google-workspace',
    label: 'Google Workspace',
    month: 12,
    year: 2026,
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
    screenshot: '/bills/pnc-rewards/2026-12.png',
  },
];
