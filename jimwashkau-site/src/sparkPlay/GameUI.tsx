import type { ReactNode } from 'react';
import { Heart, RotateCcw } from 'lucide-react';
import type { PlayerIndex } from './data';

export interface GameProps {
  names: [string, string];
  tone: (frequency?: number, duration?: number) => void;
  onWin: (player: PlayerIndex) => void;
  onSpark: (points: number) => void;
}

export function MonoLabel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-zinc-500 ${className}`}>
      {children}
    </p>
  );
}

export function GameHeader({
  number,
  kicker,
  title,
  turn,
  turnName,
  onReset,
  status,
}: {
  number: string;
  kicker: string;
  title: string;
  turn?: boolean;
  turnName?: string;
  onReset: () => void;
  status?: string;
}) {
  return (
    <div className="flex flex-col gap-5 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] font-bold tracking-[0.3em] text-brand">{number}</span>
          <span className="h-px w-8 bg-brand/50" aria-hidden="true" />
          <MonoLabel className="text-zinc-400">{kicker}</MonoLabel>
        </div>
        <h2 className="mt-3 text-3xl font-black uppercase leading-none tracking-tight md:text-4xl">
          {title}
        </h2>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {turn ? (
          <span className="inline-flex items-center gap-2 border border-rose-400/40 bg-rose-400/10 px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-rose-200">
            <Heart size={12} aria-hidden="true" />
            Turn: {turnName}
          </span>
        ) : null}
        {status ? (
          <span className="border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
            {status}
          </span>
        ) : null}
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 border border-white/15 px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-300 transition-colors hover:border-brand hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          <RotateCcw size={13} aria-hidden="true" />
          Reset
        </button>
      </div>
    </div>
  );
}

export function Chip({
  active,
  onClick,
  children,
}: {
  active?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`border px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
        active
          ? 'border-brand bg-brand text-white'
          : 'border-white/15 bg-white/[0.02] text-zinc-400 hover:border-white/40 hover:text-white'
      }`}
    >
      {children}
    </button>
  );
}

export function ActionButton({
  children,
  onClick,
  variant = 'primary',
  className = '',
  disabled,
  type = 'button',
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit';
}) {
  const styles = {
    primary:
      'border-brand bg-brand text-white hover:bg-white hover:text-black disabled:hover:bg-brand disabled:hover:text-white',
    secondary: 'border-white/20 text-white hover:border-white hover:bg-white hover:text-black',
    ghost: 'border-white/10 text-zinc-400 hover:border-white/30 hover:text-white',
  }[variant];

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-3 border px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:cursor-not-allowed disabled:opacity-40 ${styles} ${className}`}
    >
      {children}
    </button>
  );
}

export function PlayerTag({ player, name }: { player: PlayerIndex; name: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] ${player === 1 ? 'text-rose-300' : 'text-brand'}`}>
      <span
        className={`inline-block h-2 w-2 ${player === 1 ? 'bg-rose-400' : 'bg-brand'}`}
        aria-hidden="true"
      />
      {name}
    </span>
  );
}
