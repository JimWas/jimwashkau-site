import { useState } from 'react';
import { ArrowRight, Eye, Lock, Sparkles } from 'lucide-react';
import type { PlayerIndex } from './data';
import { TTAL_PLACEHOLDERS } from './data';
import { ActionButton, GameHeader, MonoLabel, type GameProps } from './GameUI';

type Phase = 'write' | 'handoff' | 'guess' | 'reveal';

function shuffledOrder(): number[] {
  const order = [0, 1, 2];
  for (let index = order.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [order[index], order[swap]] = [order[swap], order[index]];
  }
  return order;
}

export default function TwoTruthsAndALie({ names, tone, onWin, onSpark }: GameProps) {
  const [storyteller, setStoryteller] = useState<PlayerIndex>(1);
  const [statements, setStatements] = useState(['', '', '']);
  const [lieIndex, setLieIndex] = useState<number | null>(null);
  const [phase, setPhase] = useState<Phase>('write');
  const [order, setOrder] = useState<number[]>([0, 1, 2]);
  const [guess, setGuess] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [round, setRound] = useState(1);

  const detective: PlayerIndex = storyteller === 1 ? 2 : 1;
  const complete = statements.every((statement) => statement.trim().length > 1) && lieIndex !== null;
  const caught = guess !== null && guess === lieIndex;

  const followUp = statements.find((_, index) => index !== lieIndex) ?? '';

  function updateStatement(index: number, value: string) {
    setStatements((current) => current.map((statement, item) => (item === index ? value : statement)));
    setError('');
  }

  function fillStarter() {
    setStatements([...TTAL_PLACEHOLDERS]);
    setLieIndex(2);
    setError('');
    tone(600, 0.08);
  }

  function lockIn() {
    if (!complete) {
      setError('Fill in all three statements and mark exactly one as the lie.');
      tone(200, 0.1);
      return;
    }
    setOrder(shuffledOrder());
    setPhase('handoff');
    setGuess(null);
    tone(660, 0.08);
  }

  function submitGuess(index: number) {
    if (phase !== 'guess') return;
    setGuess(index);
    setPhase('reveal');
    if (index === lieIndex) {
      tone(880, 0.3);
      onWin(detective);
    } else {
      tone(240, 0.2);
      onSpark(5);
    }
  }

  function resetGame() {
    setStoryteller(1);
    setStatements(['', '', '']);
    setLieIndex(null);
    setPhase('write');
    setGuess(null);
    setError('');
    setRound(1);
  }

  function nextRound() {
    setStoryteller(detective);
    setStatements(['', '', '']);
    setLieIndex(null);
    setPhase('write');
    setGuess(null);
    setError('');
    setRound((value) => value + 1);
  }


  return (
    <div>
      <GameHeader
        number="06"
        kicker="Two Truths & a Lie"
        title="Bluff & Banter"
        onReset={resetGame}
        status={`Round ${round}`}
      />

      <div className="mx-auto mt-6 max-w-2xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border border-white/10 bg-zinc-950 px-4 py-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em]">
            <span className="text-zinc-500">
              Storyteller: <span className="text-rose-300">{names[storyteller - 1]}</span>
            </span>
            <span className="text-zinc-500">
              Detective: <span className="text-brand">{names[detective - 1]}</span>
            </span>
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-600">
            {phase === 'write' ? 'Secret setup' : phase === 'handoff' ? 'Pass the screen' : phase === 'guess' ? 'Spot the bluff' : 'Reveal'}
          </span>
        </div>

        {phase === 'write' ? (
          <div className="border border-white/15 bg-[#03060b] p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <MonoLabel className="text-brand">Phase 01 / Write</MonoLabel>
              <button
                type="button"
                onClick={fillStarter}
                className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-zinc-400 underline decoration-white/20 underline-offset-4 transition-colors hover:text-brand"
              >
                Use a starter set
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {names[storyteller - 1]}, write three short statements. Two are true, one is a lie.
              Mark the lie, then pass the screen.
            </p>

            <div className="mt-6 space-y-3">
              {statements.map((statement, index) => (
                <div
                  key={index}
                  className={`flex flex-col gap-2 border p-3 sm:flex-row sm:items-center ${
                    lieIndex === index ? 'border-rose-400/40 bg-rose-400/[0.05]' : 'border-white/10 bg-black/40'
                  }`}
                >
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-500">
                    #{index + 1}
                  </span>
                  <input
                    value={statement}
                    onChange={(event) => updateStatement(index, event.target.value)}
                    maxLength={120}
                    placeholder={TTAL_PLACEHOLDERS[index]}
                    className="min-w-0 flex-1 border-0 bg-transparent px-1 py-1.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none"
                    aria-label={`Statement ${index + 1}`}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setLieIndex(index === lieIndex ? null : index);
                      setError('');
                      tone(560, 0.06);
                    }}
                    className={`shrink-0 border px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.14em] transition-colors ${
                      lieIndex === index
                        ? 'border-rose-300 bg-rose-500 text-white'
                        : 'border-white/15 text-zinc-400 hover:border-rose-400/50 hover:text-rose-200'
                    }`}
                  >
                    {lieIndex === index ? 'This is the lie' : 'Mark as lie'}
                  </button>
                </div>
              ))}
            </div>

            {error ? (
              <p className="mt-4 border border-rose-400/30 bg-rose-400/[0.08] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-rose-200">
                {error}
              </p>
            ) : null}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => {
                  setStatements(['', '', '']);
                  setLieIndex(null);
                  setError('');
                }}
                className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-500 transition-colors hover:text-white"
              >
                Clear all
              </button>
              <ActionButton onClick={lockIn} disabled={!complete}>
                <Lock size={13} aria-hidden="true" />
                Lock in and pass
              </ActionButton>
            </div>
          </div>
        ) : null}

        {phase === 'handoff' ? (
          <div className="flex min-h-[360px] flex-col items-center justify-center border border-brand/25 bg-[#03060b] p-6 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-brand/40 bg-brand/10">
              <Eye className="text-brand" size={22} aria-hidden="true" />
            </span>
            <MonoLabel className="mt-6 text-brand">Statements locked</MonoLabel>
            <p className="mt-4 max-w-md text-3xl font-black uppercase leading-tight">
              Hand the screen to {names[detective - 1]}.
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
              Detective, no peeking at the setup. Three statements are waiting. One is false.
            </p>
            <ActionButton
              className="mt-7"
              onClick={() => {
                setPhase('guess');
                tone(520, 0.06);
              }}
            >
              I am {names[detective - 1]} <ArrowRight size={15} aria-hidden="true" />
            </ActionButton>
          </div>
        ) : null}

        {phase === 'guess' ? (
          <div className="border border-white/15 bg-[#03060b] p-5 sm:p-7">
            <MonoLabel className="text-brand">Phase 02 / Spot the bluff</MonoLabel>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {names[detective - 1]}, tap the statement you think is the lie. No hints.
            </p>
            <div className="mt-6 space-y-3">
              {order.map((statementIndex, displayIndex) => (
                <button
                  key={statementIndex}
                  type="button"
                  onClick={() => submitGuess(statementIndex)}
                  className="group flex w-full items-start gap-4 border border-white/10 bg-black/40 p-4 text-left transition-colors hover:border-brand/60 hover:bg-brand/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-zinc-600">
                    0{displayIndex + 1}
                  </span>
                  <span className="flex-1 text-base leading-relaxed text-zinc-200">
                    {statements[statementIndex]}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-600 transition-colors group-hover:text-brand">
                    Lie?
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {phase === 'reveal' ? (
          <div
            className={`spark-pop border p-5 sm:p-7 ${
              caught ? 'border-amber-300/40 bg-amber-300/[0.05]' : 'border-brand/40 bg-brand/[0.05]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <MonoLabel className={caught ? 'text-amber-300' : 'text-brand'}>
                {caught ? 'Bluff caught' : 'Bluff successful'}
              </MonoLabel>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500">
                {caught ? `${names[detective - 1]} +1 win` : `${names[storyteller - 1]} got away`}
              </span>
            </div>
            <p className="mt-4 text-3xl font-black uppercase leading-tight">
              {caught ? 'Caught red-handed.' : 'Bought it completely.'}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {caught
                ? `The lie was #${(lieIndex ?? 0) + 1}. Now ask about a truth. The real story is usually better.`
                : `The lie was #${(lieIndex ?? 0) + 1}. ${names[storyteller - 1]} earns the story.`}
            </p>

            <div className="mt-5 space-y-2">
              {statements.map((statement, index) => (
                <div
                  key={index}
                  className={`flex items-start justify-between gap-4 border px-3 py-3 ${
                    index === lieIndex
                      ? 'border-rose-400/40 bg-rose-400/[0.08]'
                      : 'border-white/10 bg-black/30'
                  }`}
                >
                  <span className="text-sm leading-relaxed text-zinc-300">{statement}</span>
                  <span className="flex shrink-0 flex-col items-end gap-1 font-mono text-[9px] font-bold uppercase tracking-[0.16em]">
                    <span className={index === lieIndex ? 'text-rose-300' : 'text-emerald-300/70'}>
                      {index === lieIndex ? 'Lie' : 'Truth'}
                    </span>
                    {index === guess ? <span className="text-amber-300">Your guess</span> : null}
                  </span>
                </div>
              ))}
            </div>

            {followUp ? (
              <div className="mt-5 border-t border-white/10 pt-4">
                <MonoLabel>Follow-up worth asking</MonoLabel>
                <p className="mt-2 text-lg font-bold leading-snug text-zinc-100">
                  “Tell me the full story behind: {followUp}”
                </p>
              </div>
            ) : null}

            <ActionButton onClick={nextRound} className="mt-6">
              Swap roles and play again <Sparkles size={14} aria-hidden="true" />
            </ActionButton>
          </div>
        ) : null}
      </div>
    </div>
  );
}
