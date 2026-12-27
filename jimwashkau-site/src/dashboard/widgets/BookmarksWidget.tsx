import { useState } from 'react';
import { ExternalLink, Plus, Trash2 } from 'lucide-react';
import type { BookmarkItem, WidgetInstance } from '../types';

export default function BookmarksWidget({
  widget,
  onUpdateSettings,
}: {
  widget: WidgetInstance;
  onUpdateSettings: (settings: Record<string, unknown>) => void;
}) {
  const links = (widget.settings.links as BookmarkItem[]) || [];
  const [adding, setAdding] = useState(false);
  const [label, setLabel] = useState('');
  const [url, setUrl] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanLabel = label.trim();
    const cleanUrl = url.trim();
    if (!cleanLabel || !cleanUrl) return;
    const normalizedUrl = /^https?:\/\//i.test(cleanUrl) ? cleanUrl : `https://${cleanUrl}`;
    const next: BookmarkItem[] = [
      ...links,
      { id: `b-${Date.now().toString(36)}`, label: cleanLabel, url: normalizedUrl },
    ];
    onUpdateSettings({ ...widget.settings, links: next });
    setLabel('');
    setUrl('');
    setAdding(false);
  };

  const handleRemove = (id: string) => {
    onUpdateSettings({
      ...widget.settings,
      links: links.filter((item) => item.id !== id),
    });
  };

  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-2 gap-1.5">
        {links.map((item) => {
          let domain = '';
          try {
            domain = new URL(item.url).hostname;
          } catch {
            domain = '';
          }
          return (
            <div
              key={item.id}
              className="group flex items-center justify-between rounded-lg border border-zinc-100 bg-zinc-50/70 px-2.5 py-1.5 text-xs transition-colors hover:border-zinc-300 hover:bg-white dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
            >
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-w-0 flex-1 items-center gap-2 text-zinc-700 dark:text-zinc-200"
              >
                {domain ? (
                  <img
                    src={`https://www.google.com/s2/favicons?domain=${domain}&sz=32`}
                    alt=""
                    className="h-3.5 w-3.5 shrink-0 rounded-xs"
                  />
                ) : (
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                )}
                <span className="truncate font-medium">{item.label}</span>
              </a>
              <button
                type="button"
                onClick={() => handleRemove(item.id)}
                className="ml-1 hidden shrink-0 text-zinc-400 hover:text-red-500 group-hover:inline-flex"
                title="Remove link"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          );
        })}
      </div>

      {adding ? (
        <form onSubmit={handleAdd} className="space-y-1.5 rounded-lg border border-zinc-200 p-2 dark:border-zinc-800">
          <input
            type="text"
            placeholder="Label (e.g. GitHub)"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className="w-full rounded border border-zinc-200 bg-white px-2 py-1 text-xs outline-none focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-950"
          />
          <input
            type="text"
            placeholder="URL (e.g. github.com)"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full rounded border border-zinc-200 bg-white px-2 py-1 text-xs outline-none focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-950"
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
              className="rounded bg-zinc-900 px-2.5 py-1 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900"
            >
              Save
            </button>
          </div>
        </form>
      ) : (
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="inline-flex items-center gap-1 text-xs text-zinc-500 transition-colors hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
        >
          <Plus className="h-3.5 w-3.5" />
          Add link
        </button>
      )}
    </div>
  );
}
