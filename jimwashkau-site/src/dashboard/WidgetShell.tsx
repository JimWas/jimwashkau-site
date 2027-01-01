import { useState, type ReactNode } from 'react';
import { ChevronDown, ChevronUp, GripVertical, RefreshCw, Settings, X } from 'lucide-react';
import type { WidgetColumn } from './types';

interface WidgetShellProps {
  title: string;
  icon?: ReactNode;
  collapsed?: boolean;
  column: WidgetColumn;
  onToggleCollapse: () => void;
  onRemove: () => void;
  onRefresh?: () => void;
  onMoveColumn?: (col: WidgetColumn) => void;
  onDragStart?: () => void;
  onDragOver?: (e: React.DragEvent) => void;
  onDrop?: (e: React.DragEvent) => void;
  settingsContent?: ReactNode;
  children: ReactNode;
}

export default function WidgetShell({
  title,
  icon,
  collapsed = false,
  column,
  onToggleCollapse,
  onRemove,
  onRefresh,
  onMoveColumn,
  onDragStart,
  onDragOver,
  onDrop,
  settingsContent,
  children,
}: WidgetShellProps) {
  const [showSettings, setShowSettings] = useState(false);

  return (
    <section
      draggable
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      className="rounded-xl border border-zinc-200/80 bg-white/90 shadow-xs backdrop-blur-xs transition-shadow dark:border-zinc-800 dark:bg-zinc-900/90"
    >
      <header className="flex cursor-grab items-center justify-between gap-2 border-b border-zinc-100 px-3.5 py-2.5 active:cursor-grabbing dark:border-zinc-800/80">
        <div className="flex min-w-0 items-center gap-2">
          <GripVertical className="h-3.5 w-3.5 shrink-0 text-zinc-300 dark:text-zinc-600" />
          {icon && <span className="shrink-0 text-zinc-500 dark:text-zinc-400">{icon}</span>}
          <h2 className="truncate text-xs font-semibold tracking-wide text-zinc-800 uppercase dark:text-zinc-200">
            {title}
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-0.5 text-zinc-400">
          {onMoveColumn && (
            <div className="mr-1 hidden items-center gap-0.5 sm:flex" title="Move column">
              {([0, 1, 2] as WidgetColumn[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => onMoveColumn(c)}
                  className={`h-4 w-4 rounded text-[10px] font-medium transition-colors ${
                    column === c
                      ? 'bg-zinc-200 text-zinc-800 dark:bg-zinc-700 dark:text-zinc-100'
                      : 'hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-300'
                  }`}
                  title={`Column ${c + 1}`}
                >
                  {c + 1}
                </button>
              ))}
            </div>
          )}
          {onRefresh && (
            <button
              type="button"
              onClick={onRefresh}
              className="rounded p-1 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
              title="Refresh"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          )}
          {settingsContent && (
            <button
              type="button"
              onClick={() => setShowSettings((prev) => !prev)}
              className={`rounded p-1 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200 ${
                showSettings ? 'bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100' : ''
              }`}
              title="Settings"
            >
              <Settings className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={onToggleCollapse}
            className="rounded p-1 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
            title={collapsed ? 'Expand' : 'Collapse'}
          >
            {collapsed ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={onRemove}
            className="rounded p-1 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/50 dark:hover:text-red-400"
            title="Remove widget"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      {showSettings && settingsContent && (
        <div className="border-b border-zinc-100 bg-zinc-50/70 px-3.5 py-2.5 text-xs dark:border-zinc-800 dark:bg-zinc-950/50">
          {settingsContent}
        </div>
      )}

      {!collapsed && <div className="p-3.5">{children}</div>}
    </section>
  );
}
