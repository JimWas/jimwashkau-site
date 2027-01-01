import { useCallback, useEffect, useState } from 'react';
import { ExternalLink, Plus, Trash2 } from 'lucide-react';
import type { WidgetInstance } from '../types';

interface YtChannel {
  id: string;
  name: string;
  channelId: string;
}

interface VideoItem {
  title: string;
  link: string;
  pubDate: string;
  channelName: string;
}

export default function YoutubeWidget({
  widget,
  refreshKey,
  onUpdateSettings,
}: {
  widget: WidgetInstance;
  refreshKey: number;
  onUpdateSettings: (settings: Record<string, unknown>) => void;
}) {
  const channels = (widget.settings.channels as YtChannel[]) || [];
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState('');
  const [channelId, setChannelId] = useState('');

  const fetchVideos = useCallback(async () => {
    if (channels.length === 0) {
      setVideos([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const results = await Promise.all(
        channels.map(async (ch) => {
          const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(ch.channelId)}`;
          const res = await fetch(`/api/rss?url=${encodeURIComponent(feedUrl)}&limit=3`);
          if (!res.ok) return [];
          const json = await res.json();
          return (json.items || []).map((item: { title: string; link: string; pubDate: string }) => ({
            ...item,
            channelName: ch.name,
          }));
        }),
      );
      const merged = results
        .flat()
        .sort((a, b) => Date.parse(b.pubDate || '0') - Date.parse(a.pubDate || '0'))
        .slice(0, 8);
      setVideos(merged);
    } finally {
      setLoading(false);
    }
  }, [channels]);

  useEffect(() => {
    void fetchVideos();
  }, [fetchVideos, refreshKey]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanId = channelId.trim();
    if (!cleanName || !cleanId) return;
    onUpdateSettings({
      ...widget.settings,
      channels: [...channels, { id: `yt-${Date.now().toString(36)}`, name: cleanName, channelId: cleanId }],
    });
    setName('');
    setChannelId('');
    setAdding(false);
  };

  return (
    <div className="space-y-2.5">
      {loading && videos.length === 0 ? (
        <div className="text-xs text-zinc-400">Loading videos...</div>
      ) : (
        <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {videos.map((v, idx) => (
            <li key={`${v.link}-${idx}`} className="py-1.5 first:pt-0 last:pb-0">
              <a
                href={v.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group block space-y-0.5"
              >
                <div className="flex items-start justify-between gap-2 text-xs font-medium leading-snug text-zinc-800 group-hover:text-red-600 dark:text-zinc-200 dark:group-hover:text-red-400">
                  <span className="line-clamp-2">{v.title}</span>
                  <ExternalLink className="mt-0.5 h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
                <div className="text-[11px] text-zinc-400">{v.channelName}</div>
              </a>
            </li>
          ))}
        </ul>
      )}

      {channels.length > 0 && (
        <div className="flex flex-wrap gap-1 pt-1">
          {channels.map((ch) => (
            <span
              key={ch.id}
              className="inline-flex items-center gap-1 rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
            >
              {ch.name}
              <button
                type="button"
                onClick={() =>
                  onUpdateSettings({
                    ...widget.settings,
                    channels: channels.filter((c) => c.id !== ch.id),
                  })
                }
                className="text-zinc-400 hover:text-red-500"
                title="Remove channel"
              >
                <Trash2 className="h-2.5 w-2.5" />
              </button>
            </span>
          ))}
        </div>
      )}

      {adding ? (
        <form onSubmit={handleAdd} className="space-y-1.5 rounded-lg border border-zinc-200 p-2 dark:border-zinc-800">
          <input
            type="text"
            placeholder="Channel name (e.g. Marques Brownlee)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded border border-zinc-200 bg-white px-2 py-1 text-xs outline-none dark:border-zinc-700 dark:bg-zinc-950"
          />
          <input
            type="text"
            placeholder="Channel ID (starts with UC...)"
            value={channelId}
            onChange={(e) => setChannelId(e.target.value)}
            className="w-full rounded border border-zinc-200 bg-white px-2 py-1 text-xs outline-none dark:border-zinc-700 dark:bg-zinc-950"
          />
          <div className="flex justify-end gap-1.5">
            <button
              type="button"
              onClick={() => setAdding(false)}
              className="rounded px-2 py-1 text-xs text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded bg-zinc-900 px-2.5 py-1 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
            >
              Add
            </button>
          </div>
        </form>
      ) : (
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
        >
          <Plus className="h-3.5 w-3.5" />
          Add channel
        </button>
      )}
    </div>
  );
}
