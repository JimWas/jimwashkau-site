// Committed nursery arrangement. The room renders this file.
// Edit room on the nursery page (or open /bb8?edit=1), then Export writes
// this exact JSON so it can replace src/bb8RoomLayout.json.
import rawLayout from './bb8RoomLayout.json' with { type: 'json' };

export const ROOM_LAYOUT_PATH = 'src/bb8RoomLayout.json';
export const ROOM_LAYOUT_FILE = 'bb8RoomLayout.json';
export const ROOM_DRAFT_KEY = 'bb8-room-layout-draft';
export const ROOM_DRAFT_REV_KEY = 'bb8-room-layout-draft-rev';
export const ROOM_SNAP = 10;
export const MIN_ROOM_SCALE = 0.35;
export const MAX_ROOM_SCALE = 2.5;

/** Fixed paint slots inside the crib, between the movable crib pieces. */
export const CRIB_LAYER_STOPS = [51, 55, 56] as const;

/** Paint slots that are not furniture. Front and Back step past these instead of landing on them. */
export const roomPaint = {
  surpriseBack: 34,
  ambientGlow: 36,
  company: 84,
  camera: 88,
  surpriseFront: 90,
} as const;
export const ROOM_LAYER_SLOTS = [roomPaint.surpriseBack, roomPaint.ambientGlow, roomPaint.company, roomPaint.camera, roomPaint.surpriseFront] as const;

export const roomItemIds = [
  'porthole',
  'picture',
  'shelf',
  'mobile',
  'crib',
  'plush-0',
  'plush-1',
  'plush-2',
  'crib-portrait',
  'lamp',
] as const;

export type RoomItemId = typeof roomItemIds[number];

export type RoomPlacement = {
  id: RoomItemId;
  /** Offset from the drawn position, in viewBox units. */
  x: number;
  y: number;
  /** Uniform scale. 1 is the drawn size. */
  scale: number;
  /** Mirror horizontally around the item's anchor. */
  flip: boolean;
  /** Higher paints in front. */
  z: number;
};

export type RoomLayout = {
  version: 1;
  items: RoomPlacement[];
};

export type RoomBox = { x: number; y: number; width: number; height: number };

export type RoomItemMeta = {
  label: string;
  parent: RoomItemId | null;
  anchor: { x: number; y: number };
  box: RoomBox;
  z: number;
};

// Anchors and boxes are the artwork's drawn geometry. They are not saved;
// only x/y/scale/flip/z change. Identity placement is the current nursery.
export const roomItemCatalog: Record<RoomItemId, RoomItemMeta> = {
  porthole: {
    label: 'Porthole',
    parent: null,
    anchor: { x: 727, y: 177 },
    box: { x: 580, y: 46, width: 294, height: 262 },
    z: 10,
  },
  picture: {
    label: 'Picture frame',
    parent: null,
    anchor: { x: 177, y: 157 },
    box: { x: 78, y: 88, width: 198, height: 138 },
    z: 20,
  },
  shelf: {
    label: 'Memory shelf',
    parent: null,
    anchor: { x: 179, y: 280 },
    box: { x: 88, y: 236, width: 186, height: 74 },
    z: 30,
  },
  mobile: {
    label: 'Mobile',
    parent: null,
    anchor: { x: 430, y: 110 },
    box: { x: 308, y: 0, width: 236, height: 216 },
    z: 40,
  },
  crib: {
    label: 'Crib',
    parent: null,
    anchor: { x: 480, y: 460 },
    box: { x: 120, y: 292, width: 720, height: 360 },
    z: 50,
  },
  'plush-0': {
    label: 'Right stuffed animal',
    parent: 'crib',
    anchor: { x: 765, y: 345 },
    box: { x: 710, y: 255, width: 110, height: 185 },
    z: 52,
  },
  'plush-1': {
    label: 'Left stuffed animal',
    parent: 'crib',
    anchor: { x: 245, y: 345 },
    box: { x: 190, y: 255, width: 110, height: 185 },
    z: 53,
  },
  'plush-2': {
    label: 'Center stuffed animal',
    parent: 'crib',
    anchor: { x: 670, y: 355 },
    box: { x: 615, y: 265, width: 110, height: 185 },
    z: 54,
  },
  'crib-portrait': {
    label: 'Crib portrait',
    parent: 'crib',
    anchor: { x: 480, y: 580 },
    box: { x: 410, y: 520, width: 140, height: 112 },
    z: 58,
  },
  lamp: {
    label: 'Lamp',
    parent: null,
    anchor: { x: 80, y: 310 },
    box: { x: 8, y: 220, width: 148, height: 168 },
    z: 70,
  },
};

/**
 * Scenes drawn inside an item follow that item.
 * Window rain, seasons, the falling star, and the porthole visitor follow the porthole.
 * BB-8's routines and the idle behaviors drawn on him follow the crib.
 * Weather outfits stay with him (they are worn), while the porthole rain follows the window.
 * The lamp's own glow follows the lamp.
 */
const cribSurpriseIds = [
  'surprise-camera-gift', 'surprise-costume-mixup', 'surprise-duet', 'surprise-blanket-hide', 'surprise-delivery',
  'surprise-quiet-kindness', 'surprise-photo-pose', 'surprise-beautiful-mess', 'surprise-sleepy-thanks',
  'surprise-planet-postcard', 'surprise-parade', 'surprise-bubble-heart', 'surprise-ship-launch', 'surprise-moon-bloom',
  'surprise-puppet-show', 'surprise-prism-rainbow', 'surprise-backwards-concert', 'surprise-precious-repair', 'surprise-tiny-museum',
];

export function surpriseStaysWithCrib(id: string) {
  return cribSurpriseIds.includes(id);
}

export const sceneFollows = {
  season: 'porthole',
  nightLightStar: 'porthole',
  portholeRain: 'porthole',
  windowVisitor: 'porthole',
  shootingStar: 'porthole',
  droidRoutines: 'crib',
  idleBehaviors: 'crib',
  stuffedAnimals: 'crib',
  cribPortrait: 'crib',
  lampGlow: 'lamp',
} as const;

export const homeRoomLayout: RoomLayout = {
  version: 1,
  items: roomItemIds.map(id => ({
    id,
    x: 0,
    y: 0,
    scale: 1,
    flip: false,
    z: roomItemCatalog[id].z,
  })),
};

function finite(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function roundUnit(value: number) {
  return Math.round(value * 1000) / 1000;
}

function clampPlacement(item: RoomPlacement): RoomPlacement {
  const meta = roomItemCatalog[item.id];
  return {
    id: item.id,
    x: roundUnit(clamp(item.x, -meta.anchor.x - 120, 1080 - meta.anchor.x)),
    y: roundUnit(clamp(item.y, -meta.anchor.y - 120, 770 - meta.anchor.y)),
    scale: roundUnit(clamp(item.scale, MIN_ROOM_SCALE, MAX_ROOM_SCALE)),
    flip: item.flip,
    z: Math.round(clamp(item.z, 1, 190)),
  };
}

export function placementFor(layout: RoomLayout, id: RoomItemId): RoomPlacement {
  return layout.items.find(item => item.id === id) ?? homeRoomLayout.items.find(item => item.id === id)!;
}

export function plushItemId(index: number): RoomItemId | null {
  if (index === 0) return 'plush-0';
  if (index === 1) return 'plush-1';
  if (index === 2) return 'plush-2';
  return null;
}

export function parseRoomLayout(input: unknown, base: RoomLayout = homeRoomLayout): RoomLayout | null {
  let value = input;
  if (typeof input === 'string') {
    try { value = JSON.parse(input); } catch { return null; }
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const record = value as { version?: unknown; items?: unknown };
  if (record.version !== 1 || !Array.isArray(record.items)) return null;
  const rawItems: unknown[] = record.items;
  const seenIds = new Set<string>();
  for (const entry of rawItems) {
    if (!entry || typeof entry !== 'object') continue;
    const id = (entry as { id?: unknown }).id;
    if (typeof id !== 'string') continue;
    if (seenIds.has(id)) return null;
    seenIds.add(id);
  }
  const items = roomItemIds.map(id => {
    const fallback = placementFor(base, id);
    const raw = rawItems.find(entry => !!entry && typeof entry === 'object' && (entry as { id?: unknown }).id === id);
    if (!raw || typeof raw !== 'object') return fallback;
    const item = raw as { x?: unknown; y?: unknown; scale?: unknown; flip?: unknown; z?: unknown };
    const x = finite(item.x);
    const y = finite(item.y);
    const scale = finite(item.scale);
    const z = finite(item.z);
    if (x === null || y === null || scale === null || z === null || typeof item.flip !== 'boolean') return fallback;
    return clampPlacement({ id, x, y, scale, flip: item.flip, z });
  });
  return { version: 1, items };
}

const parsedCommitted = parseRoomLayout(rawLayout, homeRoomLayout);
if (!parsedCommitted) throw new Error(`${ROOM_LAYOUT_PATH} is not a valid room layout`);
export const committedRoomLayout: RoomLayout = parsedCommitted;

export function layoutForVisit(): RoomLayout {
  return committedRoomLayout;
}

function formatNumber(value: number) {
  return String(roundUnit(value));
}

export function roomItemTransform(item: RoomPlacement, anchor: { x: number; y: number }): string | undefined {
  if (item.x === 0 && item.y === 0 && item.scale === 1 && !item.flip) return undefined;
  if (item.scale === 1 && !item.flip) return `translate(${formatNumber(item.x)} ${formatNumber(item.y)})`;
  const sx = item.flip ? -item.scale : item.scale;
  return `translate(${formatNumber(anchor.x + item.x)} ${formatNumber(anchor.y + item.y)}) scale(${formatNumber(sx)} ${formatNumber(item.scale)}) translate(${formatNumber(-anchor.x)} ${formatNumber(-anchor.y)})`;
}

export function roomItemWorldTransform(layout: RoomLayout, id: RoomItemId): string | undefined {
  const meta = roomItemCatalog[id];
  const local = roomItemTransform(placementFor(layout, id), meta.anchor);
  const parent = meta.parent ? roomItemWorldTransform(layout, meta.parent) : undefined;
  if (parent && local) return `${parent} ${local}`;
  return parent ?? local;
}

export function cribNeedsFollowMode(layout: RoomLayout) {
  const crib = placementFor(layout, 'crib');
  return crib.x !== 0 || crib.y !== 0 || crib.scale !== 1 || crib.flip;
}

/** Move a viewBox-space animation origin with the crib, keeping the same pivot on the artwork. */
export function followCribOrigin(px: number, py: number, crib: RoomPlacement) {
  const anchor = roomItemCatalog.crib.anchor;
  const sx = crib.flip ? -crib.scale : crib.scale;
  return {
    x: roundUnit(anchor.x + crib.x + sx * (px - anchor.x)),
    y: roundUnit(anchor.y + crib.y + crib.scale * (py - anchor.y)),
  };
}

/** Pretty JSON in the committed file's shape. */
export function exportRoomLayout(layout: RoomLayout): string {
  const items = roomItemIds.map(id => {
    const item = placementFor(layout, id);
    return { id: item.id, x: item.x, y: item.y, scale: item.scale, flip: item.flip, z: item.z };
  });
  return `${JSON.stringify({ version: 1, items }, null, 2)}\n`;
}

export function updateItem(layout: RoomLayout, id: RoomItemId, patch: Partial<Omit<RoomPlacement, 'id'>>): RoomLayout {
  return {
    version: 1,
    items: roomItemIds.map(itemId => {
      const current = placementFor(layout, itemId);
      if (itemId !== id) return current;
      return clampPlacement({ ...current, ...patch, id });
    }),
  };
}

export function resetItem(layout: RoomLayout, id: RoomItemId, source: RoomLayout = committedRoomLayout): RoomLayout {
  return updateItem(layout, id, placementFor(source, id));
}

function siblingsOf(layout: RoomLayout, id: RoomItemId) {
  const parent = roomItemCatalog[id].parent;
  return layout.items.filter(item => item.id !== id && roomItemCatalog[item.id].parent === parent);
}

function stepItem(layout: RoomLayout, id: RoomItemId, direction: 1 | -1): RoomLayout {
  const item = placementFor(layout, id);
  const meta = roomItemCatalog[id];
  const siblings = siblingsOf(layout, id);
  const siblingZs = siblings.map(other => other.z);
  const stops = meta.parent === 'crib' ? [...CRIB_LAYER_STOPS] : [];
  const ahead = direction === 1;
  const siblingHit = siblings
    .filter(other => ahead ? other.z > item.z : other.z < item.z)
    .sort((a, b) => ahead ? a.z - b.z : b.z - a.z)[0];
  const stopHit = stops
    .filter(z => ahead ? z > item.z : z < item.z)
    .sort((a, b) => ahead ? a - b : b - a)[0];
  const siblingIsNext = !!siblingHit && (stopHit === undefined || (ahead ? siblingHit.z < stopHit : siblingHit.z > stopHit));
  if (siblingIsNext && siblingHit) {
    return updateItem(updateItem(layout, id, { z: siblingHit.z }), siblingHit.id, { z: item.z });
  }
  if (stopHit !== undefined) {
    const blocked = new Set<number>([...stops, ...siblingZs]);
    let landed = stopHit + direction;
    while (blocked.has(landed)) landed += direction;
    if (landed < 1 || landed > 190) return layout;
    return updateItem(layout, id, { z: landed });
  }
  if (meta.parent) return layout;
  const nextSlot = ROOM_LAYER_SLOTS
    .filter(z => ahead ? z > item.z : z < item.z)
    .sort((a, b) => ahead ? a - b : b - a)[0];
  if (nextSlot === undefined) return layout;
  const blocked = new Set<number>([...siblingZs, ...ROOM_LAYER_SLOTS]);
  let landed = nextSlot + direction;
  while (blocked.has(landed)) landed += direction;
  if (landed < 1 || landed > 190) return layout;
  return updateItem(layout, id, { z: landed });
}

export function bringForward(layout: RoomLayout, id: RoomItemId) {
  return stepItem(layout, id, 1);
}

export function sendBackward(layout: RoomLayout, id: RoomItemId) {
  return stepItem(layout, id, -1);
}

export function snapRoomUnit(value: number, enabled: boolean) {
  if (!enabled) return roundUnit(value);
  return Math.round(value / ROOM_SNAP) * ROOM_SNAP;
}

type DraftStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

function browserStorage(): DraftStorage | null {
  try { return globalThis.localStorage; } catch { return null; }
}

export type RoomDraft = { layout: RoomLayout; rev: number };
export type DraftSaveResult =
  | { ok: true; rev: number }
  | { ok: false; reason: 'unavailable'; rev: null; layout: null }
  | { ok: false; reason: 'stale'; rev: number; layout: RoomLayout };

export function loadRoomDraft(storage: Pick<Storage, 'getItem'> | null = browserStorage()): RoomDraft | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(ROOM_DRAFT_KEY);
    if (!raw) return null;
    const layout = parseRoomLayout(raw, committedRoomLayout);
    if (!layout) return null;
    const rev = Number(storage.getItem(ROOM_DRAFT_REV_KEY));
    return { layout, rev: Number.isFinite(rev) && rev > 0 ? rev : 1 };
  } catch { return null; }
}

export function saveRoomDraft(layout: RoomLayout, expectedRev: number, storage: DraftStorage | null = browserStorage()): DraftSaveResult {
  if (!storage) return { ok: false, reason: 'unavailable', rev: null, layout: null };
  try {
    const current = loadRoomDraft(storage);
    if (current && current.rev !== expectedRev) return { ok: false, reason: 'stale', rev: current.rev, layout: current.layout };
    const rev = (current?.rev ?? expectedRev) + 1;
    storage.setItem(ROOM_DRAFT_KEY, exportRoomLayout(layout));
    storage.setItem(ROOM_DRAFT_REV_KEY, String(rev));
    return { ok: true, rev };
  } catch { return { ok: false, reason: 'unavailable', rev: null, layout: null }; }
}

export function clearRoomDraft(storage: Pick<Storage, 'removeItem'> | null = browserStorage()) {
  if (!storage) return;
  try {
    storage.removeItem(ROOM_DRAFT_KEY);
    storage.removeItem(ROOM_DRAFT_REV_KEY);
  } catch { /* The committed layout still renders. */ }
}

export function layoutForEdit(storage: Pick<Storage, 'getItem'> | null = browserStorage()): RoomLayout {
  return loadRoomDraft(storage)?.layout ?? committedRoomLayout;
}

export function layoutMatchesCommitted(layout: RoomLayout) {
  return exportRoomLayout(layout) === exportRoomLayout(committedRoomLayout);
}

export function isRoomEditMode(search: string) {
  const query = search.startsWith('?') ? search.slice(1) : search;
  return new URLSearchParams(query).get('edit') === '1';
}
