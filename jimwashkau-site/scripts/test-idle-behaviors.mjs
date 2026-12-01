import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const asModule = source => `data:text/javascript;base64,${Buffer.from(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText).toString('base64')}`;
const idleSource = await readFile(new URL('../src/BB8IdleBehaviors.ts', import.meta.url), 'utf8');
const monitorSource = await readFile(new URL('../src/BB8Monitor.tsx', import.meta.url), 'utf8');
const {
  OWNER_BIRTHDAY, IDLE_WEATHER_FALLBACK, IDLE_LOCATION_URL, IDLE_FORECAST_URL, idleActivityEntries, idleTiming,
  classifyWeather, holidayForDate, idleDuration, isAfterDark, isIdleBehavior, isMorningHour, isNightHour, loadIdleWeather, lookupApproximateLocation, pickIdleBehavior, plantProgress, rememberPlant, seasonForMonth, seasonScene,
  previewIdleRequest, rollIdlePerformance, describeIdleMoment,
} = await import(asModule(idleSource));

const catalog = asModule(await readFile(new URL('../src/BB8BuddyCatalog.ts', import.meta.url), 'utf8'));
const rules = asModule((await readFile(new URL('../src/BB8PlaydateRules.ts', import.meta.url), 'utf8')).replace("'./BB8BuddyCatalog'", JSON.stringify(catalog)));
const activities = asModule((await readFile(new URL('../src/BB8LittleActivities.ts', import.meta.url), 'utf8')).replace("'./BB8PlaydateRules'", JSON.stringify(rules)).replace("'./BB8IdleBehaviors'", JSON.stringify(asModule(idleSource))));
const { littleActivities, pickLittleActivity } = await import(activities);

function random(seed = 99) { return () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 2 ** 32; }; }
const awake = { sleeping: false, fullyCharged: false, hasBuddies: false, hasDroidFriend: false, hasKeepsakes: false };

function context(overrides = {}) {
  return {
    now: 10_000,
    nextIdleAt: 0,
    hour: 15,
    month: 6,
    day: 2,
    weather: null,
    sleeping: false,
    playdate: false,
    danceMode: false,
    lastIdleId: null,
    lastPastimeId: null,
    ...overrides,
  };
}

test('eighteen idle behaviors stay out of the ordinary random pool', () => {
  assert.equal(idleActivityEntries.length, 18);
  assert.equal(new Set(idleActivityEntries.map(entry => entry.id)).size, 18);
  for (const entry of idleActivityEntries) {
    assert.equal(entry.id.startsWith('idle-'), true);
    assert.equal(isIdleBehavior(entry.id), true);
    assert.ok(idleDuration(entry.id) >= 8_000 && idleDuration(entry.id) <= 30_000);
    assert.ok(littleActivities.some(item => item.id === entry.id));
  }
  assert.equal(isIdleBehavior('dancing'), false);
  const rng = random();
  for (let i = 0; i < 3000; i++) assert.equal(pickLittleActivity(null, rng, awake).id.startsWith('idle-'), false);
});

test('idle behaviors stay spaced, paused, and hands-off', () => {
  assert.ok(idleTiming.minGapMs >= 5 * 60_000);
  assert.ok(idleTiming.initialDelayMs >= 30_000);
  assert.ok(idleTiming.startChance > 0 && idleTiming.startChance <= 0.5);
  const due = context();
  assert.equal(pickIdleBehavior(context({ now: 1_000, nextIdleAt: 5_000 }), () => 0), null);
  assert.equal(pickIdleBehavior(context({ sleeping: true }), () => 0), null);
  assert.equal(pickIdleBehavior(context({ playdate: true }), () => 0), null);
  assert.equal(pickIdleBehavior(context({ danceMode: true }), () => 0), null);
  assert.equal(pickIdleBehavior(due, () => 0.99), null);
  assert.ok(pickIdleBehavior(due, () => 0));
  const seen = new Set();
  let previous = null;
  const rng = random(7);
  for (let i = 0; i < 400; i++) {
    const next = pickIdleBehavior(context({ lastIdleId: previous }), rng);
    if (!next) continue;
    assert.notEqual(next, previous);
    seen.add(next);
    previous = next;
  }
  assert.ok(seen.size >= 4);
});

test('the sleepy cycle prefers nighttime but can still happen by day', () => {
  const rng = random(21);
  let night = 0;
  let day = 0;
  for (let i = 0; i < 6000; i++) {
    if (pickIdleBehavior(context({ hour: 23 }), rng) === 'idle-sleepy') night++;
    if (pickIdleBehavior(context({ hour: 12 }), rng) === 'idle-sleepy') day++;
  }
  assert.ok(day > 40, `daytime sleepy cycles: ${day}`);
  assert.ok(night > day * 2, `night ${night} vs day ${day}`);
  assert.equal(isNightHour(21), true);
  assert.equal(isNightHour(6), true);
  assert.equal(isNightHour(7), false);
  assert.equal(isNightHour(15), false);
});

test('weather, holidays, and nearby moments do not pile on', () => {
  const rng = random(4);
  let dry = 0;
  let wet = 0;
  for (let i = 0; i < 2500; i++) {
    if (pickIdleBehavior(context(), rng) === 'idle-weather') dry++;
    if (pickIdleBehavior(context({ weather: 'rain' }), rng) === 'idle-weather') wet++;
  }
  assert.equal(dry, 0);
  assert.ok(wet > 80, `rainy weather moods: ${wet}`);
  let blockedDance = 0;
  for (let i = 0; i < 1500; i++) if (pickIdleBehavior(context({ lastPastimeId: 'dancing' }), rng) === 'idle-dance') blockedDance++;
  assert.equal(blockedDance, 0);
  let june = 0;
  let december = 0;
  for (let i = 0; i < 2000; i++) {
    if (pickIdleBehavior(context({ month: 6, day: 2 }), rng) === 'idle-holiday') june++;
    if (pickIdleBehavior(context({ month: 12, day: 3 }), rng) === 'idle-holiday') december++;
  }
  assert.equal(june, 0);
  assert.ok(december > 80);
});

test('holiday outfits follow the calendar and the birthday placeholder wins the day', () => {
  assert.equal(holidayForDate(12, 25), 'santa');
  assert.equal(holidayForDate(10, 31), 'pumpkin');
  assert.equal(holidayForDate(11, 30), null);
  assert.equal(holidayForDate(OWNER_BIRTHDAY.month, OWNER_BIRTHDAY.day), 'party');
  assert.equal(holidayForDate(12, 14, { month: 12, day: 14 }), 'party');
  assert.equal(holidayForDate(12, 13, { month: 12, day: 14 }), 'santa');
  assert.ok(OWNER_BIRTHDAY.month >= 1 && OWNER_BIRTHDAY.month <= 12);
  assert.ok(OWNER_BIRTHDAY.day >= 1 && OWNER_BIRTHDAY.day <= 31);
  const santa = rollIdlePerformance('idle-holiday', () => 0, { holiday: 'santa' });
  assert.equal(describeIdleMoment('idle-holiday', santa).title, 'Santa hat season');
  const party = rollIdlePerformance('idle-holiday', () => 0, { holiday: 'party' });
  assert.match(describeIdleMoment('idle-holiday', party).detail, /birthday/i);
});

test('chase, daydream, and weather copy follow the rolled performance', () => {
  assert.equal(rollIdlePerformance('idle-chase', () => 0).trip, true);
  assert.equal(rollIdlePerformance('idle-chase', () => 0.999).trip, false);
  assert.equal(rollIdlePerformance('idle-chase', () => 0, { trip: false, chase: 'ball' }).chase, 'ball');
  const rain = rollIdlePerformance('idle-weather', () => 0, { weather: 'rain', place: 'Chicago, IL' });
  assert.match(describeIdleMoment('idle-weather', rain).detail, /umbrella/i);
  assert.match(describeIdleMoment('idle-weather', rain).detail, /Chicago/);
  const sun = rollIdlePerformance('idle-weather', () => 0, { weather: 'sun' });
  assert.match(describeIdleMoment('idle-weather', sun).detail, /sunglasses/i);
  const cold = rollIdlePerformance('idle-weather', () => 0, { weather: 'cold' });
  assert.match(describeIdleMoment('idle-weather', cold).detail, /scarf/i);
  const rey = rollIdlePerformance('idle-daydream', () => 0, { dream: 'rey' });
  assert.match(describeIdleMoment('idle-daydream', rey).detail, /Rey/);
});

test('real weather is classified without a geolocation prompt and fails soft', async () => {
  assert.equal(classifyWeather({ temperature: 22, code: 0 }), 'sun');
  assert.equal(classifyWeather({ temperature: 10, code: 0 }), 'sun');
  assert.equal(classifyWeather({ temperature: 12, code: 1 }), 'sun');
  assert.equal(classifyWeather({ temperature: 10, code: 2 }), null);
  assert.equal(classifyWeather({ temperature: 31, code: 2 }), 'sun');
  assert.equal(classifyWeather({ temperature: 14, code: 61, precipitation: 1.2 }), 'rain');
  assert.equal(classifyWeather({ temperature: 8, code: 51 }), 'rain');
  assert.equal(classifyWeather({ temperature: 1, code: 71, snowfall: 0.4 }), 'cold');
  assert.equal(classifyWeather({ temperature: -2, code: 3 }), 'cold');
  assert.equal(classifyWeather({ temperature: 4, code: 2 }), 'cold');
  assert.equal(classifyWeather({ temperature: 18, code: 3 }), null);
  assert.equal(classifyWeather({ temperature: Number.NaN, code: 0 }), null);
  assert.equal(/navigator\.geolocation|getCurrentPosition/.test(idleSource), false);
  assert.equal(/navigator\.geolocation|getCurrentPosition/.test(monitorSource), false);
  assert.equal(IDLE_WEATHER_FALLBACK.label, 'Chicago, IL');

  const offline = await loadIdleWeather(async () => { throw new Error('offline'); });
  assert.equal(offline, null);

  const calls = [];
  const weather = await loadIdleWeather(async url => {
    calls.push(String(url));
    if (String(url).includes('geojs')) throw new Error('no ip lookup');
    return { ok: true, json: async () => ({ current: { temperature_2m: 1.5, weather_code: 73, precipitation: 0, snowfall: 0.6 } }) };
  });
  assert.equal(weather.mood, 'cold');
  assert.equal(weather.label, 'Chicago, IL');
  assert.equal(calls[0], IDLE_LOCATION_URL);
  assert.match(calls[1], new RegExp(IDLE_FORECAST_URL.replace(/[.]/g, '\\.')));
  assert.match(calls[1], /latitude=41\.8781/);
  assert.match(calls[1], /longitude=-87\.6298/);

  const located = await loadIdleWeather(async url => {
    if (String(url).includes('geojs')) return { ok: true, json: async () => ({ latitude: '51.5', longitude: '-0.12', city: 'London' }) };
    return { ok: true, json: async () => ({ current: { temperature_2m: 24, weather_code: 0, precipitation: 0, snowfall: 0 } }) };
  });
  assert.equal(located.mood, 'sun');
  assert.equal(located.label, 'London');
  assert.equal(await loadIdleWeather(async () => ({ ok: false, json: async () => ({}) })), null);
  const nullPlace = await lookupApproximateLocation(async () => ({ ok: true, json: async () => ({ latitude: null, longitude: null, city: 'Nowhere' }) }));
  assert.equal(nullPlace.label, 'Chicago, IL');
  const nullForecast = await loadIdleWeather(async url => {
    if (String(url).includes('geojs')) return { ok: true, json: async () => ({ latitude: '41.88', longitude: '-87.63', city: 'Chicago' }) };
    return { ok: true, json: async () => ({ current: { temperature_2m: null, weather_code: null, precipitation: null, snowfall: null } }) };
  });
  assert.equal(nullForecast, null);
});

test('seasons, morning, night-light, and boredom follow the clock', () => {
  assert.equal(seasonForMonth(4), 'spring');
  assert.equal(seasonForMonth(7), 'summer');
  assert.equal(seasonForMonth(10), 'autumn');
  assert.equal(seasonForMonth(1), 'winter');
  assert.equal(seasonScene(4, 12), 'blossoms');
  assert.equal(seasonScene(10, 15), 'leaves');
  assert.equal(seasonScene(12, 15), 'snow');
  assert.equal(seasonScene(7, 12), null);
  assert.equal(seasonScene(7, 21), 'fireflies');
  assert.equal(isMorningHour(7), true);
  assert.equal(isMorningHour(12), false);
  assert.equal(isAfterDark(20), true);
  assert.equal(isAfterDark(12), false);
  const rng = random(3);
  let morning = 0;
  let noon = 0;
  let glow = 0;
  let dayGlow = 0;
  let bored = 0;
  let restless = 0;
  for (let i = 0; i < 2000; i++) {
    if (pickIdleBehavior(context({ hour: 8, month: 6, day: 2 }), rng) === 'idle-morning') morning++;
    if (pickIdleBehavior(context({ hour: 15, month: 6, day: 2 }), rng) === 'idle-morning') noon++;
    if (pickIdleBehavior(context({ hour: 21, month: 6, day: 2 }), rng) === 'idle-nightglow') glow++;
    if (pickIdleBehavior(context({ hour: 15, month: 6, day: 2 }), rng) === 'idle-nightglow') dayGlow++;
    if (pickIdleBehavior(context({ msSinceIdle: 60_000 }), rng) === 'idle-bored') restless++;
    if (pickIdleBehavior(context({ msSinceIdle: idleTiming.boredAfterMs }), rng) === 'idle-bored') bored++;
  }
  assert.ok(morning > 40, `morning routines: ${morning}`);
  assert.equal(noon, 0);
  assert.ok(glow > 40, `night glows: ${glow}`);
  assert.equal(dayGlow, 0);
  assert.equal(restless, 0);
  assert.ok(bored > 40, `bored spins: ${bored}`);
  assert.equal(plantProgress(1_000, 1_000).stage, 0);
  assert.equal(plantProgress(1_000 + 2 * 86_400_000, 1_000).stage, 1);
  assert.equal(plantProgress(1_000 + 20 * 86_400_000, 1_000).stage, 4);
  const memory = { value: null, getItem() { return this.value; }, setItem(_key, next) { this.value = next; } };
  assert.equal(rememberPlant(5_000, memory), 0);
  assert.equal(rememberPlant(5_000 + 4 * 86_400_000, memory), 2);
});

test('an optional preview query names a behavior without becoming required', () => {
  const params = new URLSearchParams('idle=sneeze&idleTrip=1&idleChase=ball&idleDream=oil&idleWeather=cold&idleHoliday=pumpkin');
  assert.equal(previewIdleRequest(params), 'idle-sneeze');
  assert.equal(previewIdleRequest(new URLSearchParams('idle=idle-dance')), 'idle-dance');
  assert.equal(previewIdleRequest(new URLSearchParams('')), null);
  assert.equal(previewIdleRequest(new URLSearchParams('idle=not-real')), null);
  assert.equal(previewIdleRequest(new URLSearchParams('idle=broom')), 'idle-broom');
  assert.equal(previewIdleRequest(new URLSearchParams('idle=nightglow')), 'idle-nightglow');
  const season = new URLSearchParams('idle=season&idleSeason=leaves');
  assert.equal(previewIdleRequest(season), 'idle-season');
});
