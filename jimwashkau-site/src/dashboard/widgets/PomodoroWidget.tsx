import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import type { WidgetInstance } from '../types';

export default function PomodoroWidget({ widget }: { widget: WidgetInstance }) {
  const workSec = Number(widget.settings.workMinutes ?? 25) * 60;
  const breakSec = Number(widget.settings.breakMinutes ?? 5) * 60;

  const [mode, setMode] = useState<'work' | 'break'>('work');
  const [secondsLeft, setSecondsLeft] = useState(workSec);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          const nextMode = mode === 'work' ? 'break' : 'work';
          setMode(nextMode);
          setRunning(false);
          return nextMode === 'work' ? workSec : breakSec;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [running, mode, workSec, breakSec]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const switchMode = (next: 'work' | 'break') => {
    setRunning(false);
    setMode(next);
    setSecondsLeft(next === 'work' ? workSec : breakSec);
  };

  return (
    <div className="flex flex-col items-center space-y-3 py-1">
      <div className="flex gap-1 rounded-lg bg-zinc-100 p-0.5 text-[11px] dark:bg-zinc-800">
        <button
          type="button"
          onClick={() => switchMode('work')}
          className={`rounded-md px-2.5 py-0.5 font-medium transition-colors ${
            mode === 'work'
              ? 'bg-white text-zinc-900 shadow-2xs dark:bg-zinc-700 dark:text-zinc-100'
              : 'text-zinc-500 dark:text-zinc-400'
          }`}
        >
          Focus
        </button>
        <button
          type="button"
          onClick={() => switchMode('break')}
          className={`rounded-md px-2.5 py-0.5 font-medium transition-colors ${
            mode === 'break'
              ? 'bg-white text-zinc-900 shadow-2xs dark:bg-zinc-700 dark:text-zinc-100'
              : 'text-zinc-500 dark:text-zinc-400'
          }`}
        >
          Break
        </button>
      </div>

      <div className="text-3xl font-semibold tracking-tight tabular-nums text-zinc-900 dark:text-zinc-100">
        {mins}:{secs}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900"
        >
          {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {running ? 'Pause' : 'Start'}
        </button>
        <button
          type="button"
          onClick={() => {
            setRunning(false);
            setSecondsLeft(mode === 'work' ? workSec : breakSec);
          }}
          className="rounded-lg border border-zinc-200 p-1.5 text-zinc-500 hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
          title="Reset"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
