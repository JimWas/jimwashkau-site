import { useCallback, useEffect, useState } from 'react';
import { ExternalLink, Satellite } from 'lucide-react';

interface IssPosition {
  latitude: number;
  longitude: number;
  altitude: number;
  velocity: number;
  visibility: string;
}

export default function IssWidget({ refreshKey }: { refreshKey: number }) {
  const [pos, setPos] = useState<IssPosition | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchIss = useCallback(async () => {
    try {
      const res = await fetch('https://api.wheretheiss.at/v1/satellites/25544');
      if (!res.ok) throw new Error('ISS API unavailable');
      const data = await res.json();
      setPos({
        latitude: Number(data.latitude),
        longitude: Number(data.longitude),
        altitude: Number(data.altitude),
        velocity: Number(data.velocity),
        visibility: String(data.visibility || 'daylight'),
      });
      setError(null);
    } catch {
      setError('Could not load ISS position');
    }
  }, []);

  useEffect(() => {
    void fetchIss();
    const timer = setInterval(() => void fetchIss(), 10_000);
    return () => clearInterval(timer);
  }, [fetchIss, refreshKey]);

  if (error && !pos) {
    return <div className="text-xs text-red-500">{error}</div>;
  }

  if (!pos) {
    return <div className="text-xs text-zinc-400">Tracking ISS...</div>;
  }

  const mapUrl = `https://www.openstreetmap.org/?mlat=${pos.latitude.toFixed(2)}&mlon=${pos.longitude.toFixed(2)}#map=3/${pos.latitude.toFixed(2)}/${pos.longitude.toFixed(2)}`;

  return (
    <div className="space-y-2.5 text-xs">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Satellite className="h-4 w-4 text-sky-500" />
          <span className="font-semibold text-zinc-800 dark:text-zinc-200">
            {pos.latitude.toFixed(2)}°, {pos.longitude.toFixed(2)}°
          </span>
        </div>
        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-medium text-sky-600 hover:underline dark:text-sky-400"
        >
          Map <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      <div className="grid grid-cols-3 gap-2 rounded-lg border border-zinc-100 bg-zinc-50/70 p-2 text-center dark:border-zinc-800 dark:bg-zinc-950/60">
        <div>
          <div className="text-[10px] text-zinc-400">Altitude</div>
          <div className="font-medium tabular-nums">{Math.round(pos.altitude)} km</div>
        </div>
        <div>
          <div className="text-[10px] text-zinc-400">Speed</div>
          <div className="font-medium tabular-nums">{Math.round(pos.velocity).toLocaleString()} km/h</div>
        </div>
        <div>
          <div className="text-[10px] text-zinc-400">Light</div>
          <div className="font-medium capitalize">{pos.visibility}</div>
        </div>
      </div>
    </div>
  );
}
