import React, { useMemo, useState } from 'react';
import { Home, Receipt, AlertTriangle, CalendarDays, ImageIcon } from 'lucide-react';
import {
  bills,
  billsLedgerNote,
  billsScreenshotFolder,
  type Bill,
  type BillScreenshot,
  type BillStatus,
} from './data/bills';

function formatAmount(bill: Bill): string {
  if (bill.amount == null) return '— TBD —';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: bill.currency,
  }).format(bill.amount);
}

function formatDue(bill: Bill): string {
  if (bill.dueDay == null) return 'No fixed day';
  return `Due day ${bill.dueDay}`;
}

function statusLabel(status: BillStatus): string {
  switch (status) {
    case 'paid':
      return 'Paid';
    case 'scheduled':
      return 'Scheduled';
    case 'due':
      return 'Due';
    default:
      return 'Placeholder';
  }
}

function ScreenshotSlot({ shot }: { shot: BillScreenshot }) {
  const [missing, setMissing] = useState(false);

  if (missing) {
    return (
      <div className="flex min-h-40 flex-col items-center justify-center gap-2 border border-dashed border-white/15 bg-black/40 px-4 py-8 text-center">
        <ImageIcon className="text-zinc-600" size={28} />
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">Screenshot pending</p>
        <p className="max-w-xs break-all font-mono text-xs text-zinc-600">{shot.src}</p>
        <p className="font-mono text-[11px] text-zinc-600">
          Drop file at {billsScreenshotFolder}
          {shot.src.replace('/bills', '')}
        </p>
      </div>
    );
  }

  return (
    <a
      href={shot.src}
      target="_blank"
      rel="noopener noreferrer"
      className="block overflow-hidden border border-white/10 bg-black/40 transition-colors hover:border-brand/50"
    >
      <img
        src={shot.src}
        alt={shot.alt}
        className="max-h-80 w-full object-contain"
        onError={() => setMissing(true)}
      />
    </a>
  );
}

const Bills: React.FC = () => {
  const placeholderCount = useMemo(
    () => bills.filter((bill) => bill.isPlaceholder).length,
    [],
  );

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-brand selection:text-white">
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <a href="/" className="group flex items-center text-xl font-bold uppercase tracking-tighter">
            <Home className="mr-2 text-zinc-500 transition-colors group-hover:text-brand" size={20} />
            JimWashkau<span className="text-brand">.com</span>
          </a>
          <div className="text-sm font-bold uppercase tracking-[0.2em] text-brand">Bills Ledger</div>
        </div>
      </nav>

      <section className="relative overflow-hidden pb-16 pt-40">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,102,204,0.1)_0%,transparent_70%)]" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
          <div className="mb-6 inline-block border border-brand px-3 py-1 text-[10px] font-bold uppercase tracking-[0.3em] text-brand">
            Personal · Unlisted URL
          </div>
          <h1 className="mb-8 text-5xl font-black uppercase leading-[0.9] md:text-7xl">
            All <span className="text-brand">Bills</span>
          </h1>
          <p className="mx-auto max-w-2xl font-mono text-xl italic text-zinc-400">
            /// Recurring obligations from a local data file — not linked from the homepage.
          </p>
        </div>
      </section>

      <section className="pb-10">
        <div className="mx-auto max-w-4xl px-6">
          <div className="flex items-start gap-4 border border-amber-500/30 bg-amber-500/5 px-5 py-4">
            <AlertTriangle className="mt-0.5 shrink-0 text-amber-400" size={20} />
            <div className="space-y-2 text-left">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber-300">
                Scaffold data — needs Jim&apos;s input
              </p>
              <p className="font-mono text-sm leading-relaxed text-zinc-400">
                {billsLedgerNote} {placeholderCount} placeholder{' '}
                {placeholderCount === 1 ? 'row' : 'rows'} shown.
              </p>
              <p className="font-mono text-xs leading-relaxed text-zinc-500">
                Screenshots: put files in{' '}
                <span className="text-zinc-300">
                  {billsScreenshotFolder}/&lt;bill-id&gt;/
                </span>{' '}
                (served as <span className="text-zinc-300">/bills/&lt;bill-id&gt;/...</span>), then list each{' '}
                <span className="text-zinc-300">src</span> on the bill in{' '}
                <span className="text-zinc-300">src/data/bills.ts</span>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-32">
        <div className="mx-auto max-w-4xl space-y-6 px-6">
          <div className="flex items-center gap-3 border-b border-white/10 pb-6">
            <Receipt className="text-brand" size={22} />
            <h2 className="text-xl font-black uppercase tracking-tight">Ledger</h2>
            <span className="ml-auto font-mono text-xs uppercase tracking-widest text-zinc-500">
              {bills.length} entries
            </span>
          </div>

          <ul className="space-y-6">
            {bills.map((bill) => (
              <li key={bill.id} className="border border-white/10 bg-zinc-950/80 px-5 py-5 md:px-6 md:py-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-black uppercase tracking-tight text-white">{bill.name}</h3>
                      {bill.isPlaceholder && (
                        <span className="border border-amber-400/40 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300">
                          Placeholder
                        </span>
                      )}
                    </div>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">{bill.category}</p>
                    <p className="font-mono text-sm leading-relaxed text-zinc-400">{bill.notes}</p>
                    <p className="font-mono text-[11px] text-zinc-600">id: {bill.id}</p>
                  </div>
                  <div className="shrink-0 space-y-2 md:text-right">
                    <p className="text-2xl font-black tabular-nums text-white">{formatAmount(bill)}</p>
                    <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-500 md:justify-end">
                      <CalendarDays size={14} className="text-zinc-600" />
                      {formatDue(bill)}
                    </p>
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-500">
                      Status · {statusLabel(bill.status)}
                    </p>
                  </div>
                </div>

                {bill.screenshots.length > 0 && (
                  <div className="mt-5 space-y-3 border-t border-white/10 pt-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-500">
                      Screenshots · {bill.screenshots.length}
                    </p>
                    <div
                      className={`grid gap-3 ${bill.screenshots.length > 1 ? 'sm:grid-cols-2' : ''}`}
                    >
                      {bill.screenshots.map((shot) => (
                        <ScreenshotSlot key={shot.src} shot={shot} />
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>

          <p className="pt-8 text-center font-mono text-xs uppercase tracking-widest text-zinc-600">
            Direct path · /bills · Data: src/data/bills.ts · Images: {billsScreenshotFolder}/
          </p>
        </div>
      </section>

      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 sm:flex-row">
          <a href="/" className="transition-colors hover:text-brand">
            Home
          </a>
          <span className="font-mono normal-case tracking-normal text-zinc-600">Unlisted personal page</span>
        </div>
      </footer>
    </div>
  );
};

export default Bills;
