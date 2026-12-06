import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import {
  ROOM_LAYOUT_FILE,
  ROOM_LAYOUT_PATH,
  bringForward,
  clearRoomDraft,
  committedRoomLayout,
  exportRoomLayout,
  layoutForEdit,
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
  const [layout, setLayout] = useState<RoomLayout>(() => editing ? layoutForEdit(browserStorage()) : committedRoomLayout);
  const [selectedId, setSelectedId] = useState<RoomItemId | null>(null);
  const [snap, setSnap] = useState(true);
  const [status, setStatus] = useState('');
  const [exportText, setExportText] = useState('');
  const nodes = useRef(new Map<RoomItemId, SVGGElement>());
  const drag = useRef<Drag | null>(null);
  const snapRef = useRef(snap);
  const shown = editing ? layout : committedRoomLayout;

  useEffect(() => { snapRef.current = snap; }, [snap]);

  useEffect(() => {
    if (!editing) return;
    saveRoomDraft(layout);
  }, [editing, layout]);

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
        setLayout(current => updateItem(current, active.id, { x, y }));
        return;
      }
      const meta = roomItemCatalog[active.id];
      const anchorX = meta.anchor.x + active.origin.x;
      const anchorY = meta.anchor.y + active.origin.y;
      const startDist = Math.hypot(active.startX - anchorX, active.startY - anchorY);
      const nextDist = Math.hypot(point.x - anchorX, point.y - anchorY);
      if (startDist < 8) return;
      setLayout(current => updateItem(current, active.id, { scale: active.origin.scale * (nextDist / startDist) }));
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
      if (target instanceof HTMLElement && target.closest('input, textarea, select, button')) return;
      const step = event.shiftKey || snap ? 10 : 1;
      if (event.key === 'ArrowLeft') { setLayout(current => updateItem(current, selectedId, { x: placementFor(current, selectedId).x - step })); event.preventDefault(); }
      else if (event.key === 'ArrowRight') { setLayout(current => updateItem(current, selectedId, { x: placementFor(current, selectedId).x + step })); event.preventDefault(); }
      else if (event.key === 'ArrowUp') { setLayout(current => updateItem(current, selectedId, { y: placementFor(current, selectedId).y - step })); event.preventDefault(); }
      else if (event.key === 'ArrowDown') { setLayout(current => updateItem(current, selectedId, { y: placementFor(current, selectedId).y + step })); event.preventDefault(); }
      else if (event.key === '=' || event.key === '+') { setLayout(current => updateItem(current, selectedId, { scale: placementFor(current, selectedId).scale + 0.05 })); event.preventDefault(); }
      else if (event.key === '-' || event.key === '_') { setLayout(current => updateItem(current, selectedId, { scale: placementFor(current, selectedId).scale - 0.05 })); event.preventDefault(); }
      else if (event.key === 'f' || event.key === 'F') setLayout(current => updateItem(current, selectedId, { flip: !placementFor(current, selectedId).flip }));
      else if (event.key === ']') setLayout(current => bringForward(current, selectedId));
      else if (event.key === '[') setLayout(current => sendBackward(current, selectedId));
      else if (event.key === 'Escape') setSelectedId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [editing, selectedId, snap]);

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
    dirty: editing && exportRoomLayout(layout) !== exportRoomLayout(committedRoomLayout),
    registerItem,
    beginMove: (id: RoomItemId, event: ReactPointerEvent<SVGGElement>) => begin(id, 'move', event),
    beginResize: (id: RoomItemId, event: ReactPointerEvent<SVGRectElement>) => begin(id, 'resize', event),
    onBringForward: () => { if (selectedId) setLayout(current => bringForward(current, selectedId)); },
    onSendBackward: () => { if (selectedId) setLayout(current => sendBackward(current, selectedId)); },
    onFlip: () => { if (selectedId) setLayout(current => updateItem(current, selectedId, { flip: !placementFor(current, selectedId).flip })); },
    onResetItem: () => { if (selectedId) setLayout(current => resetItem(current, selectedId)); },
    onToggleSnap: () => setSnap(value => !value),
    onResetRoom: () => { clearRoomDraft(); setLayout(committedRoomLayout); setSelectedId(null); setStatus('Restored the saved layout.'); },
    onExport,
  };
}
