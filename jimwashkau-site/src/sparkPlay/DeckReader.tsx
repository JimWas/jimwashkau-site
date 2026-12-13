import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, Check, Shuffle, X } from 'lucide-react';
import type { Deck } from './decks';

const MODE_LABEL: Record<Deck['mode'], string> = {
  ask: 'Ask her',
  say: 'Say this',
  notice: 'Notice this',
};

const FOLLOW_LABEL: Record<Deck['mode'], string> = {
  ask: 'Keep it going',
  say: 'If it lands',
  notice: 'Try this',
};

export default function DeckReader({
  deck,
  index,
  onIndex,
  onClose,
  saved,
  onToggleSave,
}: {
  deck: Deck;
  index: number;
  onIndex: (index: number) => void;
  onClose: () => void;
  saved: boolean;
  onToggleSave: () => void;
}) {
  const card = deck.cards[index];
  const total = deck.cards.length;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onIndex((index + 1) % total);
      if (event.key === 'ArrowLeft') onIndex((index - 1 + total) % total);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [index, onClose, onIndex, total]);

  function shuffle() {
    if (total < 2) return;
    let next = index;
    while (next === index) next = Math.floor(Math.random() * total);
    onIndex(next);
  }

  return (
    <div
      className="fixed inset-0 z-[80] overflow-y-auto bg-black/97 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="deck-reader-title"
    >
      <div className="min-h-full bg-[radial-gradient(circle_at_20%_0%,rgba(0,102,204,0.14),transparent_38%),radial-gradient(circle_at_85%_100%,rgba(244,63,94,0.08),transparent_35%)]">
        <header className="sticky top-0 z-10 border-b border-white/10 bg-black/85 backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 text-zinc-300 transition-colors hover:border-brand hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              aria-label="Close deck"
              autoFocus
            >
              <X size={16} />
            </button>
            <div className="min-w-0 flex-1 text-center">
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.24em] text-brand">
                Deck {deck.number} / {deck.kicker}
              </p>
              <p id="deck-reader-title" className="truncate text-sm font-black uppercase tracking-tight sm:text-base">
                {deck.title}
              </p>
            </div>
            <button
              type="button"
              onClick={onToggleSave}
              className={`flex h-10 items-center gap-2 border px-3 font-mono text-[9px] font-bold uppercase tracking-[0.14em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                saved
                  ? 'border-amber-300/50 bg-amber-300/10 text-amber-300'
                  : 'border-white/15 text-zinc-400 hover:border-amber-300/50 hover:text-amber-300'
              }`}
              aria-pressed={saved}
              aria-label={saved ? 'Remove saved prompt' : 'Save prompt'}
            >
              {saved ? <Check size={13} /> : <Bookmark size={13} />}
              <span className="hidden sm:inline">{saved ? 'Saved' : 'Save'}</span>
            </button>
          </div>
          <div className="h-px w-full bg-white/10">
            <div
              className="h-px bg-brand transition-all duration-300"
              style={{ width: `${((index + 1) / total) * 100}%` }}
            />
          </div>
        </header>

        <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-4xl flex-col justify-center px-4 py-10 sm:px-6 sm:py-14">
          <div className="flex items-center justify-between gap-4">
            <span className="border border-rose-400/30 bg-rose-400/10 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-rose-200">
              {MODE_LABEL[deck.mode]}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>

          <h2 className="mt-8 max-w-3xl text-3xl font-black normal-case leading-[1.08] tracking-[-0.01em] text-white sm:text-4xl md:text-5xl">
            {card.prompt}
          </h2>

          {card.options ? (
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {card.options.map((option, optionIndex) => (
                <div
                  key={option}
                  className="border border-white/15 bg-white/[0.03] px-5 py-5"
                >
                  <p className="font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-zinc-500">
                    Option {optionIndex === 0 ? 'A' : 'B'}
                  </p>
                  <p className="mt-2 text-xl font-black uppercase leading-tight tracking-tight text-zinc-100 sm:text-2xl">
                    {option}
                  </p>
                </div>
              ))}
            </div>
          ) : null}

          {card.note ? (
            <div className="mt-8 border-l-2 border-brand bg-brand/[0.06] px-4 py-3">
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-brand">
                Field note
              </p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">{card.note}</p>
            </div>
          ) : null}

          <div className="mt-9">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-zinc-500">
              {FOLLOW_LABEL[deck.mode]}
            </p>
            <div className="mt-3 divide-y divide-white/10 border-y border-white/10">
              {card.followUps.map((followUp, followUpIndex) => (
                <div key={followUp} className="flex items-start gap-4 py-4">
                  <span className="mt-0.5 font-mono text-[10px] font-bold tracking-[0.18em] text-brand">
                    0{followUpIndex + 1}
                  </span>
                  <p className="text-base leading-relaxed text-zinc-200 sm:text-lg">{followUp}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-8 max-w-2xl font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-zinc-600">
            {deck.mode === 'ask'
              ? 'Ask one question. Let her finish. Follow the thread before you reach for the next card.'
              : deck.mode === 'notice'
                ? 'Watch for the pattern. Name it once, then keep listening.'
                : 'Say it once. If it lands, let her take it from there.'}
          </p>
        </div>

        <div className="sticky bottom-0 border-t border-white/10 bg-black/90 backdrop-blur-md">
          <div className="mx-auto grid max-w-5xl grid-cols-3 gap-2 px-4 py-3 sm:px-6">
            <button
              type="button"
              onClick={() => onIndex((index - 1 + total) % total)}
              className="inline-flex items-center justify-center gap-2 border border-white/15 px-3 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-300 transition-colors hover:border-white hover:text-white"
              aria-label="Previous card"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span className="hidden sm:inline">Previous</span>
              <span className="sm:hidden">Prev</span>
            </button>
            <button
              type="button"
              onClick={shuffle}
              className="inline-flex items-center justify-center gap-2 border border-white/15 px-3 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-300 transition-colors hover:border-brand hover:text-brand"
            >
              <Shuffle size={14} aria-hidden="true" />
              Random
            </button>
            <button
              type="button"
              onClick={() => onIndex((index + 1) % total)}
              className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-3 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-black"
              aria-label="Next card"
            >
              <span className="hidden sm:inline">Next card</span>
              <span className="sm:hidden">Next</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
