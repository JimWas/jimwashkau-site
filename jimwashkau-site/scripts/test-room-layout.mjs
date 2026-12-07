import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  CRIB_LAYER_STOPS, ROOM_DRAFT_KEY, ROOM_DRAFT_REV_KEY, ROOM_LAYER_SLOTS, ROOM_LAYOUT_PATH, bringForward, committedRoomLayout, cribNeedsFollowMode,
  exportRoomLayout, followCribOrigin, homeRoomLayout, isRoomEditMode, layoutForEdit, layoutForVisit, layoutMatchesCommitted, loadRoomDraft, parseRoomLayout, placementFor,
  plushItemId, resetItem, roomItemCatalog, roomItemIds, roomItemTransform, roomItemWorldTransform, roomPaint, saveRoomDraft, sceneFollows,
  sendBackward, surpriseStaysWithCrib, updateItem,
} from '../src/bb8RoomLayout.ts';

const layoutFile = await readFile(new URL('../src/bb8RoomLayout.json', import.meta.url), 'utf8');
const monitorSource = await readFile(new URL('../src/BB8Monitor.tsx', import.meta.url), 'utf8');
const idleSceneSource = await readFile(new URL('../src/BB8IdleBehaviorScenes.tsx', import.meta.url), 'utf8');
const editorSource = await readFile(new URL('../src/BB8RoomEditor.tsx', import.meta.url), 'utf8');

test('the committed layout matches the exported file and Jim’s lamp placement', () => {
  assert.equal(exportRoomLayout(committedRoomLayout), layoutFile);
  assert.equal(exportRoomLayout(parseRoomLayout(layoutFile)), layoutFile);
  assert.equal(placementFor(committedRoomLayout, 'lamp').x, 830);
  assert.equal(placementFor(committedRoomLayout, 'lamp').y, 190);
  assert.equal(placementFor(committedRoomLayout, 'lamp').scale, 1);
  assert.equal(placementFor(committedRoomLayout, 'porthole').x, 60);
  assert.equal(placementFor(committedRoomLayout, 'picture').x, -70);
  assert.equal(cribNeedsFollowMode(committedRoomLayout), true);
  assert.equal(roomItemTransform(placementFor(homeRoomLayout, 'mobile'), roomItemCatalog.mobile.anchor), undefined);
  assert.deepEqual(committedRoomLayout.items.map(item => item.id), [...roomItemIds]);
});

test('export round-trips moves, scale, flip, and stacking', () => {
  let layout = updateItem(committedRoomLayout, 'lamp', { x: 24, y: -12, scale: 1.25, flip: true });
  layout = bringForward(layout, 'crib');
  layout = updateItem(layout, 'plush-0', { x: -30, y: 8 });
  const text = exportRoomLayout(layout);
  const again = parseRoomLayout(text);
  assert.equal(exportRoomLayout(again), text);
  assert.deepEqual(placementFor(again, 'lamp'), placementFor(layout, 'lamp'));
  assert.equal(placementFor(again, 'lamp').flip, true);
  assert.equal(placementFor(again, 'plush-0').x, -30);
  assert.equal(placementFor(again, 'picture').x, placementFor(committedRoomLayout, 'picture').x);
  const lamp = placementFor(layout, 'lamp');
  assert.match(roomItemTransform(lamp, roomItemCatalog.lamp.anchor), /scale\(-1\.25 1\.25\)/);
  const moved = updateItem(committedRoomLayout, 'porthole', { x: 15, y: 0 });
  assert.equal(roomItemTransform(placementFor(moved, 'porthole'), roomItemCatalog.porthole.anchor), 'translate(15 0)');
});

test('broken drafts fall back per item and visitors ignore the draft', () => {
  assert.equal(parseRoomLayout('{'), null);
  assert.equal(parseRoomLayout({ version: 2, items: [] }), null);
  const partial = parseRoomLayout({ version: 1, items: [{ id: 'lamp', x: 4, y: 0, scale: 9, flip: false, z: 70 }, { id: 'shelf', x: 'nope' }] });
  assert.equal(placementFor(partial, 'lamp').scale, 2.5);
  assert.equal(placementFor(partial, 'lamp').x, 4);
  assert.equal(placementFor(partial, 'shelf').x, 0);
  assert.equal(placementFor(partial, 'crib').z, 50);
  const store = new Map();
  const storage = {
    getItem(key) { return store.get(key) ?? null; },
    setItem(key, value) { store.set(key, String(value)); },
    removeItem(key) { store.delete(key); },
  };
  storage.setItem(ROOM_DRAFT_KEY, exportRoomLayout(updateItem(committedRoomLayout, 'mobile', { x: 40, y: 10 })));
  assert.equal(layoutForVisit(), committedRoomLayout);
  assert.equal(placementFor(layoutForEdit(storage), 'mobile').x, 40);
  assert.equal(placementFor(layoutForVisit(), 'mobile').x, 0);
  store.set(ROOM_DRAFT_KEY, 'not json');
  assert.equal(layoutForEdit(storage), committedRoomLayout);
  const duplicated = parseRoomLayout({
    version: 1,
    items: [
      { id: 'lamp', x: 4, y: 0, scale: 1, flip: false, z: 70 },
      { id: 'lamp', x: 12, y: 0, scale: 1, flip: false, z: 80 },
    ],
  });
  assert.equal(duplicated, null);
});

test('stacking walks furniture and hops crib layers', () => {
  const cribForward = bringForward(committedRoomLayout, 'crib');
  assert.equal(placementFor(cribForward, 'crib').z, placementFor(committedRoomLayout, 'lamp').z);
  assert.equal(placementFor(cribForward, 'lamp').z, placementFor(committedRoomLayout, 'crib').z);
  const aboveQuilt = bringForward(committedRoomLayout, 'plush-2');
  assert.equal(placementFor(aboveQuilt, 'plush-2').z, Math.max(...CRIB_LAYER_STOPS) + 1);
  const backUnder = sendBackward(aboveQuilt, 'plush-2');
  assert.ok(placementFor(backUnder, 'plush-2').z < Math.min(...CRIB_LAYER_STOPS.filter(z => z >= 55)));
  const frontLamp = bringForward(committedRoomLayout, 'lamp');
  const nextSlot = ROOM_LAYER_SLOTS.find(z => z > placementFor(committedRoomLayout, 'lamp').z);
  assert.equal(placementFor(frontLamp, 'lamp').z, nextSlot + 1);
  assert.ok(placementFor(frontLamp, 'lamp').z > roomPaint.company);
  const again = bringForward(frontLamp, 'lamp');
  assert.ok(placementFor(again, 'lamp').z > roomPaint.camera);
  const reset = resetItem(updateItem(committedRoomLayout, 'picture', { x: 80, flip: true }), 'picture');
  assert.equal(placementFor(reset, 'picture').x, placementFor(committedRoomLayout, 'picture').x);
  assert.equal(placementFor(reset, 'picture').flip, false);
});

test('window scenes follow the porthole and the droid follows the crib', () => {
  assert.equal(sceneFollows.season, 'porthole');
  assert.equal(sceneFollows.nightLightStar, 'porthole');
  assert.equal(sceneFollows.portholeRain, 'porthole');
  assert.equal(sceneFollows.shootingStar, 'porthole');
  assert.equal(sceneFollows.windowVisitor, 'porthole');
  assert.equal(sceneFollows.droidRoutines, 'crib');
  assert.equal(sceneFollows.idleBehaviors, 'crib');
  assert.equal(sceneFollows.lampGlow, 'lamp');
  assert.equal(surpriseStaysWithCrib('surprise-blanket-hide'), true);
  assert.equal(surpriseStaysWithCrib('surprise-welcome-home'), false);
  assert.equal(surpriseStaysWithCrib('surprise-window-visitor'), false);
  assert.equal(surpriseStaysWithCrib('surprise-night-garden'), false);
  assert.equal(roomItemCatalog['plush-0'].parent, 'crib');
  assert.equal(roomItemCatalog['crib-portrait'].parent, 'crib');
  assert.equal(plushItemId(1), 'plush-1');
  assert.equal(plushItemId(3), null);
  const shifted = updateItem(updateItem(committedRoomLayout, 'crib', { x: 20, y: 5 }), 'plush-1', { x: 3, y: 0 });
  assert.equal(cribNeedsFollowMode(shifted), true);
  assert.equal(roomItemWorldTransform(shifted, 'plush-1'), 'translate(20 5) translate(3 0)');
  assert.deepEqual(followCribOrigin(478, 420, placementFor(homeRoomLayout, 'crib')), { x: 478, y: 420 });
  assert.deepEqual(followCribOrigin(478, 420, placementFor(shifted, 'crib')), { x: 498, y: 425 });
  assert.equal(layoutMatchesCommitted(committedRoomLayout), true);
  assert.equal(layoutMatchesCommitted(shifted), false);
  const memory = new Map();
  const draftStore = {
    getItem(key) { return memory.get(key) ?? null; },
    setItem(key, value) { memory.set(key, String(value)); },
    removeItem(key) { memory.delete(key); },
  };
  const firstSave = saveRoomDraft(shifted, 0, draftStore);
  assert.equal(firstSave.ok, true);
  const stale = saveRoomDraft(committedRoomLayout, 0, draftStore);
  assert.equal(stale.ok, false);
  assert.equal(stale.reason, 'stale');
  assert.equal(placementFor(loadRoomDraft(draftStore).layout, 'crib').x, 20);
  assert.equal(saveRoomDraft(shifted, 0, null).reason, 'unavailable');
  assert.equal(isRoomEditMode(''), false);
  assert.equal(isRoomEditMode('?edit=1'), true);
  assert.equal(isRoomEditMode('idle=sneeze&edit=1'), true);
  assert.equal(isRoomEditMode('?edit=true'), false);

  const nursery = monitorSource.slice(monitorSource.indexOf('export function Nursery'), monitorSource.indexOf('export default function BB8Monitor'));
  const porthole = nursery.slice(nursery.indexOf('id="porthole"'), nursery.indexOf('id="picture"'));
  assert.match(porthole, /WindowIdleScenery/);
  assert.match(porthole, /layer="window"/);
  assert.match(porthole, /bb8-rain-window/);
  assert.match(nursery, /plushItemId/);
  assert.match(nursery, /id="crib"[\s\S]*\{droid\}|\{droid\}[\s\S]*id="crib"/);
  assert.match(nursery, /crib-portrait/);
  assert.match(nursery, /id="lamp"[\s\S]*M80 295v80/);
  assert.match(nursery, /surpriseStaysWithCrib/);
  assert.doesNotMatch(nursery, /is-crib-shifted/);
  assert.match(monitorSource, /isRoomEditMode\(window\.location\.search\)/);
  assert.match(monitorSource, /Edit room/);
  assert.match(monitorSource, /aria-label=\{panel \? 'Exit streaming mode' : 'Streaming mode'\}/);
  assert.match(monitorSource, /bb8-panel-exit/);
  assert.match(monitorSource, /aria-label="Stream zoom"/);
  assert.match(monitorSource, /Done editing the room/);
  assert.match(monitorSource, /roomEditor\.editing && !fullscreen && <RoomEditorBar/);
  assert.match(monitorSource, /roomEditor\.editing && fullscreen && <RoomEditorBar/);
  assert.doesNotMatch(monitorSource, /Living Room Sessions|LivingRoomControls|Dad & Droids/);
  assert.match(monitorSource, /bb8-after-nursery/);
  assert.match(editorSource, />Done</);
  assert.doesNotMatch(monitorSource, new RegExp(ROOM_DRAFT_KEY));
  const propsStart = idleSceneSource.indexOf('export function IdleBehaviorProps');
  const windowStart = idleSceneSource.indexOf('export function WindowIdleScenery');
  const props = idleSceneSource.slice(propsStart, windowStart);
  assert.doesNotMatch(props, /SeasonWindow|ShootingStar/);
  assert.match(idleSceneSource.slice(windowStart), /SeasonWindow/);
  assert.match(idleSceneSource.slice(windowStart), /ShootingStar/);
  assert.equal(ROOM_LAYOUT_PATH, 'src/bb8RoomLayout.json');
  assert.match(editorSource, /ROOM_LAYOUT_PATH/);
});
