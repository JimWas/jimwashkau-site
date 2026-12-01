// Hands-off idle moments for the nursery. They share the pastime pipeline
// (status, log, props) but keep their own clock so ordinary play stays in charge.
//
// Timing knobs live in `idleTiming`. The birthday placeholder is `OWNER_BIRTHDAY`.
// Weather uses Open-Meteo plus an IP lookup, and falls back to Chicago without
// ever calling the browser geolocation prompt.

/**
 * Owner's birthday for the party-hat idle behavior.
 * Placeholder — set `month` (1–12) and `day` to the real birthday.
 */
export const OWNER_BIRTHDAY = { month: 3, day: 14 } as const;

export const idleActivityEntries = [
  { id: 'idle-sleepy', label: 'Sleepy cycle', title: 'Just resting his lens…', detail: 'He gets drowsy, yawns, dozes off with tiny z beeps, then wakes and stretches. A little nap, not a full recharge.' },
  { id: 'idle-weather', label: 'Weather mood', title: 'Dressed for the sky outside', detail: 'He notices the real weather and dresses for it: an umbrella, sunglasses, or a little scarf.' },
  { id: 'idle-dance', label: 'Dance break', title: 'A song bubbled up', detail: 'Every so often his circuits find a tune. A little bop, a little spin, then back to the day.' },
  { id: 'idle-sneeze', label: 'A mighty sneeze', title: 'Achoo, little droid!', detail: 'A dust bunny drifted by. One enormous sneeze, his head popped up, and then everything settled back.' },
  { id: 'idle-chase', label: 'Chasing a little visitor', title: 'Wait for me, tiny friend', detail: 'A butterfly or a bouncing ball wanders through. He wobbles after it, and sometimes trips on his own enthusiasm.' },
  { id: 'idle-holiday', label: 'Holiday outfit', title: 'Dressed for a special day', detail: 'A Santa hat in December, a jack-o’-lantern glow in October, and a party hat on a very special birthday.' },
  { id: 'idle-daydream', label: 'Daydreaming', title: 'A little thought wandered by', detail: 'A thought bubble pops up: stars, a friend named Rey, a shiny oil can, or a little heart.' },
  { id: 'idle-self-care', label: 'Self-care shine', title: 'Polished and proud', detail: 'He polishes his panels, then admires the result in a little puddle. Looking good, little droid.' },
  { id: 'idle-season', label: 'Season at the window', title: 'The year goes by outside', detail: 'Leaves, snow, fireflies, or spring blossoms drift across the porthole, matching the real date.' },
  { id: 'idle-nightglow', label: 'Night-light glow', title: 'A soft light for the stars', detail: 'After dark his eye dims to a gentle glow. He watches the stars, and sometimes one falls.' },
  { id: 'idle-hiccups', label: 'Little hiccups', title: 'Hic! …hic! …there.', detail: 'A few tiny hiccups bounce him. He gives a small shake, and they wander off.' },
  { id: 'idle-broom', label: 'Spring cleaning', title: 'A very small sweeping mission', detail: 'He nudges a tiny broom around his spot, tidying dust that only he can see.' },
  { id: 'idle-bubbles', label: 'Soap bubbles', title: 'One more bubble, please', detail: 'Bubbles float up. He tries to catch one on his antenna. Pop!' },
  { id: 'idle-plant', label: 'Plant buddy', title: 'A sip for a small friend', detail: 'His potted plant is growing on real days. Sometimes he gives it a careful little watering.' },
  { id: 'idle-doodle', label: 'Doodling', title: 'A wobbly masterpiece', detail: 'He draws a wobbly picture, studies it, then holds it up like it belongs in a gallery.' },
  { id: 'idle-echo', label: 'Echo game', title: 'Who beeped that?', detail: 'He beeps, hears his own echo, looks confused, and beeps a little louder to be sure.' },
  { id: 'idle-morning', label: 'Morning routine', title: 'Good morning, little droid', detail: 'Around sunrise he wakes, stretches, and takes a sip from a tiny cup of oil.' },
  { id: 'idle-bored', label: 'Bored spin', title: 'A slow twirl, just because', detail: 'Nothing much has happened. He twirls, slowly, until a new idea rolls in.' },
] as const;

export type IdleId = typeof idleActivityEntries[number]['id'];
export type WeatherMood = 'rain' | 'sun' | 'cold';
export type HolidayKind = 'santa' | 'pumpkin' | 'party';
export type ChaseKind = 'butterfly' | 'ball';
export type DreamKind = 'stars' | 'rey' | 'oil' | 'heart';
export type SeasonView = 'blossoms' | 'fireflies' | 'leaves' | 'snow';

export type IdlePerformance = {
  id: string;
  weather: WeatherMood | null;
  holiday: HolidayKind | null;
  chase: ChaseKind;
  trip: boolean;
  dream: DreamKind;
  season: SeasonView | null;
  plantStage: number;
  place?: string;
};

export type IdleRollHints = {
  weather?: WeatherMood | null;
  holiday?: HolidayKind | null;
  place?: string;
  chase?: ChaseKind;
  trip?: boolean;
  dream?: DreamKind;
  season?: SeasonView | null;
  plantStage?: number;
};

export type WeatherSnapshot = {
  mood: WeatherMood | null;
  temperature: number;
  code: number;
  label: string;
  fetchedAt: number;
};

export type IdleContext = {
  now: number;
  nextIdleAt: number;
  hour: number;
  month: number;
  day: number;
  weather: WeatherMood | null;
  sleeping: boolean;
  playdate: boolean;
  danceMode: boolean;
  lastIdleId: string | null;
  lastPastimeId: string | null;
  /** Milliseconds since the last idle behavior, or since the page opened. */
  msSinceIdle?: number;
};

export type IdleNote = {
  frequency: number;
  delay: number;
  duration: number;
  bend?: number;
  level?: number;
  waveform?: 'sine' | 'triangle';
};

type IdleFetch = (input: string, init?: RequestInit) => Promise<{ ok: boolean; json: () => Promise<unknown> }>;
type Birthday = { month: number; day: number };

/** Used only when the IP lookup cannot run. No browser location prompt. */
export const IDLE_WEATHER_FALLBACK = { latitude: 41.8781, longitude: -87.6298, label: 'Chicago, IL' };
export const IDLE_LOCATION_URL = 'https://get.geojs.io/v1/ip/geo.json';
export const IDLE_FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

export const idleTiming = {
  /** Quiet time after the page opens before the first idle behavior may start. */
  initialDelayMs: 45_000,
  initialJitterMs: 40_000,
  /** Minimum pause after one idle behavior ends before another may start. */
  minGapMs: 5 * 60_000,
  /** Random extra pause, from 0 up to this many milliseconds, added to minGapMs. */
  gapJitterMs: 3 * 60_000,
  /**
   * Once the gap has elapsed, the chance the next ordinary moment
   * is handed to an idle behavior. Lower it to make them rarer.
   * With eighteen behaviors this stays at half so ordinary play leads.
   */
  startChance: 0.5,
  /** How often the real-weather lookup refreshes. */
  weatherRefreshMs: 30 * 60_000,
  /** Local hour when the nighttime sleepy bias begins (inclusive). */
  nightStartHour: 21,
  /** Local hour when the nighttime sleepy bias ends (exclusive). */
  dayStartHour: 7,
  nightSleepyWeight: 6,
  daySleepyWeight: 1,
  defaultWeight: 2,
  weatherWeight: 3,
  holidayWeight: 4,
  seasonWeight: 4,
  nightGlowWeight: 4,
  morningWeight: 5,
  boredWeight: 6,
  /** Local hour when the night-light may come on (inclusive). */
  nightGlowStartHour: 19,
  /** Local hour when the night-light gives way to morning (exclusive). */
  nightGlowEndHour: 6,
  /** Morning routine window, inclusive start and exclusive end. */
  morningStartHour: 6,
  morningEndHour: 10,
  /** Summer fireflies begin at this hour (inclusive) and end at fireflyEndHour. */
  fireflyStartHour: 20,
  fireflyEndHour: 5,
  /** How long the nursery can go without an idle moment before a bored spin is allowed. */
  boredAfterMs: 12 * 60_000,
  /** Real days between plant stages. The pot remembers its start in localStorage. */
  plantDaysPerStage: 2,
  /** Chance a chase includes a little trip. */
  tripChance: 0.45,
  durations: {
    'idle-sleepy': 24_000,
    'idle-weather': 18_000,
    'idle-dance': 14_000,
    'idle-sneeze': 8_000,
    'idle-chase': 16_000,
    'idle-holiday': 16_000,
    'idle-daydream': 14_000,
    'idle-self-care': 18_000,
    'idle-season': 16_000,
    'idle-nightglow': 18_000,
    'idle-hiccups': 9_000,
    'idle-broom': 14_000,
    'idle-bubbles': 12_000,
    'idle-plant': 14_000,
    'idle-doodle': 16_000,
    'idle-echo': 10_000,
    'idle-morning': 16_000,
    'idle-bored': 16_000,
  },
} as const;

export const PLANT_STORAGE_KEY = 'bb8-idle-plant-v1';

const conflicts: Record<IdleId, readonly string[]> = {
  'idle-sleepy': ['dozing', 'waking', 'dream-projecting', 'tiny-dreams', 'ambient-cozy', 'negotiating', 'surprise-sleepy-thanks', 'bedtime-ritual', 'playdate-nap'],
  'idle-dance': ['dancing', 'singing', 'violin', 'rainbow-xylophone', 'music-lesson', 'with-you-tune', 'surprise-duet', 'surprise-backwards-concert', 'conducting', 'playdate-talent'],
  'idle-sneeze': ['hiccups'],
  'idle-chase': ['shadow', 'bubbles', 'ambient-balloon', 'fireflies', 'rolling'],
  'idle-weather': ['rain', 'ambient-cozy', 'with-you-rain', 'playdate-quiet', 'costume'],
  'idle-holiday': ['costume', 'cowboy-dressup', 'cowboy-quickdraw', 'cowboy-trail', 'playdate-cowboy-duel', 'playdate-cowboy-trail'],
  'idle-daydream': ['stars', 'ambient-observatory', 'dream-projecting'],
  'idle-self-care': ['repairs', 'checkup'],
  'idle-season': ['rain', 'fireflies', 'stars', 'ambient-cozy', 'with-you-rain'],
  'idle-nightglow': ['stars', 'fireflies', 'dream-projecting', 'idle-sleepy'],
  'idle-hiccups': ['hiccups'],
  'idle-broom': ['rolling', 'repairs'],
  'idle-bubbles': ['bubbles', 'shadow', 'ambient-balloon'],
  'idle-plant': ['gardening', 'moon-garden'],
  'idle-doodle': ['painting', 'crayons', 'gift-drawing'],
  'idle-echo': ['singing', 'words', 'violin', 'music-lesson', 'with-you-tune'],
  'idle-morning': ['waking', 'dozing', 'sippy', 'negotiating', 'idle-sleepy'],
  'idle-bored': ['dancing', 'rolling'],
};

const dreams: readonly DreamKind[] = ['stars', 'rey', 'oil', 'heart'];

let performance: IdlePerformance = {
  id: '',
  weather: null,
  holiday: null,
  chase: 'butterfly',
  trip: false,
  dream: 'stars',
  season: null,
  plantStage: 0,
};

export function isIdleBehavior(id?: string | null): id is IdleId {
  return Boolean(id && idleActivityEntries.some(entry => entry.id === id));
}

export function idleDuration(id: string): number | null {
  return isIdleBehavior(id) ? idleTiming.durations[id] : null;
}

export function idleInitialDelay(random = Math.random) {
  return idleTiming.initialDelayMs + Math.floor(random() * idleTiming.initialJitterMs);
}

export function nextIdleGap(random = Math.random) {
  return idleTiming.minGapMs + Math.floor(random() * idleTiming.gapJitterMs);
}

export function isNightHour(hour: number) {
  return hour >= idleTiming.nightStartHour || hour < idleTiming.dayStartHour;
}

export function isAfterDark(hour: number) {
  return hour >= idleTiming.nightGlowStartHour || hour < idleTiming.nightGlowEndHour;
}

export function isMorningHour(hour: number) {
  return hour >= idleTiming.morningStartHour && hour < idleTiming.morningEndHour;
}

export function seasonForMonth(month: number): 'spring' | 'summer' | 'autumn' | 'winter' {
  if (month >= 3 && month <= 5) return 'spring';
  if (month >= 6 && month <= 8) return 'summer';
  if (month >= 9 && month <= 11) return 'autumn';
  return 'winter';
}

/** What the porthole shows for this calendar month and local hour. Summer days stay quiet. */
export function seasonScene(month: number, hour: number): SeasonView | null {
  const season = seasonForMonth(month);
  if (season === 'spring') return 'blossoms';
  if (season === 'autumn') return 'leaves';
  if (season === 'winter') return 'snow';
  const nightLights = hour >= idleTiming.fireflyStartHour || hour < idleTiming.fireflyEndHour;
  return nightLights ? 'fireflies' : null;
}

export function plantProgress(now: number, startedAt: number | null, daysPerStage = idleTiming.plantDaysPerStage) {
  const start = startedAt ?? now;
  const days = Math.max(0, (now - start) / 86_400_000);
  return { startedAt: start, stage: Math.min(4, Math.floor(days / Math.max(1, daysPerStage))) };
}

type PlantStore = { getItem(key: string): string | null; setItem(key: string, value: string): void };

function browserStorage(): PlantStore | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    return localStorage;
  } catch {
    return null;
  }
}

export function rememberPlant(now: number, storage: PlantStore | null = browserStorage()) {
  let startedAt: number | null = null;
  try {
    const saved = storage?.getItem(PLANT_STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) as { startedAt?: unknown } : null;
    startedAt = finiteNumber(parsed?.startedAt);
  } catch { startedAt = null; }
  const progress = plantProgress(now, startedAt);
  try { storage?.setItem(PLANT_STORAGE_KEY, JSON.stringify({ startedAt: progress.startedAt })); } catch { /* The sprout still shows this visit. */ }
  return progress.stage;
}

export function holidayForDate(month: number, day: number, birthday: Birthday = OWNER_BIRTHDAY): HolidayKind | null {
  if (month === birthday.month && day === birthday.day) return 'party';
  if (month === 12) return 'santa';
  if (month === 10) return 'pumpkin';
  return null;
}

export function currentIdlePerformance() {
  return performance;
}

export function rollIdlePerformance(id: string, random = Math.random, hints: IdleRollHints = {}): IdlePerformance {
  const now = new Date();
  const holidayToday = holidayForDate(now.getMonth() + 1, now.getDate());
  performance = {
    id,
    weather: 'weather' in hints ? hints.weather ?? null : (id === 'idle-weather' ? 'rain' : null),
    holiday: 'holiday' in hints ? hints.holiday ?? null : (id === 'idle-holiday' ? holidayToday ?? 'santa' : null),
    chase: hints.chase ?? (random() < 0.5 ? 'butterfly' : 'ball'),
    trip: hints.trip ?? random() < idleTiming.tripChance,
    dream: hints.dream ?? dreams[Math.min(dreams.length - 1, Math.floor(random() * dreams.length))],
    season: 'season' in hints ? hints.season ?? null : seasonScene(now.getMonth() + 1, now.getHours()),
    plantStage: hints.plantStage ?? (id === 'idle-plant' ? rememberPlant(now.getTime()) : 0),
    place: hints.place,
  };
  return performance;
}

export function idleSceneClass(id?: string | null) {
  if (!id || performance.id !== id || !isIdleBehavior(id)) return '';
  const classes = ['bb8-idle-on'];
  if (id === 'idle-chase') classes.push(performance.trip ? 'is-idle-trip' : 'is-idle-steady', `is-chase-${performance.chase}`);
  if (id === 'idle-weather' && performance.weather) classes.push(`is-weather-${performance.weather}`);
  if (id === 'idle-holiday' && performance.holiday) classes.push(`is-holiday-${performance.holiday}`);
  if (id === 'idle-daydream') classes.push(`is-dream-${performance.dream}`);
  if (id === 'idle-season' && performance.season) classes.push(`is-season-${performance.season}`);
  return classes.join(' ');
}

function weightFor(id: IdleId, ctx: IdleContext, holiday: HolidayKind | null) {
  if (id === 'idle-sleepy') return isNightHour(ctx.hour) ? idleTiming.nightSleepyWeight : idleTiming.daySleepyWeight;
  if (id === 'idle-weather') return ctx.weather ? idleTiming.weatherWeight : 0;
  if (id === 'idle-holiday') return holiday ? idleTiming.holidayWeight : 0;
  if (id === 'idle-season') return seasonScene(ctx.month, ctx.hour) ? idleTiming.seasonWeight : 0;
  if (id === 'idle-nightglow') return isAfterDark(ctx.hour) ? idleTiming.nightGlowWeight : 0;
  if (id === 'idle-morning') return isMorningHour(ctx.hour) ? idleTiming.morningWeight : 0;
  if (id === 'idle-bored') return (ctx.msSinceIdle ?? 0) >= idleTiming.boredAfterMs ? idleTiming.boredWeight : 0;
  return idleTiming.defaultWeight;
}

export function pickIdleBehavior(ctx: IdleContext, random = Math.random): IdleId | null {
  if (ctx.sleeping || ctx.playdate || ctx.danceMode || ctx.now < ctx.nextIdleAt) return null;
  const holiday = holidayForDate(ctx.month, ctx.day);
  const weighted = idleActivityEntries.flatMap(entry => {
    const id = entry.id;
    if (ctx.lastPastimeId && conflicts[id].includes(ctx.lastPastimeId)) return [];
    const weight = weightFor(id, ctx, holiday);
    return weight > 0 ? Array.from({ length: weight }, () => id) : [];
  });
  const fresh = weighted.filter(id => id !== ctx.lastIdleId);
  const pool = fresh.length ? fresh : weighted;
  if (!pool.length || random() > idleTiming.startChance) return null;
  return pool[Math.min(pool.length - 1, Math.floor(random() * pool.length))];
}

export function describeIdleMoment(id: string, show = currentIdlePerformance()): { title: string; detail: string } | null {
  const entry = idleActivityEntries.find(item => item.id === id);
  if (!entry) return null;
  const where = show.place ? ` near ${show.place}` : '';
  if (id === 'idle-weather' && show.weather === 'sun') return { title: 'Sunglasses weather', detail: `Bright skies${where}. He put on his tiny sunglasses and feels very cool about it.` };
  if (id === 'idle-weather' && show.weather === 'cold') return { title: 'A scarf for the chill', detail: `It is cold${where}. A little scarf, a tiny shiver, and a very cozy droid.` };
  if (id === 'idle-weather') return { title: 'Umbrella day', detail: `Rain${where || ' outside'}. He brought a little umbrella so his circuits stay dry.` };
  if (id === 'idle-holiday' && show.holiday === 'pumpkin') return { title: 'A little October glow', detail: 'A pumpkin cap and a friendly jack-o’-lantern. October looks good on a round droid.' };
  if (id === 'idle-holiday' && show.holiday === 'party') return { title: 'A party hat, just because', detail: 'It is somebody’s birthday. He put on a party hat and saved a happy wiggle for the day.' };
  if (id === 'idle-holiday') return { title: 'Santa hat season', detail: 'December called for a Santa hat. The antenna still peeks out, which he considers very festive.' };
  if (id === 'idle-chase' && show.chase === 'ball') return { title: show.trip ? 'The ball won that round' : 'After the bouncing ball', detail: show.trip ? 'A bouncing ball wandered in. He wobbled after it, then tripped into a very dignified little pause.' : 'A bouncing ball wandered in. He followed every bounce, then let it roll on without him.' };
  if (id === 'idle-chase') return { title: show.trip ? 'A butterfly, then a wobble' : 'Following a butterfly', detail: show.trip ? 'A butterfly drifted through. He chased it with all his heart, and one wheel got a little ahead of the others.' : 'A butterfly drifted through the nursery. He followed, very quietly, until it fluttered on.' };
  if (id === 'idle-daydream' && show.dream === 'rey') return { title: 'Thinking of Rey', detail: 'A thought bubble appeared: a little doodle of Rey. Some friends live in the favorite-person part of his circuits.' };
  if (id === 'idle-daydream' && show.dream === 'oil') return { title: 'Dreaming of an oil can', detail: 'A thought bubble appeared, and inside it a shiny oil can. Even a happy droid wonders about a little treat.' };
  if (id === 'idle-daydream' && show.dream === 'heart') return { title: 'A heart-shaped thought', detail: 'A thought bubble popped up with a little heart in it. He seems to be thinking of his favorite human.' };
  if (id === 'idle-daydream') return { title: 'Counting thoughts, not stars', detail: 'A thought bubble drifted up, full of stars. He is off on a very small voyage behind his lens.' };
  if (id === 'idle-season' && show.season === 'leaves') return { title: 'Autumn at the window', detail: 'Leaves drift past the porthole. He follows each one, as if it had a tiny mission.' };
  if (id === 'idle-season' && show.season === 'snow') return { title: 'Snow at the window', detail: 'Soft snow crosses the porthole. He watches it the way other people watch fireworks.' };
  if (id === 'idle-season' && show.season === 'fireflies') return { title: 'Summer lights', detail: 'Fireflies blink beyond the glass. A small galaxy, close enough to count.' };
  if (id === 'idle-season') return { title: 'Spring at the window', detail: 'Blossoms and a little rain. The porthole feels like a garden, at least to him.' };
  if (id === 'idle-plant') return { title: entry.title, detail: `${entry.detail} Today the sprout is on stage ${show.plantStage + 1} of 5.` };
  return { title: entry.title, detail: entry.detail };
}

export function idleSoundCues(id: string, show = currentIdlePerformance()): IdleNote[] {
  if (id === 'idle-dance') return [
    { frequency: 523, delay: 0.2, duration: 0.22, level: 0.018 },
    { frequency: 659, delay: 0.48, duration: 0.22, level: 0.018 },
    { frequency: 784, delay: 0.76, duration: 0.24, level: 0.018 },
    { frequency: 880, delay: 1.08, duration: 0.2, level: 0.016 },
    { frequency: 784, delay: 1.4, duration: 0.22, level: 0.016 },
    { frequency: 659, delay: 1.7, duration: 0.22, level: 0.016 },
    { frequency: 587, delay: 2.0, duration: 0.24, level: 0.015 },
    { frequency: 523, delay: 2.34, duration: 0.32, level: 0.016 },
    { frequency: 392, delay: 4.2, duration: 0.2, level: 0.015 },
    { frequency: 523, delay: 4.48, duration: 0.2, level: 0.016 },
    { frequency: 659, delay: 4.76, duration: 0.24, level: 0.016 },
    { frequency: 523, delay: 5.12, duration: 0.28, level: 0.015 },
  ];
  if (id === 'idle-sleepy') return [
    { frequency: 300, delay: 4.4, duration: 0.55, bend: 0.62, level: 0.012 },
    { frequency: 190, delay: 8.2, duration: 0.36, bend: 1.08, level: 0.01 },
    { frequency: 170, delay: 11.2, duration: 0.4, bend: 1.05, level: 0.009 },
    { frequency: 160, delay: 14.4, duration: 0.46, bend: 1.06, level: 0.009 },
    { frequency: 392, delay: 19.1, duration: 0.2, bend: 1.25, level: 0.015 },
    { frequency: 523, delay: 19.42, duration: 0.26, bend: 1.1, level: 0.014 },
  ];
  if (id === 'idle-sneeze') return [
    { frequency: 250, delay: 2.5, duration: 0.18, bend: 1.35, level: 0.013 },
    { frequency: 560, delay: 3.25, duration: 0.1, bend: 1.5, level: 0.02 },
    { frequency: 180, delay: 3.45, duration: 0.28, bend: 0.7, level: 0.015 },
  ];
  if (id === 'idle-chase') return [
    { frequency: 520, delay: 1.6, duration: 0.12, bend: 1.22, level: 0.014 },
    { frequency: 660, delay: 6.2, duration: 0.12, bend: 1.12, level: 0.013 },
    ...(show.trip ? [{ frequency: 300, delay: 10.3, duration: 0.18, bend: 0.62, level: 0.016 }] : []),
  ];
  if (id === 'idle-self-care') return [
    { frequency: 440, delay: 1.2, duration: 0.16, bend: 1.05, level: 0.012 },
    { frequency: 520, delay: 11.5, duration: 0.22, bend: 1.15, level: 0.013 },
  ];
  if (id === 'idle-hiccups') return [
    { frequency: 420, delay: 0.8, duration: 0.08, bend: 1.5, level: 0.016 },
    { frequency: 440, delay: 2.2, duration: 0.08, bend: 1.45, level: 0.016 },
    { frequency: 400, delay: 3.6, duration: 0.08, bend: 1.4, level: 0.015 },
    { frequency: 260, delay: 6.4, duration: 0.28, bend: 0.75, level: 0.012 },
  ];
  if (id === 'idle-echo') return [
    { frequency: 520, delay: 0.4, duration: 0.16, bend: 1.2, level: 0.016 },
    { frequency: 390, delay: 1.35, duration: 0.22, bend: 0.9, level: 0.008 },
    { frequency: 620, delay: 3.4, duration: 0.18, bend: 1.25, level: 0.02 },
    { frequency: 480, delay: 4.3, duration: 0.24, bend: 0.85, level: 0.01 },
  ];
  if (id === 'idle-bubbles') return [
    { frequency: 700, delay: 2.2, duration: 0.08, bend: 1.4, level: 0.01 },
    { frequency: 820, delay: 5.4, duration: 0.07, bend: 1.5, level: 0.012 },
    { frequency: 640, delay: 8.6, duration: 0.1, bend: 0.7, level: 0.014 },
  ];
  if (id === 'idle-morning') return [
    { frequency: 392, delay: 1.2, duration: 0.24, bend: 1.2, level: 0.014 },
    { frequency: 523, delay: 2.0, duration: 0.28, bend: 1.1, level: 0.014 },
    { frequency: 330, delay: 8.5, duration: 0.16, bend: 1.05, level: 0.01 },
  ];
  if (id === 'idle-nightglow') return [
    { frequency: 660, delay: 7.5, duration: 0.35, bend: 1.15, level: 0.01 },
  ];
  if (id === 'idle-doodle') return [
    { frequency: 494, delay: 11.5, duration: 0.2, bend: 1.2, level: 0.014 },
    { frequency: 659, delay: 11.9, duration: 0.26, bend: 1.05, level: 0.014 },
  ];
  if (id === 'idle-bored') return [
    { frequency: 220, delay: 1.5, duration: 0.4, bend: 1.02, level: 0.008 },
  ];
  return [];
}

export function classifyWeather(input: { temperature: number; code: number; precipitation?: number; snowfall?: number }): WeatherMood | null {
  const { temperature, code } = input;
  const precipitation = input.precipitation ?? 0;
  const snowfall = input.snowfall ?? 0;
  if (!Number.isFinite(temperature) || !Number.isFinite(code)) return null;
  const snow = snowfall > 0 || [71, 73, 75, 77, 85, 86].includes(code);
  const freezing = [56, 57, 66, 67].includes(code);
  if (snow || freezing || temperature <= 3) return 'cold';
  const rain = precipitation >= 0.2 || [51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99].includes(code);
  if (rain) return 'rain';
  if (temperature <= 5) return 'cold';
  // Clear and mainly clear skies are sunny even when the air is only mild.
  if ((code <= 1 && temperature > 5) || (temperature >= 27 && code <= 3)) return 'sun';
  return null;
}

function finiteNumber(value: unknown): number | null {
  if (typeof value !== 'number' && typeof value !== 'string') return null;
  if (typeof value === 'string' && value.trim() === '') return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

export async function lookupApproximateLocation(fetchImpl: IdleFetch = fetch) {
  try {
    const response = await fetchImpl(IDLE_LOCATION_URL, { signal: AbortSignal.timeout(6000) });
    if (!response.ok) return IDLE_WEATHER_FALLBACK;
    const data = await response.json() as { latitude?: unknown; longitude?: unknown; city?: unknown };
    const latitude = finiteNumber(data.latitude);
    const longitude = finiteNumber(data.longitude);
    if (latitude === null || longitude === null || Math.abs(latitude) > 90 || Math.abs(longitude) > 180) return IDLE_WEATHER_FALLBACK;
    const city = typeof data.city === 'string' ? data.city.trim() : '';
    return { latitude, longitude, label: city || 'nearby' };
  } catch {
    return IDLE_WEATHER_FALLBACK;
  }
}

export async function loadIdleWeather(fetchImpl: IdleFetch = fetch): Promise<WeatherSnapshot | null> {
  const place = await lookupApproximateLocation(fetchImpl);
  try {
    const url = `${IDLE_FORECAST_URL}?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,weather_code,precipitation,snowfall&timezone=auto`;
    const response = await fetchImpl(url, { signal: AbortSignal.timeout(6000) });
    if (!response.ok) return null;
    const data = await response.json() as { current?: { temperature_2m?: unknown; weather_code?: unknown; precipitation?: unknown; snowfall?: unknown } };
    const current = data.current;
    if (!current) return null;
    const temperature = finiteNumber(current.temperature_2m);
    const code = finiteNumber(current.weather_code);
    if (temperature === null || code === null) return null;
    const precipitation = finiteNumber(current.precipitation) ?? 0;
    const snowfall = finiteNumber(current.snowfall) ?? 0;
    return {
      mood: classifyWeather({ temperature, code, precipitation: Number.isFinite(precipitation) ? precipitation : 0, snowfall: Number.isFinite(snowfall) ? snowfall : 0 }),
      temperature,
      code,
      label: place.label,
      fetchedAt: Date.now(),
    };
  } catch {
    return null;
  }
}

export function previewIdleRequest(params: { get(name: string): string | null }) {
  const raw = params.get('idle');
  if (!raw) return null;
  const id = raw.startsWith('idle-') ? raw : `idle-${raw}`;
  return isIdleBehavior(id) ? id : null;
}

export function previewPerformanceOverrides(params: { get(name: string): string | null }): IdleRollHints {
  const weather = params.get('idleWeather');
  const holiday = params.get('idleHoliday');
  const chase = params.get('idleChase');
  const dream = params.get('idleDream');
  const trip = params.get('idleTrip');
  const hints: IdleRollHints = {};
  if (weather === 'rain' || weather === 'sun' || weather === 'cold') hints.weather = weather;
  if (holiday === 'santa' || holiday === 'pumpkin' || holiday === 'party') hints.holiday = holiday;
  if (chase === 'butterfly' || chase === 'ball') hints.chase = chase;
  if (dream === 'stars' || dream === 'rey' || dream === 'oil' || dream === 'heart') hints.dream = dream;
  if (trip === '1' || trip === '0') hints.trip = trip === '1';
  const season = params.get('idleSeason');
  if (season === 'blossoms' || season === 'fireflies' || season === 'leaves' || season === 'snow') hints.season = season;
  return hints;
}
