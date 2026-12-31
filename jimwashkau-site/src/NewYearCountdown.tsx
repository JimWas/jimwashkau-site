import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import { newYearCities } from './data/newYearCities';
import {
  CELEBRATION_HOLD_MS,
  cityMatches,
  featuredState,
  formatCountdown,
  formatLocalTime,
  type ClockSource,
  type NewYearWave,
} from './data/newYearCountdown';

const LONG_GROUP_LIMIT = 8;

function visitorZone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone;
}

function otherCities(wave: NewYearWave) {
  return wave.cities.filter((city) => city.city !== wave.lead.city || city.place !== wave.lead.place);
}

export default function NewYearCountdown() {
  const [clockOffset, setClockOffset] = useState(0);
  const [clockSource, setClockSource] = useState<ClockSource>('device');
  const [now, setNow] = useState(() => Date.now());
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});
  const zone = visitorZone();

  useEffect(() => {
    let disposed = false;

    async function updateClock() {
      const started = Date.now();
      try {
        const response = await fetch('/api/radio-time', { cache: 'no-store' });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const result: { now: number } = await response.json();
        if (!Number.isFinite(result.now)) throw new Error('Invalid server time');
        if (disposed) return;
        setClockOffset(result.now - (started + Date.now()) / 2);
        setClockSource('server');
      } catch {
        if (disposed) return;
        setClockOffset(0);
        setClockSource('device');
      }
    }

    void updateClock();
    const tick = window.setInterval(() => setNow(Date.now()), 250);
    const clock = window.setInterval(() => void updateClock(), 60_000);
    const resume = () => {
      if (!document.hidden) {
        void updateClock();
        setNow(Date.now());
      }
    };
    document.addEventListener('visibilitychange', resume);
    return () => {
      disposed = true;
      window.clearInterval(tick);
      window.clearInterval(clock);
      document.removeEventListener('visibilitychange', resume);
    };
  }, []);

  const syncedNow = now + clockOffset;
  const featured = useMemo(() => featuredState(syncedNow), [syncedNow]);
  const searching = query.trim().length > 0;
  const others = otherCities(featured.wave);
  const passedCount = featured.waves.filter((wave) => syncedNow >= wave.midnightUtc).length;
  const pageTitle =
    featured.year === 2027 && syncedNow < featured.waves[featured.waves.length - 1].midnightUtc + CELEBRATION_HOLD_MS
      ? 'New Year 2027'
      : 'New Year countdown';

  useEffect(() => {
    const id = window.setTimeout(() => {
      document.title = `${pageTitle} | JimWashkau.com`;
    }, 0);
    return () => window.clearTimeout(id);
  }, [pageTitle]);

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-brand selection:text-white">
      <Analytics />
      <header className="border-b border-white/10 bg-black/80 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <a href="/" className="text-xl font-bold uppercase tracking-tighter">
            JimWashkau<span className="text-brand">.com</span>
          </a>
          <a
            href="/"
            className="inline-flex items-center gap-2 border border-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] transition-colors hover:border-brand hover:text-brand"
          >
            <ArrowLeft size={16} />
            Home
          </a>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(0,102,204,0.18),transparent_34%),radial-gradient(circle_at_82%_44%,rgba(255,92,0,0.12),transparent_30%)]" />
          <div className="relative z-10 mx-auto max-w-7xl px-6 py-12 md:py-16">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand">
              {featured.celebrating ? 'Happy New Year' : `Next midnight · ${featured.year}`}
            </p>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
              <div>
                <h1 className="text-5xl font-black uppercase leading-[0.92] md:text-7xl">{featured.wave.lead.city}</h1>
                <p className="mt-3 text-lg text-white/60">{featured.wave.lead.place}</p>
              </div>
              <p className="font-mono text-sm uppercase tracking-[0.18em] text-white/45">
                Wave {featured.waveIndex + 1} of {featured.waves.length}
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">Local time</p>
                <p className="mt-2 font-mono text-3xl tabular-nums md:text-4xl">
                  {formatLocalTime(syncedNow, featured.wave.lead.timeZone)}
                </p>
                <p className="mt-2 font-mono text-sm text-white/50">{featured.wave.offsetLabel}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">
                  {featured.celebrating ? 'Celebration' : `Countdown to ${featured.year}`}
                </p>
                <p className="mt-2 font-mono text-3xl tabular-nums text-brand md:text-4xl">
                  {featured.celebrating ? 'Happy New Year' : formatCountdown(featured.remainingMs)}
                </p>
                <p className="mt-2 text-sm text-white/50">
                  {featured.celebrating
                    ? `Holding this wave, then the next midnight.`
                    : `Until midnight in ${featured.wave.lead.city}`}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">Your time</p>
                <p className="mt-2 font-mono text-3xl tabular-nums md:text-4xl">{formatLocalTime(syncedNow)}</p>
                <p className="mt-2 font-mono text-sm text-white/50">{zone}</p>
              </div>
            </div>

            {others.length > 0 ? (
              <div className="mt-10">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">Also at midnight</p>
                <p className="mt-3 max-w-4xl text-sm leading-7 text-white/70">
                  {others.map((city) => `${city.city}, ${city.place}`).join(' · ')}
                </p>
              </div>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.16em] text-white/40">
              <span>
                {passedCount} of {featured.waves.length} waves already in {featured.year}
              </span>
              <span className="hidden h-3 w-px bg-white/15 sm:block" aria-hidden="true" />
              <span role="status">
                {clockSource === 'server'
                  ? 'Clock synced to the site time service'
                  : 'Using this device’s clock. Times may be off if the clock is wrong.'}
              </span>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-10 md:py-14">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-black uppercase md:text-4xl">World clock</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/55">
                {newYearCities.length} cities across {featured.waves.length} New Year midnights. Search by city, country, or
                time zone.
              </p>
            </div>
            <label className="relative block w-full md:max-w-sm">
              <span className="sr-only">Search cities</span>
              <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/35" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search city, country, or zone"
                className="w-full border border-white/15 bg-black py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-brand"
              />
            </label>
          </div>

          <div className="mt-10 space-y-8">
            {featured.waves.map((wave, index) => {
              const matches = wave.cities.filter((city) => cityMatches(city, query));
              if (matches.length === 0) return null;
              const isFeatured = wave.midnightUtc === featured.wave.midnightUtc;
              const passed = syncedNow >= wave.midnightUtc && !(featured.celebrating && isFeatured);
              const longGroup = wave.cities.length > LONG_GROUP_LIMIT;
              const open = searching || isFeatured || expanded[wave.midnightUtc] || !longGroup;
              const leadMatch = matches.find((city) => city.city === wave.lead.city && city.place === wave.lead.place);
              const visibleCities = open ? matches : leadMatch ? [leadMatch] : matches.slice(0, 1);
              const status = featured.celebrating && isFeatured
                ? `In ${featured.year}`
                : isFeatured
                  ? 'Next'
                  : passed
                    ? `Already in ${featured.year}`
                    : formatCountdown(wave.midnightUtc - syncedNow);

              return (
                <article
                  key={wave.midnightUtc}
                  className={`border ${isFeatured ? 'border-brand/70 bg-brand/5' : 'border-white/10'} px-4 py-5 sm:px-6`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                        Wave {index + 1} · {wave.offsetLabel}
                      </p>
                      <h3 className="mt-2 text-2xl font-black uppercase">
                        {wave.lead.city}
                        <span className="ml-3 text-base font-bold text-white/45">
                          {wave.cities.length} {wave.cities.length === 1 ? 'city' : 'cities'}
                        </span>
                      </h3>
                    </div>
                    <p className={`font-mono text-sm tabular-nums ${isFeatured ? 'text-brand' : 'text-white/55'}`}>{status}</p>
                  </div>

                  <ul className="mt-5 divide-y divide-white/10">
                    {visibleCities.map((city) => (
                      <li key={`${city.city}-${city.timeZone}`} className="grid gap-1 py-3 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto] sm:items-baseline sm:gap-4">
                        <div>
                          <p className="font-bold">
                            {city.city}
                            {city.lead ? <span className="ml-2 text-[10px] uppercase tracking-[0.16em] text-brand">Lead</span> : null}
                          </p>
                          <p className="text-sm text-white/45">{city.place}</p>
                        </div>
                        <p className="font-mono text-sm text-white/55">{city.timeZone}</p>
                        <p className="font-mono text-sm tabular-nums sm:text-right">{formatLocalTime(syncedNow, city.timeZone)}</p>
                      </li>
                    ))}
                  </ul>

                  {longGroup && !searching && !isFeatured ? (
                    <button
                      type="button"
                      onClick={() =>
                        setExpanded((current) => ({
                          ...current,
                          [wave.midnightUtc]: !open,
                        }))
                      }
                      className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-white/50 transition-colors hover:text-brand"
                    >
                      {open ? 'Show lead city only' : `Show all ${wave.cities.length} cities`}
                    </button>
                  ) : null}
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
