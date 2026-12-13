import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  ChevronRight,
  Compass,
  Drama,
  Eye,
  Flame,
  Heart,
  LifeBuoy,
  MessageCircle,
  Search,
  Shuffle,
  Sparkles,
  Split,
  X,
} from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import type { LucideIcon } from 'lucide-react';
import {
  DATE_IDEAS,
  DECKS,
  TOTAL_PROMPTS,
  type Deck,
  type DeckAccent,
} from './sparkPlay/decks';
import DeckReader from './sparkPlay/DeckReader';
import './sparkPlay/SparkPlay.css';

const SAVED_KEY = 'spark-play-saved-v1';

const DECK_ICONS: Record<string, LucideIcon> = {
  openers: MessageCircle,
  'this-or-that': Split,
  'would-you-rather': Shuffle,
  'never-have-i-ever': Flame,
  'two-truths': Drama,
  'deep-end': Compass,
  'green-flags': Eye,
  'silence-savers': LifeBuoy,
};

const ACCENTS: Record<DeckAccent, { text: string; border: string; bg: string }> = {
  rose: { text: 'text-rose-400', border: 'border-rose-400/25', bg: 'bg-rose-400/[0.06]' },
  brand: { text: 'text-brand', border: 'border-brand/25', bg: 'bg-brand/[0.06]' },
  amber: { text: 'text-amber-300', border: 'border-amber-300/25', bg: 'bg-amber-300/[0.06]' },
  emerald: { text: 'text-emerald-300', border: 'border-emerald-300/25', bg: 'bg-emerald-300/[0.06]' },
  cyan: { text: 'text-cyan-300', border: 'border-cyan-300/25', bg: 'bg-cyan-300/[0.06]' },
  orange: { text: 'text-orange-300', border: 'border-orange-300/25', bg: 'bg-orange-300/[0.06]' },
};

function isValidKey(key: string) {
  const [deckId, indexRaw] = key.split(':');
  const deck = DECKS.find((item) => item.id === deckId);
  const index = Number(indexRaw);
  return Boolean(deck) && Number.isInteger(index) && index >= 0 && index < (deck?.cards.length ?? 0);
}

function loadSaved(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(SAVED_KEY) ?? '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === 'string' && isValidKey(item));
  } catch {
    return [];
  }
}

export default function SparkPlay() {
  const [active, setActive] = useState<{ deck: Deck; index: number } | null>(null);
  const [saved, setSaved] = useState<string[]>(loadSaved);
  const [savedOpen, setSavedOpen] = useState(false);
  const [search, setSearch] = useState('');

  const query = search.trim().toLowerCase();

  const results = useMemo(() => {
    if (!query) return [];
    const matches: { deck: Deck; index: number }[] = [];
    for (const deck of DECKS) {
      deck.cards.forEach((card, index) => {
        const haystack = [
          card.prompt,
          card.note ?? '',
          ...card.followUps,
          ...(card.options ?? []),
          deck.title,
          deck.kicker,
        ]
          .join(' ')
          .toLowerCase();
        if (haystack.includes(query)) matches.push({ deck, index });
      });
    }
    return matches;
  }, [query]);

  const savedCards = useMemo(
    () =>
      saved
        .map((key) => {
          const [deckId, indexRaw] = key.split(':');
          const deck = DECKS.find((item) => item.id === deckId);
          const index = Number(indexRaw);
          if (!deck || !deck.cards[index]) return null;
          return { key, deck, index };
        })
        .filter((item): item is { key: string; deck: Deck; index: number } => Boolean(item)),
    [saved],
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
    } catch {
      // Private browsing can block storage.
    }
  }, [saved]);

  useEffect(() => {
    document.body.style.overflow = active || savedOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [active, savedOpen]);

  const activeKey = active ? `${active.deck.id}:${active.index}` : '';

  function openDeck(deck: Deck, index = 0) {
    setActive({ deck, index });
    setSavedOpen(false);
  }

  function surprise() {
    const deck = DECKS[Math.floor(Math.random() * DECKS.length)];
    openDeck(deck, Math.floor(Math.random() * deck.cards.length));
  }

  function toggleSaved(key: string) {
    setSaved((current) =>
      current.includes(key) ? current.filter((item) => item !== key) : [key, ...current],
    );
  }

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const sample = DECKS[0];
  const sampleCard = sample.cards[0];

  return (
    <div className="spark-page min-h-screen bg-black font-sans text-white selection:bg-brand selection:text-white">
      <Analytics />

      <header
        className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/85 backdrop-blur-md"
        inert={Boolean(active || savedOpen)}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <a
            href="/"
            className="group flex shrink-0 items-center gap-2 text-base font-bold uppercase tracking-tighter sm:text-lg"
          >
            <ArrowLeft size={15} className="text-zinc-600 transition-colors group-hover:text-brand" />
            JimWashkau<span className="text-brand">.com</span>
          </a>
          <div className="flex items-center gap-2">
            <span className="hidden font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-zinc-500 lg:inline">
              The Date Book / One phone
            </span>
            <button
              type="button"
              onClick={surprise}
              className="inline-flex h-9 items-center gap-2 border border-white/15 px-3 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-zinc-400 transition-colors hover:border-brand hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <Shuffle size={13} aria-hidden="true" />
              <span className="hidden sm:inline">Surprise me</span>
            </button>
            <button
              type="button"
              onClick={() => setSavedOpen(true)}
              className="inline-flex h-9 items-center gap-2 border border-white/15 px-3 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-zinc-400 transition-colors hover:border-amber-300/60 hover:text-amber-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              aria-label={`Open saved prompts (${saved.length})`}
            >
              <Bookmark size={13} aria-hidden="true" />
              <span className="tabular-nums">{saved.length}</span>
            </button>
          </div>
        </div>
      </header>

      <main inert={Boolean(active || savedOpen)}>
        <section className="relative overflow-hidden border-b border-white/10 pt-16">
          <div className="spark-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full border border-brand/15"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-10 top-28 h-56 w-56 rounded-full border border-rose-400/10"
            aria-hidden="true"
          />

          <div className="relative mx-auto grid max-w-7xl gap-12 px-6 pb-14 pt-14 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:pb-20 lg:pt-20">
            <div>
              <div className="inline-flex items-center gap-3 border border-rose-400/30 bg-rose-400/[0.06] px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-rose-300">
                <Heart size={12} aria-hidden="true" />
                Pocket field guide / Dates with women
              </div>
              <h1 className="mt-6 max-w-3xl text-[clamp(38px,9vw,64px)] font-black uppercase leading-[0.9] tracking-tight">
                Less interview.
                <br />
                <span className="text-brand">More conversation.</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                A pocket reference for the guy holding the phone. Eight decks of questions,
                games, and guided follow-ups for dating women. Open one, ask one, and let the
                conversation do the work.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => scrollTo('decks')}
                  className="inline-flex items-center justify-center gap-3 border border-brand bg-brand px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Open the decks
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo('how')}
                  className="inline-flex items-center justify-center gap-3 border border-white/20 px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-300 transition-colors hover:border-white hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  How to use it
                </button>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-zinc-600">
                <span>{DECKS.length} decks</span>
                <span className="text-brand/60">/</span>
                <span>{TOTAL_PROMPTS} prompts</span>
                <span className="text-brand/60">/</span>
                <span>One person</span>
                <span className="text-brand/60">/</span>
                <span>No pass-the-phone</span>
              </div>
            </div>

            <div className="relative border border-white/15 bg-[#04070d]/95 shadow-[0_30px_80px_-30px_rgba(0,102,204,0.35)]">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-zinc-400">
                  Card preview
                </span>
                <span className="flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-brand">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  {sample.kicker}
                </span>
              </div>
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="border border-rose-400/30 bg-rose-400/10 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-rose-200">
                    Ask her
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-600">
                    01 / {String(sample.cards.length).padStart(2, '0')}
                  </span>
                </div>
                <p className="mt-6 text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl">
                  {sampleCard.prompt}
                </p>
                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                    Keep it going
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {sampleCard.followUps.map((followUp, index) => (
                      <li key={followUp} className="flex gap-3 text-sm leading-relaxed text-zinc-300">
                        <span className="font-mono text-[9px] font-bold text-brand">0{index + 1}</span>
                        {followUp}
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => openDeck(sample)}
                  className="mt-6 flex w-full items-center justify-between border border-white/15 px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-brand hover:bg-brand"
                >
                  Open this deck
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
              <div className="border-t border-white/10 px-4 py-2.5 font-mono text-[8px] uppercase tracking-[0.16em] text-zinc-600">
                Ask one. Then put the phone face-down.
              </div>
            </div>
          </div>

          <div className="relative border-t border-white/10 bg-black/60">
            <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/10 md:grid-cols-4">
              {[
                { label: 'Decks', value: String(DECKS.length).padStart(2, '0'), detail: 'Pick one, not all' },
                { label: 'Prompts', value: String(TOTAL_PROMPTS), detail: 'Every one has follow-ups' },
                { label: 'Players', value: '01', detail: 'You, holding the phone' },
                { label: 'Accounts', value: '00', detail: 'No sign-up, no score' },
              ].map((stat) => (
                <div key={stat.label} className="px-4 py-4 sm:px-6">
                  <p className="truncate font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                    {stat.label}
                  </p>
                  <p className="mt-1.5 text-xl font-black tracking-tight sm:text-2xl">{stat.value}</p>
                  <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-zinc-600">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="decks" className="relative scroll-mt-20 border-b border-white/10 py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-brand">
                  The reference
                </p>
                <h2 className="mt-4 text-4xl font-black uppercase leading-none tracking-tight md:text-6xl">
                  Eight decks
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-zinc-400">
                Choose the energy you want, not the whole library. Warm up with openers, get
                playful with choices, then go deeper when the night earns it.
              </p>
            </div>

            <div className="mt-8 border border-white/15 bg-zinc-950">
              <label className="flex items-center gap-3 px-4 py-3">
                <Search size={16} className="shrink-0 text-zinc-500" aria-hidden="true" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  type="search"
                  placeholder="Search every prompt, follow-up, and deck..."
                  className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-zinc-600 focus:outline-none sm:text-base"
                  aria-label="Search prompts"
                />
                {search ? (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    className="flex h-7 w-7 shrink-0 items-center justify-center border border-white/10 text-zinc-500 transition-colors hover:border-white/30 hover:text-white"
                    aria-label="Clear search"
                  >
                    <X size={12} />
                  </button>
                ) : (
                  <span className="hidden shrink-0 font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-600 sm:block">
                    {TOTAL_PROMPTS} prompts indexed
                  </span>
                )}
              </label>
            </div>

            {query ? (
              <div className="mt-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                    {results.length} {results.length === 1 ? 'result' : 'results'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-zinc-500 transition-colors hover:text-brand"
                  >
                    Clear
                  </button>
                </div>
                {results.length === 0 ? (
                  <div className="mt-8 border border-white/10 bg-zinc-950 px-5 py-10 text-center">
                    <p className="text-lg font-black uppercase">No prompt matches that.</p>
                    <p className="mt-2 text-sm text-zinc-400">
                      Try a shorter phrase, or clear the search and pick a deck.
                    </p>
                  </div>
                ) : (
                  <div className="mt-2 divide-y divide-white/10">
                    {results.map(({ deck, index }) => (
                      <button
                        key={`${deck.id}-${index}`}
                        type="button"
                        onClick={() => openDeck(deck, index)}
                        className="group flex w-full items-center gap-4 py-4 text-left transition-colors hover:bg-white/[0.03]"
                      >
                        <span className="w-8 shrink-0 font-mono text-[10px] font-bold text-zinc-600">
                          {deck.number}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-brand">
                            {deck.title}
                          </span>
                          <span className="mt-1 block truncate text-sm font-bold text-zinc-100 sm:text-base">
                            {deck.cards[index].prompt}
                          </span>
                        </span>
                        <ChevronRight
                          size={15}
                          className="shrink-0 text-zinc-600 transition-colors group-hover:text-brand"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {DECKS.map((deck) => {
                  const Icon = DECK_ICONS[deck.id] ?? MessageCircle;
                  const accent = ACCENTS[deck.accent];
                  return (
                    <button
                      key={deck.id}
                      type="button"
                      onClick={() => openDeck(deck)}
                      className="group relative flex min-h-[230px] flex-col justify-between overflow-hidden border border-white/10 bg-[#05080d] p-5 text-left transition-all duration-300 hover:border-brand/50 hover:bg-[#070c14] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                    >
                      <span className="absolute right-4 top-4 font-mono text-[10px] font-bold tracking-[0.2em] text-zinc-700 transition-colors group-hover:text-brand">
                        {deck.number}
                      </span>
                      <div>
                        <div className={`flex h-11 w-11 items-center justify-center border ${accent.border} ${accent.bg}`}>
                          <Icon size={20} className={accent.text} aria-hidden="true" />
                        </div>
                        <p className="mt-5 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                          {deck.kicker}
                        </p>
                        <h3 className="mt-1.5 text-xl font-black uppercase leading-tight tracking-tight transition-colors group-hover:text-brand">
                          {deck.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-zinc-400">{deck.description}</p>
                      </div>
                      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3">
                        <span className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-zinc-600">
                          {deck.cards.length} cards
                        </span>
                        <span className="flex items-center gap-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-zinc-400 transition-colors group-hover:text-brand">
                          Open
                          <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="mt-8 flex flex-col items-start justify-between gap-4 border border-white/10 bg-zinc-950 px-5 py-4 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-brand">
                  Can't decide
                </p>
                <p className="mt-1 text-sm text-zinc-300">Deal one random prompt from all eight decks.</p>
              </div>
              <button
                type="button"
                onClick={surprise}
                className="inline-flex items-center gap-2 border border-white/15 px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-300 transition-colors hover:border-brand hover:text-brand"
              >
                <Shuffle size={13} aria-hidden="true" />
                Surprise me
              </button>
            </div>
          </div>
        </section>

        <section id="how" className="scroll-mt-20 border-b border-white/10 bg-[#03060b] py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr]">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-brand">
                  Field instructions
                </p>
                <h2 className="mt-4 max-w-sm text-4xl font-black uppercase leading-none tracking-tight md:text-5xl">
                  One question at a time.
                </h2>
                <p className="mt-5 max-w-sm text-sm leading-relaxed text-zinc-400">
                  The deck is a starting point, not a script. Use one card, listen longer than
                  you talk, and let her answer decide where you go next.
                </p>
              </div>
              <div className="grid gap-px bg-white/10 sm:grid-cols-3">
                {[
                  ['01', 'Pick one deck', 'Match the energy of the moment, not the whole library.'],
                  ['02', 'Ask one card', 'Read it once, then put the phone face-down.'],
                  ['03', 'Follow the thread', 'Two good follow-ups beat ten new questions.'],
                ].map(([number, title, body]) => (
                  <div key={number} className="bg-[#03060b] p-6">
                    <p className="font-mono text-[10px] font-bold tracking-[0.22em] text-brand">{number}</p>
                    <h3 className="mt-5 text-lg font-black uppercase leading-tight">{title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-500">{body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 grid gap-4 lg:grid-cols-2">
              <div className="border border-white/10 bg-black p-5 sm:p-7">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-brand">
                    The follow-up formula
                  </p>
                  <Sparkles size={16} className="text-brand" aria-hidden="true" />
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {[
                    ['Reflect', 'Repeat back the interesting part.'],
                    ['Share', 'Answer it yourself, briefly.'],
                    ['Ask again', 'Go one layer deeper.'],
                  ].map(([title, body]) => (
                    <div key={title} className="border border-white/10 bg-white/[0.02] p-3">
                      <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-zinc-300">
                        {title}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-500">{body}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 border-l-2 border-brand bg-brand/[0.05] px-4 py-3">
                  <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-zinc-500">
                    She says
                  </p>
                  <p className="mt-1.5 text-sm italic leading-relaxed text-zinc-300">
                    “I moved here for a job I wasn’t sure about.”
                  </p>
                  <p className="mt-3 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-brand">
                    You say
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-100">
                    “That’s a big leap. I did something similar when I moved for work. What made
                    you stay?”
                  </p>
                </div>
              </div>

              <div className="border border-white/10 bg-black p-5 sm:p-7">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-rose-300">
                  Don't do this
                </p>
                <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
                  {[
                    ['Rapid-fire questions', 'It turns a date into an interview. Ask, then listen.'],
                    ['Performing instead of sharing', 'Answer honestly. You are not auditioning.'],
                    ['Using the phone as a shield', 'Look at her, not the screen, while she answers.'],
                    ['Pushing past a hesitation', 'If she is not into a question, drop it and move on.'],
                  ].map(([title, body]) => (
                    <li key={title} className="flex gap-3 py-3.5">
                      <X size={14} className="mt-0.5 shrink-0 text-rose-400/70" aria-hidden="true" />
                      <span>
                        <span className="block text-sm font-bold text-zinc-200">{title}</span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-zinc-500">{body}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="notes" className="scroll-mt-20 border-b border-white/10 py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-brand">
                  Field notes
                </p>
                <h2 className="mt-4 text-4xl font-black uppercase leading-none tracking-tight md:text-5xl">
                  Before and after the ask
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-zinc-400">
                The questions matter. The conditions around them matter more.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {DATE_IDEAS.map((idea) => (
                <div key={idea.title} className="border border-white/10 bg-zinc-950 p-5">
                  <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-brand">
                    {idea.label}
                  </p>
                  <h3 className="mt-4 text-xl font-black uppercase leading-tight">{idea.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-500">{idea.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <div className="border border-rose-400/20 bg-rose-400/[0.04] p-5 sm:p-6">
                <div className="flex items-center gap-2">
                  <Heart size={14} className="text-rose-300" aria-hidden="true" />
                  <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-rose-300">
                    Read the room
                  </p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  If she is not into a question, drop it. Enthusiasm is the whole game. A date is
                  not a checklist, and no prompt is worth making someone uncomfortable.
                </p>
              </div>
              <div className="border border-white/10 bg-zinc-950 p-5 sm:p-6">
                <div className="flex items-center gap-2">
                  <Eye size={14} className="text-brand" aria-hidden="true" />
                  <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-brand">
                    Phone etiquette
                  </p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  Ask, then put the phone face-down. The page is a prompt, not a script. If you
                  keep looking at it, you are not on a date with her anymore.
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer className="py-10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
            <p className="text-center font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-zinc-600 md:text-left">
              The Date Book / A JimWashkau.com experiment
              <br />
              Built for one person, one phone, and one good conversation.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-500">
              <a href="/" className="transition-colors hover:text-brand">Home</a>
              <a href="/apps" className="transition-colors hover:text-brand">Apps</a>
              <button type="button" onClick={() => setSavedOpen(true)} className="transition-colors hover:text-brand">
                Saved {saved.length > 0 ? `(${saved.length})` : ''}
              </button>
            </div>
          </div>
        </footer>
      </main>

      {active ? (
        <DeckReader
          deck={active.deck}
          index={active.index}
          onIndex={(index) => setActive({ deck: active.deck, index })}
          onClose={() => setActive(null)}
          saved={saved.includes(activeKey)}
          onToggleSave={() => toggleSaved(activeKey)}
        />
      ) : null}

      {savedOpen ? (
        <div
          className="fixed inset-0 z-[75] overflow-y-auto bg-black/95 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="saved-title"
        >
          <div className="mx-auto min-h-full max-w-3xl px-4 py-6 sm:px-6 sm:py-10">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.24em] text-amber-300">
                  Pocket reference
                </p>
                <h2 id="saved-title" className="mt-2 text-3xl font-black uppercase leading-none tracking-tight">
                  Saved prompts
                </h2>
                <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500">
                  {savedCards.length} saved on this device
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSavedOpen(false)}
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 text-zinc-300 transition-colors hover:border-brand hover:text-brand"
                aria-label="Close saved prompts"
                autoFocus
              >
                <X size={16} />
              </button>
            </div>

            {savedCards.length === 0 ? (
              <div className="mt-16 flex flex-col items-center border border-white/10 bg-zinc-950 px-6 py-14 text-center">
                <Bookmark size={28} className="text-zinc-600" aria-hidden="true" />
                <p className="mt-5 text-xl font-black uppercase">Nothing saved yet.</p>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-500">
                  Open a deck and tap Save on any prompt you want to come back to. Saved prompts
                  stay on this phone.
                </p>
                <button
                  type="button"
                  onClick={() => setSavedOpen(false)}
                  className="mt-6 border border-white/15 px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:border-brand hover:text-brand"
                >
                  Back to the decks
                </button>
              </div>
            ) : (
              <div className="mt-4 divide-y divide-white/10">
                {savedCards.map(({ key, deck, index }) => (
                  <div key={key} className="flex items-stretch gap-2 py-2">
                    <button
                      type="button"
                      onClick={() => openDeck(deck, index)}
                      className="group flex min-w-0 flex-1 items-start gap-4 py-3 text-left"
                    >
                      <span className="w-8 shrink-0 pt-0.5 font-mono text-[10px] font-bold text-zinc-600">
                        {deck.number}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-amber-300">
                          {deck.title} / {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="mt-1 block text-sm font-bold leading-snug text-zinc-100 sm:text-base">
                          {deck.cards[index].prompt}
                        </span>
                      </span>
                      <ChevronRight
                        size={15}
                        className="mt-1 shrink-0 text-zinc-600 transition-colors group-hover:text-brand"
                        aria-hidden="true"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleSaved(key)}
                      className="flex w-10 shrink-0 items-center justify-center text-zinc-600 transition-colors hover:text-rose-300"
                      aria-label={`Remove saved prompt: ${deck.cards[index].prompt}`}
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
