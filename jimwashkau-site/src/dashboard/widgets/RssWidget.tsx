import { useEffect, useState, useCallback } from 'react';
import { ExternalLink } from 'lucide-react';
import type { WidgetInstance } from '../types';

interface RssItem {
  title: string;
  link: string;
  pubDate: string;
  domain: string;
}

function formatRelativeTime(dateStr: string): string {
  const time = Date.parse(dateStr);
  if (Number.isNaN(time)) return '';
  const diffMin = Math.max(1, Math.floor((Date.now() - time) / 60000));
  if (diffMin < 60) return `${diffMin}m`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h`;
  return `${Math.floor(diffHr / 24)}d`;
}

export default function RssWidget({
  widget,
  refreshKey,
}: {
  widget: WidgetInstance;
  refreshKey: number;
}) {
  const feedUrl = (widget.settings.feedUrl as string) || 'https://hnrss.org/frontpage?count=8';
  const limit = Number(widget.settings.limit ?? 6);

  const [items, setItems] = useState<RssItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFeed = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/rss?url=${encodeURIComponent(feedUrl)}&limit=${limit}`);
      if (!res.ok) throw new Error('Feed unavailable');
      const json = await res.json();
      setItems(Array.isArray(json.items) ? json.items : []);
    } catch {
      setError('Could not load feed');
    } finally {
      setLoading(false);
    }
  }, [feedUrl, limit]);

  useEffect(() => {
    void fetchFeed();
  }, [fetchFeed, refreshKey]);

  if (loading && items.length === 0) {
    return <div className="text-xs text-zinc-400">Loading feed...</div>;
  }

  if (error && items.length === 0) {
    return <div className="text-xs text-red-500">{error}</div>;
  }

  return (
    <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
      {items.map((item, idx) => (
        <li key={`${item.link}-${idx}`} className="py-2 first:pt-0 last:pb-0">
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group block space-y-0.5"
          >
            <div className="flex items-start justify-between gap-2 text-xs font-medium leading-snug text-zinc-800 group-hover:text-sky-600 dark:text-zinc-200 dark:group-hover:text-sky-400">
              <span>{item.title}</span>
              <ExternalLink className="mt-0.5 h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
              {item.domain && <span>{item.domain}</span>}
              {item.domain && item.pubDate && <span>·</span>}
              {item.pubDate && <span>{formatRelativeTime(item.pubDate)}</span>}
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}
