import { ArrowUpRight } from 'lucide-react';
import { siteUpdates } from '../../data/siteUpdates';
import type { WidgetInstance } from '../types';

export default function UpdatesWidget({ widget }: { widget: WidgetInstance }) {
  const limit = Number(widget.settings.limit ?? 5);
  const items = siteUpdates.slice(0, limit);

  return (
    <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
      {items.map((item) => (
        <li key={`${item.date}-${item.title}`} className="py-1.5 first:pt-0 last:pb-0">
          <a
            href={item.href || '/whats-new'}
            className="group flex items-start justify-between gap-2 text-xs text-zinc-800 hover:text-sky-600 dark:text-zinc-200 dark:hover:text-sky-400"
          >
            <div>
              <div className="font-medium leading-snug">{item.title}</div>
              <div className="text-[11px] text-zinc-400">{item.date}</div>
            </div>
            <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
          </a>
        </li>
      ))}
    </ul>
  );
}
