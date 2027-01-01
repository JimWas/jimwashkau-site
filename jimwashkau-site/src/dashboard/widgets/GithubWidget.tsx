import { useCallback, useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import type { WidgetInstance } from '../types';

interface ReleaseItem {
  title: string;
  link: string;
  pubDate: string;
}

export default function GithubWidget({
  widget,
  refreshKey,
}: {
  widget: WidgetInstance;
  refreshKey: number;
}) {
  const repo = ((widget.settings.repo as string) || 'facebook/react').trim();
  const limit = Number(widget.settings.limit ?? 5);

  const [items, setItems] = useState<ReleaseItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchReleases = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const feedUrl = `https://github.com/${repo}/releases.atom`;
      const res = await fetch(`/api/rss?url=${encodeURIComponent(feedUrl)}&limit=${limit}`);
      if (!res.ok) throw new Error('Failed');
      const json = await res.json();
      setItems(Array.isArray(json.items) ? json.items : []);
    } catch {
      setError('Could not load releases');
    } finally {
      setLoading(false);
    }
  }, [repo, limit]);

  useEffect(() => {
    void fetchReleases();
  }, [fetchReleases, refreshKey]);

  if (loading && items.length === 0) {
    return <div className="text-xs text-zinc-400">Loading releases for {repo}...</div>;
  }

  if (error && items.length === 0) {
    return <div className="text-xs text-red-500">{error}</div>;
  }

  return (
    <div className="space-y-2">
      <div className="text-[11px] font-medium text-zinc-400">{repo}</div>
      <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
        {items.map((item, idx) => (
          <li key={`${item.link}-${idx}`} className="py-1.5 first:pt-0 last:pb-0">
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-2 text-xs font-medium text-zinc-800 hover:text-sky-600 dark:text-zinc-200 dark:hover:text-sky-400"
            >
              <span className="truncate">{item.title}</span>
              <ExternalLink className="h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
