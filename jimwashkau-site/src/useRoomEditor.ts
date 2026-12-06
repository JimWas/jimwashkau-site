import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import {
  ROOM_LAYOUT_FILE,
  ROOM_LAYOUT_PATH,
  bringForward,
  ROOM_DRAFT_KEY,
  ROOM_DRAFT_REV_KEY,
  clearRoomDraft,
  committedRoomLayout,
  exportRoomLayout,
  layoutMatchesCommitted,
  loadRoomDraft,
  placementFor,
  resetItem,
  roomItemCatalog,
  saveRoomDraft,
  sendBackward,
  snapRoomUnit,
  updateItem,
  type RoomItemId,
  type RoomLayout,
} from './bb8RoomLayout';

type DraftStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

function browserStorage(): DraftStorage | null {
  try { return globalThis.localStorage; } catch { return null; }
}

function svgLocalPoint(space: SVGGraphicsElement, clientX: number, clientY: number) {
  const svg = space.ownerSVGElement ?? (space instanceof SVGSVGElement ? space : null);
  const matrix = space.getScreenCTM();
  if (!svg || !matrix) return null;
  const point = svg.createSVGPoint();
  point.x = clientX;
  point.y = clientY;
  const local = point.matrixTransform(matrix.inverse());
  return { x: local.x, y: local.y };
}

function downloadLayout(text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = ROOM_LAYOUT_FILE;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

type Drag = {
  id: RoomItemId;
  mode: 'move' | 'resize';
  pointerId: number;
  startX: number;
  startY: number;
  origin: RoomLayout['items'][number];
  space: SVGGraphicsElement;
};

export function useRoomEditor(editing: boolean) {
  const [seed] = useState(() => {
    if (!editing) return { layout: committedRoomLayout, rev: 0 };
    const loaded = loadRoomDraft(browserStorage());
    return { layout: loaded?.layout ?? committedRoomLayout, rev: loaded?.rev ?? 0 };
  });
  const [layout, setLayout] = useState<RoomLayout>(seed.layout);
  const [selectedId, setSelectedId] = useState<RoomItemId | null>(null);
  const [snap, setSnap] = useState(true);
  const [status, setStatus] = useState('');
  const [exportText, setExportText] = useState('');
  const [draftKept, setDraftKept] = useState(true);
  const nodes = useRef(new Map<RoomItemId, SVGGElement>());
  const drag = useRef<Drag | null>(null);
  const snapRef = useRef(snap);
  const revRef = useRef(seed.rev);
  const layoutRef = useRef(layout);
  const changeRef = useRef<(updater: (current: RoomLayout) => RoomLayout) => void>(() => {});
  const draftLoaded = useRef(seed.rev > 0);
  const shown = editing ? layout : committedRoomLayout;

  useEffect(() => { snapRef.current = snap; }, [snap]);

  useEffect(() => {
    layoutRef.current = layout;
    changeRef.current = updater => {
      const next = updater(layoutRef.current);
      layoutRef.current = next;
      setLayout(next);
      if (!editing || layoutMatchesCommitted(next)) {
        setDraftKept(true);
        return;
      }
      const result = saveRoomDraft(next, revRef.current);
      if (result.ok) {
        revRef.current = result.rev;
        setDraftKept(true);
        return;
      }
      if (result.reason === 'stale') {
        revRef.current = result.rev;
        layoutRef.current = result.layout;
        setLayout(result.layout);
        setDraftKept(true);
        setStatus('Another tab updated this draft. Showing that version.');
        return;
      }
      setDraftKept(false);
      setStatus('This browser could not store the draft. Export it before you leave.');
    };
  }, [editing, layout]);

  useEffect(() => {
    if (!editing) return;
    const onStorage = (event: StorageEvent) => {
      if (event.key !== ROOM_DRAFT_KEY && event.key !== ROOM_DRAFT_REV_KEY) return;
      const next = loadRoomDraft();
      if (!next || next.rev === revRef.current) return;
      revRef.current = next.rev;
      layoutRef.current = next.layout;
      setLayout(next.layout);
      setDraftKept(true);
      setStatus('Updated from another editor tab.');
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [editing]);

  useEffect(() => {
    if (!editing) return;
    const move = (event: PointerEvent) => {
      const active = drag.current;
      if (!active || event.pointerId !== active.pointerId) return;
      const point = svgLocalPoint(active.space, event.clientX, event.clientY);
      if (!point) return;
      event.preventDefault();
      if (active.mode === 'move') {
        const x = snapRoomUnit(active.origin.x + point.x - active.startX, snapRef.current);
        const y = snapRoomUnit(active.origin.y + point.y - active.startY, snapRef.current);
        changeRef.current(current => updateItem(current, active.id, { x, y }));
        return;
      }
      const meta = roomItemCatalog[active.id];
      const anchorX = meta.anchor.x + active.origin.x;
      const anchorY = meta.anchor.y + active.origin.y;
      const startDist = Math.hypot(active.startX - anchorX, active.startY - anchorY);
      const nextDist = Math.hypot(point.x - anchorX, point.y - anchorY);
      if (startDist < 8) return;
      changeRef.current(current => updateItem(current, active.id, { scale: active.origin.scale * (nextDist / startDist) }));
    };
    const end = (event: PointerEvent) => {
      if (drag.current?.pointerId === event.pointerId) drag.current = null;
    };
    window.addEventListener('pointermove', move, { passive: false });
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
    };
  }, [editing]);

  useEffect(() => {
    if (!editing) return;
    const onKey = (event: KeyboardEvent) => {
      if (!selectedId || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (target instanceof HTMLElement && target.closest('a, input, textarea, select, button, [contenteditable="true"]')) return;
      const step = event.shiftKey || snap ? 10 : 1;
      if (event.key === 'ArrowLeft') { changeRef.current(current => updateItem(current, selectedId, { x: placementFor(current, selectedId).x - step })); event.preventDefault(); }
      else if (event.key === 'ArrowRight') { changeRef.current(current => updateItem(current, selectedId, { x: placementFor(current, selectedId).x + step })); event.preventDefault(); }
      else if (event.key === 'ArrowUp') { changeRef.current(current => updateItem(current, selectedId, { y: placementFor(current, selectedId).y - step })); event.preventDefault(); }
      else if (event.key === 'ArrowDown') { changeRef.current(current => updateItem(current, selectedId, { y: placementFor(current, selectedId).y + step })); event.preventDefault(); }
      else if (event.key === '=' || event.key === '+') { changeRef.current(current => updateItem(current, selectedId, { scale: placementFor(current, selectedId).scale + 0.05 })); event.preventDefault(); }
      else if (event.key === '-' || event.key === '_') { changeRef.current(current => updateItem(current, selectedId, { scale: placementFor(current, selectedId).scale - 0.05 })); event.preventDefault(); }
      else if (event.key === 'f' || event.key === 'F') changeRef.current(current => updateItem(current, selectedId, { flip: !placementFor(current, selectedId).flip }));
      else if (event.key === ']') changeRef.current(current => bringForward(current, selectedId));
      else if (event.key === '[') changeRef.current(current => sendBackward(current, selectedId));
      else if (event.key === 'Escape') setSelectedId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [editing, selectedId, snap]);

  function prepareDraft() {
    if (draftLoaded.current) return;
    draftLoaded.current = true;
    const loaded = loadRoomDraft(browserStorage());
    if (!loaded) return;
    revRef.current = loaded.rev;
    layoutRef.current = loaded.layout;
    setLayout(loaded.layout);
  }

  function registerItem(id: RoomItemId, node: SVGGElement | null) {
    if (node) nodes.current.set(id, node);
    else nodes.current.delete(id);
  }

  function begin(id: RoomItemId, mode: 'move' | 'resize', event: ReactPointerEvent<SVGElement>) {
    const group = nodes.current.get(id);
    const space = group?.parentElement;
    if (!(space instanceof SVGGraphicsElement)) return;
    const point = svgLocalPoint(space, event.clientX, event.clientY);
    if (!point) return;
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { id, mode, pointerId: event.pointerId, startX: point.x, startY: point.y, origin: placementFor(layout, id), space };
    setSelectedId(id);
  }

  async function onExport() {
    const text = exportRoomLayout(shown);
    setExportText(text);
    downloadLayout(text);
    try {
      await navigator.clipboard.writeText(text);
      setStatus(`Copied ${ROOM_LAYOUT_FILE}. Replace ${ROOM_LAYOUT_PATH}, then commit it.`);
    } catch {
      setStatus(`Downloaded ${ROOM_LAYOUT_FILE}. Copy the box below into ${ROOM_LAYOUT_PATH} if the clipboard was blocked.`);
    }
  }

  return {
    layout: shown,
    editing,
    selectedId: editing ? selectedId : null,
    snap,
    status,
    exportText: editing ? exportText : '',
    dirty: editing && !layoutMatchesCommitted(layout),
    draftKept,
    registerItem,
    beginMove: (id: RoomItemId, event: ReactPointerEvent<SVGGElement>) => begin(id, 'move', event),
    beginResize: (id: RoomItemId, event: ReactPointerEvent<SVGRectElement>) => begin(id, 'resize', event),
    onBringForward: () => { if (selectedId) changeRef.current(current => bringForward(current, selectedId)); },
    onSendBackward: () => { if (selectedId) changeRef.current(current => sendBackward(current, selectedId)); },
    onFlip: () => { if (selectedId) changeRef.current(current => updateItem(current, selectedId, { flip: !placementFor(current, selectedId).flip })); },
    onResetItem: () => { if (selectedId) changeRef.current(current => resetItem(current, selectedId)); },
    onToggleSnap: () => setSnap(value => !value),
    onResetRoom: () => { clearRoomDraft(); revRef.current = 0; draftLoaded.current = false; layoutRef.current = committedRoomLayout; setDraftKept(true); setLayout(committedRoomLayout); setSelectedId(null); setStatus('Restored the saved layout.'); },
    onExport,
    prepareDraft,
  };
}
