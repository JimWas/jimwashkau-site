import { useMemo, useState, type FormEvent } from 'react';
import { ArrowRight, Lock, Shuffle, Sparkles } from 'lucide-react';
import type { PlayerIndex } from './data';
import { WYR_CARDS, WYR_CATEGORIES, type WyrCard, type WyrCategory } from './data';
import { ActionButton, Chip, GameHeader, MonoLabel, PlayerTag, type GameProps } from './GameUI';

type Pick = 'A' | 'B' | null;
type Phase = 'p1' | 'handoff' | 'p2' | 'reveal';

export default function WouldYouRather({ names, tone, onSpark }: GameProps) {
  const [cards, setCards] = useState<WyrCard[]>(WYR_CARDS);
  const [category, setCategory] = useState<WyrCategory>('all');
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('p1');
  const [picks, setPicks] = useState<{ 1: Pick; 2: Pick }>({ 1: null, 2: null });
  const [matches, setMatches] = useState(0);
  const [streak, setStreak] = useState(0);
  const [customA, setCustomA] = useState('');
  const [customB, setCustomB] = useState('');

  const deck = useMemo(
    () => (category === 'all' ? cards : cards.filter((card) => card.cat === category)),
    [cards, category],
  );
  const card = deck[index % deck.length];
  const bothPicked = picks[1] !== null && picks[2] !== null;
  const match = bothPicked && picks[1] === picks[2];

  function choose(player: PlayerIndex, pick: Exclude<Pick, null>) {
    if (player === 1 && phase !== 'p1') return;
    if (player === 2 && phase !== 'p2') return;
    const next = { ...picks, [player]: pick };
    setPicks(next);
    tone(pick === 'A' ? 560 : 640, 0.08);

    if (player === 1) {
      setPhase('handoff');
      return;
    }

    setPhase('reveal');
    if (next[1] === next[2]) {
      setMatches((value) => value + 1);
      setStreak((value) => value + 1);
      onSpark(12);
      tone(840, 0.3);
    } else {
      setStreak(0);
      onSpark(5);
    }
  }

  function nextCard() {
    setIndex((value) => (value + 1) % deck.length);
    setPicks({ 1: null, 2: null });
    setPhase('p1');
    tone(500, 0.06);
  }

  function changeCategory(next: WyrCategory) {
    setCategory(next);
    setIndex(0);
    setPicks({ 1: null, 2: null });
    setPhase('p1');
    tone(460, 0.05);
  }

  function addCustom(event: FormEvent) {
    event.preventDefault();
    if (!customA.trim() || !customB.trim()) return;
    setCards((current) => [
      { cat: 'datenight', label: 'Custom', a: customA.trim(), b: customB.trim() },
      ...current,
    ]);
    setCategory('all');
    setIndex(0);
    setPicks({ 1: null, 2: null });
    setPhase('p1');
    setCustomA('');
    setCustomB('');
    tone(680, 0.1);
  }

  const activePlayer: PlayerIndex = phase === 'p2' ? 2 : 1;

  return (
    <div>
      <GameHeader
        number="05"
        kicker="Would You Rather"
        title="Vibe Check"
        onReset={() => {
          setIndex(0);
          setPicks({ 1: null, 2: null });
          setPhase('p1');
          setMatches(0);
          setStreak(0);
        }}
        status={`${matches} ${matches === 1 ? 'match' : 'matches'} · ${streak} streak`}
      />

      <div className="mt-5 flex flex-wrap gap-2">
        {WYR_CATEGORIES.map((item) => (
          <Chip key={item.key} active={category === item.key} onClick={() => changeCategory(item.key)}>
            {item.label}
          </Chip>
        ))}
      </div>

      <div className="mx-auto mt-6 max-w-3xl">
        <div className="relative overflow-hidden border border-white/15 bg-[#03060b] p-5 sm:p-7">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/70 to-transparent" />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-300">
              {card.label}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
              Dilemma {(index % deck.length) + 1} / {deck.length}
            </span>
          </div>

          {phase === 'handoff' ? (
            <div className="flex min-h-[330px] flex-col items-center justify-center py-10 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-rose-400/40 bg-rose-400/10">
                <Lock className="text-rose-300" size={22} aria-hidden="true" />
              </span>
              <MonoLabel className="mt-6 text-rose-300">First pick locked</MonoLabel>
              <p className="mt-4 max-w-md text-3xl font-black uppercase leading-tight">
                Hand the screen to {names[1]}.
              </p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
                No peeking. {names[0]} has already chosen.
              </p>
              <ActionButton
                className="mt-7"
                onClick={() => {
                  setPhase('p2');
                  tone(600, 0.08);
                }}
              >
                I am {names[1]} <ArrowRight size={15} aria-hidden="true" />
              </ActionButton>
            </div>
          ) : (
            <>
              <div className="mt-5 flex items-center justify-between gap-3 border border-white/10 bg-black/40 px-3 py-2.5">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-500">
                  {phase === 'reveal' ? 'Both answers revealed' : 'Secret pick'}
                </span>
                {phase === 'reveal' ? (
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-amber-300">
                    Both players
                  </span>
                ) : (
                  <PlayerTag player={activePlayer} name={names[activePlayer - 1]} />
                )}
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {(['A', 'B'] as const).map((option) => {
                  const text = option === 'A' ? card.a : card.b;
                  const selectedBy = ([1, 2] as PlayerIndex[]).filter(
                    (player) => picks[player] === option,
                  );
                  const isReveal = phase === 'reveal';
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => choose(activePlayer, option)}
                      disabled={phase === 'reveal'}
                      className={`group flex min-h-[180px] flex-col justify-between border p-5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                        isReveal && selectedBy.length > 0
                          ? 'border-amber-300/60 bg-amber-300/[0.07]'
                          : 'border-white/10 bg-white/[0.02] hover:border-brand/60 hover:bg-brand/[0.05]'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-zinc-500">
                          Option {option}
                        </span>
                        <span
                          className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                            isReveal && selectedBy.length > 0 ? 'text-amber-300' : 'text-zinc-600'
                          }`}
                        >
                          {isReveal
                            ? selectedBy.length > 0
                              ? selectedBy.map((player) => names[player - 1]).join(' + ')
                              : 'No one'
                            : 'Pick'}
                        </span>
                      </div>
                      <p className="mt-6 text-2xl font-black uppercase leading-tight tracking-tight">
                        {text}
                      </p>
                      <span className="mt-6 h-px w-10 bg-white/20 transition-all group-hover:w-16 group-hover:bg-brand" />
                    </button>
                  );
                })}
              </div>

              {phase === 'reveal' ? (
                <div
                  className={`spark-pop mt-4 border p-4 text-center ${
                    match
                      ? 'border-amber-300/40 bg-amber-300/[0.08]'
                      : 'border-brand/40 bg-brand/[0.08]'
                  }`}
                  role="status"
                >
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-amber-300">
                    {match ? `Match +12 chemistry${streak > 1 ? ` · ${streak} in a row` : ''}` : 'No match +5 chemistry'}
                  </p>
                  <p className="mt-2 text-xl font-black uppercase leading-tight">
                    {match ? 'Same wavelength.' : 'Now defend that answer.'}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {match
                      ? 'You picked the same option. Lock in the follow-up story.'
                      : `${names[0]} picked ${picks[1]}. ${names[1]} picked ${picks[2]}. There is a conversation in there.`}
                  </p>
                </div>
              ) : (
                <p className="mt-4 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-600">
                  {names[activePlayer - 1]} picks in secret. The other player looks away.
                </p>
              )}
            </>
          )}
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <ActionButton onClick={nextCard} disabled={phase !== 'reveal'}>
            Next dilemma <Sparkles size={14} aria-hidden="true" />
          </ActionButton>
          <ActionButton
            variant="ghost"
            onClick={() => {
              setPicks({ 1: null, 2: null });
              setPhase('p1');
              tone(420, 0.05);
            }}
            disabled={phase === 'p1'}
          >
            <Shuffle size={14} aria-hidden="true" />
            Re-vote
          </ActionButton>
        </div>

        <form onSubmit={addCustom} className="mt-5 border border-white/10 bg-zinc-950 p-4">
          <MonoLabel>Add your own dilemma</MonoLabel>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
            <input
              value={customA}
              onChange={(event) => setCustomA(event.target.value)}
              maxLength={80}
              placeholder="Option A"
              className="min-w-0 flex-1 border border-white/15 bg-black px-3 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-brand focus:outline-none"
              aria-label="Custom option A"
            />
            <span className="text-center font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">
              or
            </span>
            <input
              value={customB}
              onChange={(event) => setCustomB(event.target.value)}
              maxLength={80}
              placeholder="Option B"
              className="min-w-0 flex-1 border border-white/15 bg-black px-3 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-brand focus:outline-none"
              aria-label="Custom option B"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 border border-white/15 px-3 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-300 transition-colors hover:border-brand hover:text-brand"
            >
              Add pair
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
