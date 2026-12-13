import { useMemo, useState, type FormEvent } from 'react';
import { Check, Lock, Plus, Sparkles } from 'lucide-react';
import type { PlayerIndex } from './data';
import {
  NHIE_CARDS,
  NHIE_CATEGORIES,
  type NhieCard,
  type NhieCategory,
} from './data';
import { ActionButton, Chip, GameHeader, PlayerTag, type GameProps } from './GameUI';

type Votes = { 1: boolean | null; 2: boolean | null };

const emptyVotes: Votes = { 1: null, 2: null };

export default function NeverHaveIEver({ names, tone, onSpark }: GameProps) {
  const [cards, setCards] = useState<NhieCard[]>(NHIE_CARDS);
  const [category, setCategory] = useState<NhieCategory>('all');
  const [index, setIndex] = useState(0);
  const [votes, setVotes] = useState<Votes>(emptyVotes);
  const [confessions, setConfessions] = useState<[number, number]>([0, 0]);
  const [custom, setCustom] = useState('');

  const deck = useMemo(
    () => (category === 'all' ? cards : cards.filter((card) => card.cat === category)),
    [cards, category],
  );
  const card = deck[index % deck.length];
  const bothVoted = votes[1] !== null && votes[2] !== null;
  const match = bothVoted && votes[1] === votes[2];

  function changeCategory(next: NhieCategory) {
    setCategory(next);
    setIndex(0);
    setVotes(emptyVotes);
    tone(460, 0.05);
  }

  function vote(player: PlayerIndex, hasDone: boolean) {
    if (votes[player] !== null) return;
    const nextVotes = { ...votes, [player]: hasDone };
    setVotes(nextVotes);
    tone(hasDone ? 620 : 400, 0.08);

    if (hasDone) {
      setConfessions((current) => {
        const next: [number, number] = [...current];
        next[player - 1] += 1;
        return next;
      });
    }

    if (nextVotes[1] !== null && nextVotes[2] !== null) {
      onSpark(nextVotes[1] === nextVotes[2] ? 10 : 6);
      if (nextVotes[1] === nextVotes[2]) tone(820, 0.3);
    }
  }

  function nextCard() {
    setIndex((value) => (value + 1) % deck.length);
    setVotes(emptyVotes);
    tone(520, 0.05);
  }

  function addCustom(event: FormEvent) {
    event.preventDefault();
    const text = custom.trim();
    if (!text) return;
    const formatted = text.startsWith('...') ? text : `...${text.replace(/^\.+/, '')}`;
    setCards((current) => [{ cat: 'flirty', label: 'Custom', text: formatted }, ...current]);
    setCategory('all');
    setIndex(0);
    setVotes(emptyVotes);
    setCustom('');
    tone(660, 0.1);
  }

  return (
    <div>
      <GameHeader
        number="04"
        kicker="Never Have I Ever"
        title="Confession Deck"
        onReset={() => {
          setIndex(0);
          setVotes(emptyVotes);
          setConfessions([0, 0]);
        }}
        status={`${confessions[0]} · ${confessions[1]} confessions`}
      />

      <div className="mt-5 flex flex-wrap gap-2">
        {NHIE_CATEGORIES.map((item) => (
          <Chip key={item.key} active={category === item.key} onClick={() => changeCategory(item.key)}>
            {item.label}
          </Chip>
        ))}
      </div>

      <div className="mx-auto mt-6 max-w-2xl">
        <div className="relative overflow-hidden border border-rose-400/25 bg-[#0b0810] p-5 sm:p-8">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-rose-400/70 to-transparent" />
          <div className="flex items-center justify-between gap-4">
            <span className="border border-rose-400/30 bg-rose-400/10 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-rose-200">
              {card.label}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
              Card {(index % deck.length) + 1} / {deck.length}
            </span>
          </div>

          <div className="py-9 text-center sm:py-12">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-rose-300/70">
              Never have I ever
            </p>
            <p className="mt-4 text-balance text-2xl font-black uppercase leading-tight tracking-tight sm:text-4xl">
              {card.text}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {([1, 2] as PlayerIndex[]).map((player) => {
              const choice = votes[player];
              return (
                <div key={player} className="border border-white/10 bg-black/50 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <PlayerTag player={player} name={names[player - 1]} />
                    <span className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
                      {choice === null ? (
                        'Waiting'
                      ) : (
                        <>
                          <Lock size={9} />
                          Locked
                        </>
                      )}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {[true, false].map((hasDone) => {
                      const selected = choice === hasDone;
                      return (
                        <button
                          key={String(hasDone)}
                          type="button"
                          onClick={() => vote(player, hasDone)}
                          disabled={choice !== null || bothVoted}
                          className={`min-h-11 border px-2 py-2.5 font-mono text-[10px] font-bold uppercase leading-tight tracking-[0.08em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:cursor-not-allowed ${
                            selected
                              ? hasDone
                                ? 'border-rose-300 bg-rose-500 text-white'
                                : 'border-emerald-300 bg-emerald-600 text-white'
                              : 'border-white/15 bg-white/[0.03] text-zinc-300 hover:border-white/40'
                          }`}
                        >
                          {selected && <Check size={11} className="mr-1 inline" aria-hidden="true" />}
                          {hasDone ? 'I have' : 'Never'}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {bothVoted ? (
            <div
              className={`spark-pop mt-4 border p-4 text-center ${
                match
                  ? 'border-amber-300/40 bg-amber-300/[0.08]'
                  : 'border-brand/40 bg-brand/[0.08]'
              }`}
              role="status"
            >
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-amber-300">
                {match ? 'Same answer +10 chemistry' : 'Different answers +6 chemistry'}
              </p>
              <p className="mt-2 text-lg font-black uppercase leading-tight">
                {match
                  ? votes[1]
                    ? 'Both guilty. Story time.'
                    : 'Both innocent. Suspiciously wholesome.'
                  : `${names[(votes[1] ? 1 : 2) - 1]} has some explaining to do.`}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {match
                  ? 'Compare notes right now. The details are the fun part.'
                  : 'Ask for the story. No skipping the good part.'}
              </p>
            </div>
          ) : (
            <p className="mt-4 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-600">
              Both answers stay hidden until you are both in
            </p>
          )}
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <ActionButton onClick={nextCard} disabled={!bothVoted}>
            Next card <Sparkles size={14} aria-hidden="true" />
          </ActionButton>
          <form onSubmit={addCustom} className="flex flex-1 items-center gap-2">
            <input
              value={custom}
              onChange={(event) => setCustom(event.target.value)}
              maxLength={120}
              placeholder="Write your own confession..."
              className="min-w-0 flex-1 border border-white/15 bg-black px-3 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-brand focus:outline-none"
              aria-label="Custom never have I ever prompt"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-2 border border-white/15 px-3 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-300 transition-colors hover:border-brand hover:text-brand"
            >
              <Plus size={14} aria-hidden="true" />
              Add
            </button>
          </form>
        </div>

        <p className="mt-4 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-600">
          A confession counter is not a compatibility score
        </p>
      </div>
    </div>
  );
}
