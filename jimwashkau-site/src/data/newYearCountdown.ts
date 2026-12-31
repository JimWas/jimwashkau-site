import { newYearCities, type NewYearCity } from './newYearCities';

export const CELEBRATION_HOLD_MS = 60_000;
export const FIRST_COUNTDOWN_YEAR = 2027;

export type ClockSource = 'server' | 'device';

export type NewYearWave = {
  midnightUtc: number;
  offsetLabel: string;
  lead: NewYearCity;
  cities: NewYearCity[];
};

export type FeaturedState = {
  year: number;
  waves: NewYearWave[];
  wave: NewYearWave;
  waveIndex: number;
  celebrating: boolean;
  remainingMs: number;
};

type ZonedParts = {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
};

function zonedParts(ms: number, timeZone: string): ZonedParts {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date(ms));
  const read = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value);
  return {
    year: read('year'),
    month: read('month'),
    day: read('day'),
    hour: read('hour'),
    minute: read('minute'),
    second: read('second'),
  };
}

function offsetMs(ms: number, timeZone: string) {
  const parts = zonedParts(ms, timeZone);
  const asUtc = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
  return asUtc - ms;
}

export function localNewYearUtc(timeZone: string, year: number) {
  const utcGuess = Date.UTC(year, 0, 1, 0, 0, 0);
  let instant = utcGuess - offsetMs(utcGuess, timeZone);
  instant = utcGuess - offsetMs(instant, timeZone);
  instant = utcGuess - offsetMs(instant, timeZone);
  return instant;
}

export function cityMidnightUtc(city: NewYearCity, year: number) {
  if (year === FIRST_COUNTDOWN_YEAR) return Date.parse(city.midnightUtc);
  return localNewYearUtc(city.timeZone, year);
}

export function formatUtcOffset(ms: number, timeZone: string) {
  const minutes = Math.round(offsetMs(ms, timeZone) / 60_000);
  const sign = minutes >= 0 ? '+' : '−';
  const abs = Math.abs(minutes);
  const hours = String(Math.floor(abs / 60)).padStart(2, '0');
  const mins = String(abs % 60).padStart(2, '0');
  return `UTC${sign}${hours}:${mins}`;
}

export function formatLocalTime(ms: number, timeZone?: string) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
  }).format(new Date(ms));
}

export function formatCountdown(remainingMs: number) {
  const totalSeconds = Math.max(0, Math.ceil(remainingMs / 1000));
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutes = Math.floor((totalSeconds % 3_600) / 60);
  const seconds = totalSeconds % 60;
  const clock = [hours, minutes, seconds].map((value) => String(value).padStart(2, '0')).join(':');
  return days > 0 ? `${days}d ${clock}` : clock;
}

function sortCities(cities: NewYearCity[]) {
  return [...cities].sort((left, right) => left.city.localeCompare(right.city) || left.place.localeCompare(right.place));
}

function pickLead(cities: NewYearCity[]) {
  return cities.find((city) => city.lead) ?? sortCities(cities)[0];
}

export function buildWaves(year: number): NewYearWave[] {
  const groups = new Map<number, NewYearCity[]>();
  for (const city of newYearCities) {
    const midnightUtc = cityMidnightUtc(city, year);
    const group = groups.get(midnightUtc);
    if (group) group.push(city);
    else groups.set(midnightUtc, [city]);
  }
  return [...groups.entries()]
    .sort(([left], [right]) => left - right)
    .map(([midnightUtc, cities]) => {
      const lead = pickLead(cities);
      return {
        midnightUtc,
        offsetLabel: formatUtcOffset(midnightUtc, lead.timeZone),
        lead,
        cities: sortCities(cities),
      };
    });
}

function lastMidnight(waves: NewYearWave[]) {
  return waves[waves.length - 1]?.midnightUtc ?? 0;
}

export function countdownYear(now: number) {
  let year = FIRST_COUNTDOWN_YEAR;
  while (now >= lastMidnight(buildWaves(year)) + CELEBRATION_HOLD_MS) {
    year += 1;
    if (year > FIRST_COUNTDOWN_YEAR + 20) break;
  }
  return year;
}

export function featuredState(now: number): FeaturedState {
  const year = countdownYear(now);
  const waves = buildWaves(year);
  const celebratingIndex = waves.findIndex(
    (wave) => now >= wave.midnightUtc && now < wave.midnightUtc + CELEBRATION_HOLD_MS,
  );
  if (celebratingIndex >= 0) {
    const wave = waves[celebratingIndex];
    return {
      year,
      waves,
      wave,
      waveIndex: celebratingIndex,
      celebrating: true,
      remainingMs: 0,
    };
  }
  const nextIndex = waves.findIndex((wave) => wave.midnightUtc > now);
  const waveIndex = nextIndex >= 0 ? nextIndex : waves.length - 1;
  const wave = waves[waveIndex];
  return {
    year,
    waves,
    wave,
    waveIndex,
    celebrating: false,
    remainingMs: Math.max(0, wave.midnightUtc - now),
  };
}

export function cityMatches(city: NewYearCity, query: string) {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return [city.city, city.place, city.timeZone].some((value) => value.toLowerCase().includes(needle));
}
