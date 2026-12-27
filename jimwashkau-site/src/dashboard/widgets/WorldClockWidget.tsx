import { useEffect, useState } from 'react';
import type { ClockCity, WidgetInstance } from '../types';

export default function WorldClockWidget({ widget }: { widget: WidgetInstance }) {
  const cities = (widget.settings.cities as ClockCity[]) || [];
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(timer);
  }, []);

  return (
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
          <div key={city.id} className="flex items-center justify-between py-1.5 text-xs">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">{city.label}</span>
            <span className="tabular-nums text-zinc-900 dark:text-zinc-100">
              {timeStr}{' '}
              <span className="ml-1 text-[10px] text-zinc-400 dark:text-zinc-500">{zoneStr}</span>
            </span>
          </div>
        );
      })}
    </div>
  );
}
