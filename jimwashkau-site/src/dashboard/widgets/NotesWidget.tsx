import type { WidgetInstance } from '../types';

export default function NotesWidget({
  widget,
  onUpdateSettings,
}: {
  widget: WidgetInstance;
  onUpdateSettings: (settings: Record<string, unknown>) => void;
}) {
  const content = (widget.settings.content as string) || '';

  return (
    <div className="space-y-1.5">
      <textarea
        value={content}
        onChange={(e) => onUpdateSettings({ ...widget.settings, content: e.target.value })}
        placeholder="Quick notes, daily TODOs, or links..."
        rows={5}
        className="w-full resize-y rounded-lg border border-zinc-200/80 bg-zinc-50/50 p-2.5 text-xs leading-relaxed text-zinc-800 outline-none transition-colors focus:border-zinc-400 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-200 dark:focus:border-zinc-600 dark:focus:bg-zinc-950"
      />
      <div className="flex justify-between text-[10px] text-zinc-400">
        <span>Saved locally</span>
        <span>{content.length} chars</span>
      </div>
    </div>
  );
}
