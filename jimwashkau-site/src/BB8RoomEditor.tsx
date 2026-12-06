import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import {
  ROOM_LAYOUT_PATH,
  placementFor,
  roomItemCatalog,
  roomItemTransform,
  roomItemWorldTransform,
  type RoomItemId,
  type RoomLayout,
} from './bb8RoomLayout';

export function RoomItem({ id, layout, editing = false, onPointerDown, register, children }: {
  id: RoomItemId;
  layout: RoomLayout;
  editing?: boolean;
  onPointerDown?: (id: RoomItemId, event: ReactPointerEvent<SVGGElement>) => void;
  register?: (id: RoomItemId, node: SVGGElement | null) => void;
  children: ReactNode;
}) {
  const meta = roomItemCatalog[id];
  const placement = placementFor(layout, id);
  return (
    <g
      data-room-item={id}
      transform={roomItemTransform(placement, meta.anchor)}
      ref={register ? node => register(id, node) : undefined}
      onPointerDown={editing && onPointerDown ? event => { event.stopPropagation(); onPointerDown(id, event); } : undefined}
    >
      {editing && <rect data-room-hit={id} x={meta.box.x} y={meta.box.y} width={meta.box.width} height={meta.box.height} fill="transparent"/>}
      {children}
    </g>
  );
}

export function RoomEditorOverlay({ layout, selectedId, snap, onResizePointerDown }: {
  layout: RoomLayout;
  selectedId: RoomItemId | null;
  snap: boolean;
  onResizePointerDown: (id: RoomItemId, event: ReactPointerEvent<SVGRectElement>) => void;
}) {
  const selected = selectedId ? placementFor(layout, selectedId) : null;
  const meta = selectedId ? roomItemCatalog[selectedId] : null;
  const labelY = meta && meta.box.y < 18 ? meta.box.y + 18 : (meta ? meta.box.y - 8 : 0);
  return (
    <g data-room-editor pointerEvents="none">
      <defs>
        <pattern id="bb8-room-editor-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#f6edd4" strokeOpacity=".35" strokeWidth="1"/>
        </pattern>
      </defs>
      {snap && <rect width="960" height="650" fill="url(#bb8-room-editor-grid)" pointerEvents="none"/>}
      {selected && meta && selectedId && (
        <g transform={roomItemWorldTransform(layout, selectedId)} pointerEvents="none">
          <rect className="bb8-room-box" x={meta.box.x} y={meta.box.y} width={meta.box.width} height={meta.box.height} fill="none" stroke="#f3d48a" strokeWidth="3" strokeDasharray="8 6" vectorEffect="non-scaling-stroke"/>
          <text x={meta.box.x} y={labelY} fill="#f6edd4" fontSize="14" fontFamily="system-ui" fontWeight="650">{meta.label}</text>
          <rect
            className="bb8-room-handle"
            pointerEvents="all"
            x={meta.box.x + meta.box.width - 14}
            y={meta.box.y + meta.box.height - 14}
            width="28"
            height="28"
            rx="6"
            fill="#f3d48a"
            stroke="#1c2b27"
            strokeWidth="2"
            onPointerDown={event => onResizePointerDown(selectedId, event)}
          />
          <title>{`${meta.label}, ${Math.round(selected.scale * 100)}%`}</title>
        </g>
      )}
    </g>
  );
}

export function RoomEditorBar({ selectedId, layout, snap, status, exportText, dirty, draftKept, onBringForward, onSendBackward, onFlip, onResetItem, onToggleSnap, onResetRoom, onExport, onDone }: {
  selectedId: RoomItemId | null;
  layout: RoomLayout;
  snap: boolean;
  status: string;
  exportText: string;
  dirty: boolean;
  draftKept: boolean;
  onBringForward: () => void;
  onSendBackward: () => void;
  onFlip: () => void;
  onResetItem: () => void;
  onToggleSnap: () => void;
  onResetRoom: () => void;
  onExport: () => void;
  onDone: () => void;
}) {
  const selected = selectedId ? placementFor(layout, selectedId) : null;
  const meta = selectedId ? roomItemCatalog[selectedId] : null;
  return (
    <div className="bb8-room-editor-bar" role="toolbar" aria-label="Room editor">
      <strong>{meta ? meta.label : 'Room editor'}</strong>
      {selected && <span className="bb8-room-editor-readout">x {selected.x} · y {selected.y} · {Math.round(selected.scale * 100)}%{selected.flip ? ' · flipped' : ''}</span>}
      <button type="button" disabled={!selectedId} onClick={onSendBackward} title="Send backward">Back</button>
      <button type="button" disabled={!selectedId} onClick={onBringForward} title="Bring forward">Front</button>
      <button type="button" disabled={!selectedId} onClick={onFlip} aria-pressed={!!selected?.flip} title="Flip horizontally">Flip</button>
      <button type="button" disabled={!selectedId} onClick={onResetItem} title="Reset this item to the saved layout">Reset</button>
      <button type="button" className={snap ? 'is-active' : ''} onClick={onToggleSnap} aria-pressed={snap} title="Snap moves to a 10-unit grid">Snap</button>
      <button type="button" onClick={onResetRoom} title="Restore every item to the saved layout">Reset room</button>
      <button type="button" className="bb8-room-export" onClick={onExport}>Export</button>
      <button type="button" className="bb8-room-done" onClick={onDone}>Done</button>
      <p className="bb8-room-editor-note">{dirty && draftKept ? 'Draft kept in this browser. ' : ''}{dirty && !draftKept ? 'This browser could not store the draft. Export it before you leave. ' : ''}{status || `Drag to move. The corner handle resizes. Export replaces ${ROOM_LAYOUT_PATH}.`}</p>
      {exportText && <textarea readOnly value={exportText} aria-label="Exported room layout JSON" onFocus={event => event.currentTarget.select()}/>}
    </div>
  );
}
