import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleDot,
  Crown,
  Drama,
  Hash,
  Heart,
  MessageCircle,
  RotateCcw,
  Split,
  Trophy,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import type { LucideIcon } from 'lucide-react';
import { GAMES, ICEBREAKERS, type GameKey, type PlayerIndex } from './sparkPlay/data';
import ConnectFour from './sparkPlay/ConnectFour';
import TicTacToe from './sparkPlay/TicTacToe';
import Checkers from './sparkPlay/Checkers';
import NeverHaveIEver from './sparkPlay/NeverHaveIEver';
import WouldYouRather from './sparkPlay/WouldYouRather';
import TwoTruthsAndALie from './sparkPlay/TwoTruths';
import './sparkPlay/SparkPlay.css';

type View = 'lobby' | GameKey;

interface Session {
  names: [string, string];
  wins: [number, number];
  chemistry: number;
  sound: boolean;
}

interface Result {
  winner: PlayerIndex;
  game: string;
  prompt: string;
}

const STORAGE_KEY = 'spark-play-session-v1';

const GAME_ICONS: Record<GameKey, LucideIcon> = {
  connect4: CircleDot,
  tictactoe: Hash,
  checkers: Crown,
  nhie: MessageCircle,
  wyr: Split,
  ttal: Drama,
};

const GAME_ACCENTS: Record<GameKey, { text: string; border: string; bg: string }> = {
  connect4: { text: 'text-rose-400', border: 'border-rose-400/25', bg: 'bg-rose-400/[0.06]' },
  tictactoe: { text: 'text-brand', border: 'border-brand/25', bg: 'bg-brand/[0.06]' },
  checkers: { text: 'text-amber-300', border: 'border-amber-300/25', bg: 'bg-amber-300/[0.06]' },
  nhie: { text: 'text-emerald-300', border: 'border-emerald-300/25', bg: 'bg-emerald-300/[0.06]' },
  wyr: { text: 'text-orange-300', border: 'border-orange-300/25', bg: 'bg-orange-300/[0.06]' },
  ttal: { text: 'text-cyan-300', border: 'border-cyan-300/25', bg: 'bg-cyan-300/[0.06]' },
};

function defaultSession(): Session {
  return { names: ['', ''], wins: [0, 0], chemistry: 20, sound: true };
}

function loadSession(): Session {
  if (typeof window === 'undefined') return defaultSession();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultSession();
    const parsed = JSON.parse(raw) as Partial<Session>;
    const names = Array.isArray(parsed.names) ? parsed.names : ['', ''];
    const wins = Array.isArray(parsed.wins) ? parsed.wins : [0, 0];
    return {
      names: [String(names[0] ?? ''), String(names[1] ?? '')],
      wins: [Number(wins[0]) || 0, Number(wins[1]) || 0],
      chemistry: Math.min(100, Math.max(0, Number(parsed.chemistry) || 20)),
      sound: parsed.sound !== false,
    };
  } catch {
    return defaultSession();
  }
}

function chemistryLabel(chemistry: number) {
  if (chemistry >= 85) return 'Off the charts';
  if (chemistry >= 60) return 'Good signal';
  if (chemistry >= 35) return 'Warming up';
  return 'Cold open';
}

export default function SparkPlay() {
  const [initial] = useState<Session>(loadSession);
  const [view, setView] = useState<View>('lobby');
  const [names, setNames] = useState<[string, string]>(initial.names);
  const [wins, setWins] = useState<[number, number]>(initial.wins);
  const [chemistry, setChemistry] = useState(initial.chemistry);
  const [soundOn, setSoundOn] = useState(initial.sound);
  const [result, setResult] = useState<Result | null>(null);
  const [promptIndex, setPromptIndex] = useState(0);
  const [gameRound, setGameRound] = useState(0);
  const audioRef = useRef<AudioContext | null>(null);

  const displayNames: [string, string] = [
    names[0].trim() || 'Player One',
    names[1].trim() || 'Player Two',
  ];

  const tone = useCallback(
    (frequency = 523, duration = 0.08) => {
      if (!soundOn) return;
      try {
        const AudioCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtor) return;
        const context = audioRef.current ?? new AudioCtor();
        audioRef.current = context;
        if (context.state === 'suspended') void context.resume();

        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001, context.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.09, context.currentTime + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + duration);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start();
        oscillator.stop(context.currentTime + duration + 0.02);
      } catch {
        // Sound is optional; never block the game.
      }
    },
    [soundOn],
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ names, wins, chemistry, sound: soundOn }),
      );
    } catch {
      // Private browsing can block storage.
    }
  }, [names, wins, chemistry, soundOn]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  useEffect(() => {
    if (!result) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setResult(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [result]);

  const handleWin = useCallback(
    (winner: PlayerIndex) => {
      const game = GAMES.find((item) => item.key === view);
      if (!game) return;
      setWins((current) => {
        const next: [number, number] = [current[0], current[1]];
        next[winner - 1] += 1;
        return next;
      });
      setChemistry((value) => Math.min(100, value + 15));
      setResult({
        winner,
        game: `${game.kicker} · ${game.title}`,
        prompt: ICEBREAKERS[Math.floor(Math.random() * ICEBREAKERS.length)],
      });
      tone(880, 0.25);
    },
    [tone, view],
  );

  const handleSpark = useCallback((points: number) => {
    setChemistry((value) => Math.min(100, value + points));
  }, []);

  function resetSession() {
    setNames(['', '']);
    setWins([0, 0]);
    setChemistry(20);
    setResult(null);
    setView('lobby');
  }

  function scrollToArcade() {
    document.getElementById('arcade')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderGame() {
    const props = {
      names: displayNames,
      tone,
      onWin: handleWin,
      onSpark: handleSpark,
    };
    switch (view) {
      case 'connect4':
        return <ConnectFour {...props} />;
      case 'tictactoe':
        return <TicTacToe {...props} />;
      case 'checkers':
        return <Checkers {...props} />;
      case 'nhie':
        return <NeverHaveIEver {...props} />;
      case 'wyr':
        return <WouldYouRather {...props} />;
      case 'ttal':
        return <TwoTruthsAndALie {...props} />;
      default:
        return null;
    }
  }

  return (
    <div className="spark-page min-h-screen bg-black font-sans text-white selection:bg-brand selection:text-white">
      <Analytics />

      <header
        className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/85 backdrop-blur-md"
        inert={result !== null}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <a href="/" className="group flex items-center gap-2 text-base font-bold uppercase tracking-tighter sm:text-lg">
            <ArrowLeft size={15} className="text-zinc-600 transition-colors group-hover:text-brand" />
            JimWashkau<span className="text-brand">.com</span>
          </a>
          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-zinc-500 sm:inline">
              Spark &amp; Play / 06 games
            </span>
            <button
              type="button"
              onClick={() => {
                setSoundOn((value) => !value);
                tone(600, 0.06);
              }}
              className="flex h-9 w-9 items-center justify-center border border-white/15 text-zinc-400 transition-colors hover:border-brand hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              aria-label={soundOn ? 'Mute sound' : 'Turn sound on'}
              title={soundOn ? 'Mute sound' : 'Turn sound on'}
            >
              {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
            </button>
          </div>
        </div>
      </header>

      {view === 'lobby' ? (
        <main inert={result !== null}>
          <section className="relative overflow-hidden border-b border-white/10 pt-16">
            <div className="spark-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full border border-brand/15" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-10 top-28 h-56 w-56 rounded-full border border-rose-400/10" aria-hidden="true" />

            <div className="relative mx-auto grid max-w-7xl gap-12 px-6 pb-14 pt-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:pb-20 lg:pt-20">
              <div>
                <div className="inline-flex items-center gap-3 border border-rose-400/30 bg-rose-400/[0.06] px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-rose-300">
                  <Heart size={12} aria-hidden="true" />
                  Social protocol / Date night
                </div>
                <h1 className="mt-6 max-w-3xl text-[clamp(38px,11vw,52px)] font-black uppercase leading-[0.86] tracking-tight sm:text-7xl lg:text-[86px]">
                  Break the ice.
                  <br />
                  <span className="text-brand">Keep the</span>
                  <br />
                  spark.
                </h1>
                <p className="mt-7 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                  A date-night arcade for women who would rather play than interview. Six games and
                  quizzes, built for two people sharing one screen.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={scrollToArcade}
                    className="inline-flex items-center justify-center gap-3 border border-brand bg-brand px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.18em] transition-colors hover:bg-white hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Enter the arcade
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      document.getElementById('rules')?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="inline-flex items-center justify-center gap-3 border border-white/20 px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-300 transition-colors hover:border-white hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    House rules
                  </button>
                </div>
                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-zinc-600">
                  <span>02 players</span>
                  <span className="text-brand/60">/</span>
                  <span>Pass &amp; play</span>
                  <span className="text-brand/60">/</span>
                  <span>No accounts</span>
                </div>
              </div>

              <div className="relative border border-white/15 bg-[#04070d]/95 shadow-[0_30px_80px_-30px_rgba(0,102,204,0.35)]">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-zinc-400">
                    Session config
                  </span>
                  <span className="flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    Ready
                  </span>
                </div>
                <div className="p-5">
                  <div className="space-y-4">
                    {([0, 1] as const).map((index) => (
                      <label key={index} className="block">
                        <span className="font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-zinc-500">
                          Player 0{index + 1}
                        </span>
                        <input
                          value={names[index]}
                          onChange={(event) => {
                            const next: [string, string] = [names[0], names[1]];
                            next[index] = event.target.value.slice(0, 24);
                            setNames(next);
                          }}
                          maxLength={24}
                          placeholder={index === 0 ? 'Her name' : 'Your name'}
                          className="mt-2 w-full border border-white/15 bg-black px-3 py-3 text-base font-bold text-white placeholder:font-normal placeholder:text-zinc-600 focus:border-brand focus:outline-none"
                          aria-label={`Player ${index + 1} name`}
                        />
                      </label>
                    ))}
                  </div>

                  <div className="mt-5 border border-white/10 bg-black/50 p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                        Chemistry
                      </span>
                      <span className="font-mono text-[10px] font-bold text-brand">
                        {chemistry}%
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full bg-white/10">
                      <div
                        className="h-full bg-gradient-to-r from-rose-500 via-orange-400 to-brand transition-all duration-500"
                        style={{ width: `${chemistry}%` }}
                      />
                    </div>
                    <div className="mt-2 flex justify-between font-mono text-[8px] uppercase tracking-[0.16em] text-zinc-600">
                      <span>{chemistryLabel(chemistry)}</span>
                      <span>Every round counts</span>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-px bg-white/10">
                    {[
                      ['Mode', 'Pass & play'],
                      ['Players', 'Two'],
                      ['Games', 'Six'],
                      ['Setup', 'None'],
                    ].map(([label, value]) => (
                      <div key={label} className="bg-[#04070d] px-3 py-2.5">
                        <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-zinc-600">{label}</p>
                        <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-zinc-200">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={scrollToArcade}
                    className="mt-4 flex w-full items-center justify-between border border-white/15 px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-brand hover:bg-brand"
                  >
                    Choose a game
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
                <div className="border-t border-white/10 px-4 py-2.5 font-mono text-[8px] uppercase tracking-[0.16em] text-zinc-600">
                  Progress saves on this device
                </div>
              </div>
            </div>

            <div className="relative border-t border-white/10 bg-black/60">
              <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/10 md:grid-cols-4">
                {[
                  { label: 'Chemistry', value: `${chemistry}%`, detail: chemistryLabel(chemistry) },
                  { label: 'Rounds won', value: String(wins[0] + wins[1]), detail: 'All six games' },
                  { label: displayNames[0], value: String(wins[0]), detail: 'Wins' },
                  { label: displayNames[1], value: String(wins[1]), detail: 'Wins' },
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

          <section id="arcade" className="relative scroll-mt-20 border-b border-white/10 py-20 md:py-28">
            <div className="mx-auto max-w-7xl px-6">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-brand">
                    Select a game
                  </p>
                  <h2 className="mt-4 text-4xl font-black uppercase leading-none tracking-tight md:text-6xl">
                    The arcade
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-zinc-400">
                  Warm up, go deep, or get competitive. Every round ends with a question worth
                  answering, so the conversation keeps moving after the game does.
                </p>
              </div>

              <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {GAMES.map((game) => {
                  const Icon = GAME_ICONS[game.key];
                  const accent = GAME_ACCENTS[game.key];
                  return (
                    <button
                      key={game.key}
                      type="button"
                      onClick={() => {
                        setResult(null);
                        setView(game.key);
                        tone(520, 0.06);
                      }}
                      className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden border border-white/10 bg-[#05080d] p-6 text-left transition-all duration-300 hover:border-brand/50 hover:bg-[#070c14] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                    >
                      <span className="absolute right-5 top-5 font-mono text-[10px] font-bold tracking-[0.2em] text-zinc-700 transition-colors group-hover:text-brand">
                        {game.number}
                      </span>
                      <div>
                        <div className={`flex h-12 w-12 items-center justify-center border ${accent.border} ${accent.bg}`}>
                          <Icon size={22} className={accent.text} aria-hidden="true" />
                        </div>
                        <p className="mt-6 font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-zinc-500">
                          {game.kicker}
                        </p>
                        <h3 className="mt-2 text-2xl font-black uppercase leading-tight tracking-tight transition-colors group-hover:text-brand">
                          {game.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-zinc-400">{game.description}</p>
                      </div>
                      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                        <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-zinc-600">
                          {game.tags.map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>
                        <span className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-400 transition-colors group-hover:text-brand">
                          Play
                          <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          <section id="rules" className="scroll-mt-20 border-b border-white/10 bg-[#03060b] py-20 md:py-24">
            <div className="mx-auto max-w-7xl px-6">
              <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-brand">
                    House rules
                  </p>
                  <h2 className="mt-4 max-w-sm text-4xl font-black uppercase leading-none tracking-tight md:text-5xl">
                    Low stakes. High signal.
                  </h2>
                  <p className="mt-5 max-w-sm text-sm leading-relaxed text-zinc-400">
                    The point is not the score. It is finding out whether the conversation gets
                    easier as the night goes on.
                  </p>
                </div>
                <div className="grid gap-px bg-white/10 sm:grid-cols-3">
                  {[
                    ['01', 'Pass the screen', 'One phone, two people. The person who is not playing looks away.'],
                    ['02', 'Answer honestly', 'Embellish tastefully. Skip anything that does not feel good.'],
                    ['03', 'End on a question', 'Every win unlocks a prompt. Read it out loud before the next round.'],
                  ].map(([number, title, body]) => (
                    <div key={number} className="bg-[#03060b] p-6">
                      <p className="font-mono text-[10px] font-bold tracking-[0.22em] text-brand">{number}</p>
                      <h3 className="mt-5 text-lg font-black uppercase leading-tight">{title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-500">{body}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12 flex flex-col items-start justify-between gap-4 border border-rose-400/20 bg-rose-400/[0.04] px-5 py-4 sm:flex-row sm:items-center">
                <p className="max-w-2xl text-sm leading-relaxed text-zinc-300">
                  <span className="font-bold text-rose-300">Consent is the only rule that matters.</span>{' '}
                  Pass on any card or question that does not feel right. A good date does not need a
                  scoreboard.
                </p>
                <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500">
                  <Heart size={12} className="text-rose-400" aria-hidden="true" />
                  Built for two women
                </span>
              </div>
            </div>
          </section>

          <footer className="py-10">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
              <p className="text-center font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-zinc-600 md:text-left">
                Spark &amp; Play / A JimWashkau.com experiment
                <br />
                Best played with the phone face-down between rounds.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-500">
                <a href="/" className="transition-colors hover:text-brand">Home</a>
                <a href="/apps" className="transition-colors hover:text-brand">Apps</a>
                <button type="button" onClick={resetSession} className="transition-colors hover:text-brand">
                  Reset session
                </button>
              </div>
            </div>
          </footer>
        </main>
      ) : (
        <main className="min-h-screen pb-20 pt-24" inert={result !== null}>
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <button
              type="button"
              onClick={() => {
                setResult(null);
                setView('lobby');
              }}
              className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-500 transition-colors hover:text-brand"
            >
              <ArrowLeft size={13} aria-hidden="true" />
              Back to the arcade
            </button>

            <div className="mt-5 border border-white/10 bg-[#04070d] p-4 sm:p-6 md:p-8">
              <div key={`${view}-${gameRound}`}>{renderGame()}</div>
            </div>

            <div className="mt-5 flex flex-col gap-4 border border-white/10 bg-zinc-950 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-brand">
                  Date prompt {String(promptIndex + 1).padStart(2, '0')}
                </p>
                <p className="mt-1 text-base font-bold leading-snug text-zinc-100">
                  {ICEBREAKERS[promptIndex]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPromptIndex((value) => (value + 1) % ICEBREAKERS.length)}
                className="inline-flex shrink-0 items-center justify-center gap-2 border border-white/15 px-4 py-2.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-zinc-300 transition-colors hover:border-brand hover:text-brand"
              >
                <RotateCcw size={12} aria-hidden="true" />
                Shuffle prompt
              </button>
            </div>

            <div className="mt-5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-600">
              <span className="flex items-center gap-2">
                <Users size={11} aria-hidden="true" />
                {displayNames[0]} vs {displayNames[1]}
              </span>
              <span className="flex items-center gap-2">
                <Trophy size={11} aria-hidden="true" />
                {wins[0]} - {wins[1]}
              </span>
            </div>
          </div>
        </main>
      )}

      {result ? (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center overflow-hidden bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="spark-result-title"
        >
          {Array.from({ length: 20 }, (_, index) => (
            <span
              key={index}
              className="spark-confetti-piece"
              style={
                {
                  left: `${(index * 37 + 7) % 100}%`,
                  animationDelay: `${((index % 7) - 7) * 0.35}s`,
                  animationDuration: `${2.4 + (index % 5) * 0.3}s`,
                  backgroundColor: ['#f43f5e', '#0066cc', '#fbbf24', '#34d399', '#ffffff'][index % 5],
                } as CSSProperties
              }
              aria-hidden="true"
            />
          ))}
          <div className="relative z-10 w-full max-w-md border border-amber-300/40 bg-[#070a10] p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setResult(null)}
              autoFocus
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-white/10 text-zinc-500 transition-colors hover:border-white/30 hover:text-white"
              aria-label="Close result"
            >
              <X size={14} />
            </button>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-amber-300">
              Round complete
            </p>
            <h2 id="spark-result-title" className="mt-4 text-4xl font-black uppercase leading-none tracking-tight">
              {displayNames[result.winner - 1]} wins.
            </h2>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
              {result.game}
            </p>
            <div className="mt-5 flex items-center gap-2 border border-brand/30 bg-brand/[0.08] px-3 py-2">
              <Check size={14} className="text-brand" aria-hidden="true" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-brand">
                Chemistry +15 · {chemistry}%
              </span>
            </div>
            <div className="mt-5 border border-white/10 bg-black/50 p-4">
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                Now ask this
              </p>
              <p className="mt-2 text-base font-bold leading-snug text-white">“{result.prompt}”</p>
            </div>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  setGameRound((value) => value + 1);
                  setResult(null);
                }}
                className="border border-brand bg-brand px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-black"
              >
                Rematch
              </button>
              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  setView('lobby');
                }}
                className="border border-white/20 px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:border-white hover:text-white"
              >
                Back to arcade
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
