import { useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';
import type { WidgetInstance } from '../types';

interface TodoItem {
  id: string;
  text: string;
  done: boolean;
}

export default function TodoWidget({
  widget,
  onUpdateSettings,
}: {
  widget: WidgetInstance;
  onUpdateSettings: (settings: Record<string, unknown>) => void;
}) {
  const items = (widget.settings.items as TodoItem[]) || [];
  const [draft, setDraft] = useState('');

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    onUpdateSettings({
      ...widget.settings,
      items: [...items, { id: `t-${Date.now().toString(36)}`, text, done: false }],
    });
    setDraft('');
  };

  const toggleItem = (id: string) => {
    onUpdateSettings({
      ...widget.settings,
      items: items.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    });
  };

  const removeItem = (id: string) => {
    onUpdateSettings({
      ...widget.settings,
      items: items.filter((item) => item.id !== id),
    });
  };

  const clearCompleted = () => {
    onUpdateSettings({
      ...widget.settings,
      items: items.filter((item) => !item.done),
    });
  };

  const hasDone = items.some((i) => i.done);

  return (
    <div className="space-y-2.5">
      <form onSubmit={addItem} className="flex gap-1.5">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add a task..."
          className="flex-1 rounded-lg border border-zinc-200 bg-zinc-50/70 px-2.5 py-1 text-xs outline-none focus:border-zinc-400 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950/60 dark:focus:border-zinc-600"
        />
        <button
          type="submit"
          className="rounded-lg bg-zinc-900 px-2 py-1 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900"
          title="Add task"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </form>

      <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
        {items.map((item) => (
          <li key={item.id} className="group flex items-center justify-between gap-2 py-1.5 text-xs">
            <button
              type="button"
              onClick={() => toggleItem(item.id)}
              className="flex min-w-0 flex-1 items-center gap-2 text-left"
            >
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                  item.done
                    ? 'border-emerald-500 bg-emerald-500 text-white'
                    : 'border-zinc-300 dark:border-zinc-700'
                }`}
              >
                {item.done && <Check className="h-3 w-3" />}
              </span>
              <span
                className={`truncate ${
                  item.done
                    ? 'text-zinc-400 line-through dark:text-zinc-500'
                    : 'text-zinc-800 dark:text-zinc-200'
                }`}
              >
                {item.text}
              </span>
            </button>
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              className="hidden shrink-0 text-zinc-400 hover:text-red-500 group-hover:inline-flex"
              title="Delete task"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          </li>
        ))}
      </ul>

      {hasDone && (
        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={clearCompleted}
            className="text-[11px] text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
          >
            Clear completed
          </button>
        </div>
      )}
    </div>
  );
}
