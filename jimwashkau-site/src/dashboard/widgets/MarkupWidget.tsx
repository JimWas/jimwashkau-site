import { ArrowUpRight, PenLine } from 'lucide-react';

export default function MarkupWidget() {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
          <PenLine className="h-4 w-4" />
        </span>
        <div>
          <div className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
            SnapMark / Markup
          </div>
          <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
            Screenshot &amp; image annotator
          </div>
        </div>
      </div>

      <a
        href="/markup"
        className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900"
      >
        Open
        <ArrowUpRight className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}
