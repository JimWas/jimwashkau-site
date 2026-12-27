import { useEffect, useState, useCallback } from 'react';
import { Cloud, CloudRain, CloudSnow, Sun, CloudSun } from 'lucide-react';
import type { WidgetInstance } from '../types';

interface WeatherData {
  currentTemp: number;
  weatherCode: number;
  daily: {
    date: string;
    max: number;
    min: number;
    code: number;
  }[];
}

function weatherLabel(code: number): string {
  if (code === 0) return 'Clear';
  if (code <= 3) return 'Partly Cloudy';
  if (code <= 48) return 'Foggy';
  if (code <= 67) return 'Rain';
  if (code <= 77) return 'Snow';
  if (code <= 82) return 'Showers';
  return 'Storms';
}

function WeatherIcon({ code, className = 'h-4 w-4' }: { code: number; className?: string }) {
  if (code === 0) return <Sun className={`${className} text-amber-500`} />;
  if (code <= 3) return <CloudSun className={`${className} text-amber-400`} />;
  if (code <= 48) return <Cloud className={`${className} text-zinc-400`} />;
  if (code <= 67 || (code >= 80 && code <= 82)) return <CloudRain className={`${className} text-sky-500`} />;
  if (code <= 77) return <CloudSnow className={`${className} text-sky-300`} />;
  return <CloudRain className={`${className} text-indigo-500`} />;
}

export default function WeatherWidget({
  widget,
  refreshKey,
}: {
  widget: WidgetInstance;
  refreshKey: number;
}) {
  const city = (widget.settings.city as string) || 'Houston, TX';
  const lat = Number(widget.settings.latitude ?? 29.7604);
  const lon = Number(widget.settings.longitude ?? -95.3698);
  const unit = (widget.settings.unit as string) === 'celsius' ? 'celsius' : 'fahrenheit';
  const unitSymbol = unit === 'celsius' ? '°C' : '°F';

  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showRadar, setShowRadar] = useState(false);

  const fetchWeather = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&temperature_unit=${unit}&timezone=auto&forecast_days=4`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Weather unavailable');
      const json = await res.json();
      const daily = (json.daily?.time || []).slice(1, 4).map((date: string, i: number) => ({
        date,
        max: Math.round(json.daily.temperature_2m_max[i + 1]),
        min: Math.round(json.daily.temperature_2m_min[i + 1]),
        code: json.daily.weather_code[i + 1],
      }));
      setData({
        currentTemp: Math.round(json.current.temperature_2m),
        weatherCode: json.current.weather_code,
        daily,
      });
    } catch {
      setError('Could not load weather');
    } finally {
      setLoading(false);
    }
  }, [lat, lon, unit]);

  useEffect(() => {
    void fetchWeather();
  }, [fetchWeather, refreshKey]);

  if (loading && !data) {
    return <div className="text-xs text-zinc-400">Loading weather...</div>;
  }

  if (error || !data) {
    return <div className="text-xs text-red-500">{error || 'No data'}</div>;
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{city}</div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              {data.currentTemp}
              {unitSymbol}
            </span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              {weatherLabel(data.weatherCode)}
            </span>
          </div>
        </div>
        <WeatherIcon code={data.weatherCode} className="h-8 w-8" />
      </div>

      <div className="divide-y divide-zinc-100 border-t border-zinc-100 pt-2 dark:divide-zinc-800 dark:border-zinc-800">
        {data.daily.map((day) => {
          const dayName = new Date(`${day.date}T12:00:00`).toLocaleDateString('en-US', {
            weekday: 'short',
          });
          return (
            <div key={day.date} className="flex items-center justify-between py-1.5 text-xs">
              <span className="w-10 font-medium text-zinc-700 dark:text-zinc-300">{dayName}</span>
              <WeatherIcon code={day.code} className="h-3.5 w-3.5" />
              <span className="tabular-nums text-zinc-500 dark:text-zinc-400">
                <span className="font-medium text-zinc-800 dark:text-zinc-200">{day.max}°</span> /{' '}
                {day.min}°
              </span>
            </div>
          );
        })}
      </div>

      <div className="border-t border-zinc-100 pt-2 dark:border-zinc-800">
        <button
          type="button"
          onClick={() => setShowRadar((r) => !r)}
          className="text-[11px] font-medium text-sky-600 hover:underline dark:text-sky-400"
        >
          {showRadar ? 'Hide live radar' : 'Show live radar'}
        </button>
        {showRadar && (
          <div className="mt-2 overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
            <iframe
              title="Live Weather Radar"
              src={`https://embed.windy.com/embed2.html?lat=${lat}&lon=${lon}&detailLat=${lat}&detailLon=${lon}&width=400&height=220&zoom=7&level=surface&overlay=radar&product=radar&menu=&message=true&marker=&calendar=now&pressure=&type=map&location=coordinates&detail=&metricWind=mph&metricTemp=%C2%B0F&radarRange=-1`}
              className="h-48 w-full border-0"
              loading="lazy"
            />
          </div>
        )}
      </div>
    </div>
  );
}
