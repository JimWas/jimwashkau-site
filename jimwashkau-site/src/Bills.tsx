import React, { useState } from 'react';
import { Home, Receipt, CreditCard, ImageIcon } from 'lucide-react';
import {
  bills,
  creditCardBalances,
  billsScreenshotFolder,
  formatBillAmount,
  formatBillPeriod,
  type BillEntry,
} from './data/bills';

function Screenshot({ entry }: { entry: BillEntry }) {
  const [missing, setMissing] = useState(false);

  if (missing) {
    return (
      <div className="flex min-h-48 flex-col items-center justify-center gap-2 border border-dashed border-white/15 bg-black/40 px-4 py-10 text-center">
        <ImageIcon className="text-zinc-600" size={28} />
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">Screenshot pending</p>
        <p className="max-w-xs break-all font-mono text-xs text-zinc-600">{entry.screenshot}</p>
        <p className="font-mono text-[11px] text-zinc-600">
          Drop file at {billsScreenshotFolder}
          {entry.screenshot.replace('/bills', '')}
        </p>
      </div>
    );
  }

  return (
    <a
      href={entry.screenshot}
      target="_blank"
      rel="noopener noreferrer"
      className="block overflow-hidden border border-white/10 bg-black/40 transition-colors hover:border-brand/50"
    >
      <img
        src={entry.screenshot}
        alt={`${entry.label} — ${formatBillPeriod(entry)}`}
        className="max-h-[36rem] w-full object-contain"
        onError={() => setMissing(true)}
      />
    </a>
  );
}

function EntryCard({ entry }: { entry: BillEntry }) {
  return (
    <li className="border border-white/10 bg-zinc-950/80 px-5 py-5 md:px-6 md:py-6">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0 space-y-1">
          <h3 className="text-lg font-black uppercase tracking-tight text-white md:text-xl">{entry.label}</h3>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand">{formatBillPeriod(entry)}</p>
        </div>
        <div className="shrink-0 sm:text-right">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-500">{entry.amountLabel}</p>
          <p className="mt-1 text-2xl font-black tabular-nums text-white md:text-3xl">{formatBillAmount(entry)}</p>
        </div>
      </div>
      <Screenshot entry={entry} />
    </li>
  );
}

function Section({
  title,
  icon,
  entries,
}: {
  title: string;
  icon: React.ReactNode;
  entries: BillEntry[];
}) {
  return (
    <section className="space-y-6">
      <div className="flex items-center gap-3 border-b border-white/10 pb-6">
        {icon}
        <h2 className="text-xl font-black uppercase tracking-tight">{title}</h2>
        <span className="ml-auto font-mono text-xs uppercase tracking-widest text-zinc-500">
          {entries.length} {entries.length === 1 ? 'entry' : 'entries'}
        </span>
      </div>
      {entries.length === 0 ? (
        <p className="font-mono text-sm text-zinc-500">No entries yet.</p>
      ) : (
        <ul className="space-y-6">
          {entries.map((entry) => (
            <EntryCard key={`${entry.id}-${entry.year}-${entry.month}`} entry={entry} />
          ))}
        </ul>
      )}
    </section>
  );
}

const Bills: React.FC = () => {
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
            /// Label, period, amount, and screenshot — not linked from the homepage.
          </p>
        </div>
      </section>

      <section className="pb-32">
        <div className="mx-auto max-w-4xl space-y-20 px-6">
          <Section
            title="Bills"
            icon={<Receipt className="text-brand" size={22} />}
            entries={bills}
          />
          <Section
            title="Credit Card Balances"
            icon={<CreditCard className="text-brand" size={22} />}
            entries={creditCardBalances}
          />

          <p className="pt-4 text-center font-mono text-xs uppercase tracking-widest text-zinc-600">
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
