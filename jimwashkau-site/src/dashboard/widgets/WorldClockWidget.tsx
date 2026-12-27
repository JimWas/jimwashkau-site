import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { ClockCity, WidgetInstance } from '../types';

const PRESET_ZONES = [
  { label: 'Los Angeles', timeZone: 'America/Los_Angeles' },
  { label: 'Denver', timeZone: 'America/Denver' },
  { label: 'Chicago / Houston', timeZone: 'America/Chicago' },
  { label: 'New York', timeZone: 'America/New_York' },
  { label: 'London', timeZone: 'Europe/London' },
  { label: 'Paris / Berlin', timeZone: 'Europe/Paris' },
  { label: 'Tokyo', timeZone: 'Asia/Tokyo' },
  { label: 'Sydney', timeZone: 'Australia/Sydney' },
];

export default function WorldClockWidget({
  widget,
  onUpdateSettings,
}: {
  widget: WidgetInstance;
  onUpdateSettings: (settings: Record<string, unknown>) => void;
}) {
  const cities = (widget.settings.cities as ClockCity[]) || [];
  const [now, setNow] = useState(() => new Date());
  const [adding, setAdding] = useState(false);
  const [selectedTz, setSelectedTz] = useState(PRESET_ZONES[0].timeZone);
  const [customLabel, setCustomLabel] = useState('');

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(timer);
  }, []);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const preset = PRESET_ZONES.find((p) => p.timeZone === selectedTz);
    const label = customLabel.trim() || preset?.label || selectedTz;
    onUpdateSettings({
      ...widget.settings,
      cities: [...cities, { id: `c-${Date.now().toString(36)}`, label, timeZone: selectedTz }],
    });
    setCustomLabel('');
    setAdding(false);
  };

  return (
    <div className="space-y-2">
      <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
        {cities.map((city) => {
          let timeStr = '--:--';
          let zoneStr = '';
          try {
            timeStr = now.toLocaleTimeString('en-US', {
              timeZone: city.timeZone,
              hour: 'numeric',
              minute: '2-digit',
            });
            zoneStr =
              now
                .toLocaleTimeString('en-US', {
                  timeZone: city.timeZone,
                  timeZoneName: 'short',
                })
                .split(' ')
                .pop() || '';
          } catch {
            // Invalid timezone fallback
          }

          return (
            <div key={city.id} className="group flex items-center justify-between py-1.5 text-xs">
              <span className="font-medium text-zinc-700 dark:text-zinc-300">{city.label}</span>
              <div className="flex items-center gap-2">
                <span className="tabular-nums text-zinc-900 dark:text-zinc-100">
                  {timeStr}{' '}
                  <span className="ml-1 text-[10px] text-zinc-400 dark:text-zinc-500">{zoneStr}</span>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateSettings({
                      ...widget.settings,
                      cities: cities.filter((c) => c.id !== city.id),
                    })
                  }
                  className="hidden text-zinc-400 hover:text-red-500 group-hover:inline-flex"
                  title="Remove city"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {adding ? (
        <form onSubmit={handleAdd} className="space-y-1.5 rounded-lg border border-zinc-200 p-2 dark:border-zinc-800">
          <select
            value={selectedTz}
            onChange={(e) => setSelectedTz(e.target.value)}
            className="w-full rounded border border-zinc-200 bg-white px-2 py-1 text-xs dark:border-zinc-700 dark:bg-zinc-950"
          >
            {PRESET_ZONES.map((z) => (
              <option key={z.timeZone} value={z.timeZone}>
                {z.label} ({z.timeZone})
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Custom label (optional)"
            value={customLabel}
            onChange={(e) => setCustomLabel(e.target.value)}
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
          Add city
        </button>
      )}
    </div>
  );
}
