import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Download,
  ExternalLink,
  FileAudio,
  Heart,
  Music2,
  Pause,
  Play,
  Search,
  SkipBack,
  SkipForward,
  Sparkles,
  X,
} from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import {
  AUDIO_PACKS,
  BUILD_GUIDES,
  CATEGORY_FILTERS,
  DROID_FILTERS,
  DROID_SOUNDS,
  PACK_FILTERS,
  TOTAL_SOUNDS,
  type DroidSound,
  type SoundPackId,
} from './data/bb8Resources';
import bb8Portrait from 'little-droid/assets/bb8-portraits/bb8-cozy-portrait.svg';
import bb9ePortrait from 'little-droid/assets/bb9e-portraits/cozy.svg';
import './BB8Resources.css';

type DroidFilter = (typeof DROID_FILTERS)[number];
type CategoryFilter = (typeof CATEGORY_FILTERS)[number];
type PackFilter = 'all' | SoundPackId;

const DROID_STYLES: Record<DroidSound['droid'], string> = {
  'BB-8': 'border-amber-300/40 bg-amber-300/10 text-amber-200',
  'BB-9E': 'border-cyan-300/40 bg-cyan-300/10 text-cyan-200',
  Generated: 'border-white/15 bg-white/[0.04] text-zinc-400',
};

const WAVE_HEIGHTS = [22, 40, 30, 58, 78, 46, 64, 92, 70, 54, 38, 66, 88, 60, 44, 72, 96, 62, 48, 34, 56, 82, 58, 42, 68, 90, 52, 36, 60, 76, 48, 30];

const CATEGORY_COUNTS = CATEGORY_FILTERS.slice(1).map((category) => ({
  category: category as Exclude<CategoryFilter, 'All'>,
  count: DROID_SOUNDS.filter((sound) => sound.category === category).length,
}));

const DROID_COUNTS = DROID_FILTERS.slice(1).map((droid) => ({
  droid: droid as Exclude<DroidFilter, 'All'>,
  count: DROID_SOUNDS.filter((sound) => sound.droid === droid).length,
}));

const PACK_COUNTS = PACK_FILTERS.filter((pack) => pack.id !== 'all').map((pack) => ({
  id: pack.id,
  count: DROID_SOUNDS.filter((sound) => sound.pack === pack.id).length,
}));

const PACK_BY_ID = new Map(AUDIO_PACKS.map((pack) => [pack.id, pack]));

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0:00';
  const minutes = Math.floor(seconds / 60);
  const rest = Math.floor(seconds % 60);
  return `${minutes}:${String(rest).padStart(2, '0')}`;
}

function formatBytes(bytes: number) {
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`border px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
        active
          ? 'border-brand bg-brand text-white'
          : 'border-white/15 bg-white/[0.02] text-zinc-400 hover:border-white/40 hover:text-white'
      }`}
    >
      {children}
    </button>
  );
}

export default function BB8Resources() {
  const [droid, setDroid] = useState<DroidFilter>('All');
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [pack, setPack] = useState<PackFilter>('all');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(24);
  const [current, setCurrent] = useState<DroidSound | null>(null);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const query = search.trim().toLowerCase();

  const filtered = useMemo(() => {
    return DROID_SOUNDS.filter((sound) => {
      if (droid !== 'All' && sound.droid !== droid) return false;
      if (category !== 'All' && sound.category !== category) return false;
      if (pack !== 'all' && sound.pack !== pack) return false;
      if (!query) return true;
      return `${sound.label} ${sound.original} ${sound.droid} ${sound.category} ${PACK_BY_ID.get(sound.pack)?.shortTitle ?? ''}`
        .toLowerCase()
        .includes(query);
    });
  }, [category, droid, pack, query]);

  const shown = filtered.slice(0, visibleCount);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      audio?.pause();
    };
  }, []);

  function scrollToLibrary() {
    document.getElementById('library')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function scrollToPacks() {
    document.getElementById('packs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function playSound(sound: DroidSound) {
    const audio = audioRef.current;
    if (!audio) return;

    if (current?.id === sound.id) {
      if (audio.paused) {
        void audio.play();
      } else {
        audio.pause();
      }
      return;
    }

    audio.src = sound.file;
    audio.currentTime = 0;
    setCurrent(sound);
    setElapsed(0);
    setDuration(sound.duration);
    void audio.play().catch(() => setPlaying(false));
  }

  function playRelative(direction: -1 | 1) {
    if (!filtered.length) return;
    if (!current) {
      if (filtered[0]) playSound(filtered[0]);
      return;
    }
    const index = filtered.findIndex((sound) => sound.id === current.id);
    const next = filtered[(index + direction + filtered.length) % filtered.length];
    if (next) playSound(next);
  }

  function handleEnded() {
    setPlaying(false);
    if (!current) return;
    const index = filtered.findIndex((sound) => sound.id === current.id);
    const next = filtered[index + 1];
    if (next) playSound(next);
  }

  function closePlayer() {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
    setCurrent(null);
    setPlaying(false);
    setElapsed(0);
    setDuration(0);
  }

  function clearFilters() {
    setDroid('All');
    setCategory('All');
    setPack('all');
    setSearch('');
    setVisibleCount(24);
  }

  const filtersActive = droid !== 'All' || category !== 'All' || pack !== 'all' || query.length > 0;

  return (
    <div className="min-h-screen bg-black font-sans text-white selection:bg-brand selection:text-white">
      <Analytics />

      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <a
            href="/"
            className="group flex min-w-0 items-center gap-2 text-base font-bold uppercase tracking-tighter sm:text-lg"
          >
            <ArrowLeft size={15} className="shrink-0 text-zinc-600 transition-colors group-hover:text-brand" />
            <span className="truncate">
              JimWashkau<span className="text-brand">.com</span>
            </span>
          </a>
          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-500 lg:inline">
              BB-8 &amp; BB-9E Resources
            </span>
            <a
              href="#packs"
              className="inline-flex h-9 items-center gap-2 border border-white/15 px-3 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:border-accent hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Music2 size={13} aria-hidden="true" />
              <span className="hidden sm:inline">Audio packs</span>
              <span className="sm:hidden">Packs</span>
            </a>
            <a
              href="#guides"
              className="inline-flex h-9 items-center gap-2 border border-white/15 px-3 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:border-brand hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <BookOpen size={13} aria-hidden="true" />
              <span className="hidden sm:inline">Build guides</span>
              <span className="sm:hidden">Guides</span>
            </a>
          </div>
        </div>
      </header>

      <main className={current ? 'pb-32' : undefined}>
        <section className="relative overflow-hidden border-b border-white/10 pt-16">
          <div className="bb8-resource-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full border border-accent/15" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-8 top-36 h-56 w-56 rounded-full border border-brand/15" aria-hidden="true" />

          <div className="relative mx-auto grid max-w-7xl gap-12 px-6 pb-14 pt-14 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:pb-20 lg:pt-20">
            <div>
              <div className="inline-flex items-center gap-3 border border-accent/35 bg-accent/[0.07] px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-accent">
                <Music2 size={12} aria-hidden="true" />
                Fan resource vault / {AUDIO_PACKS.length} audio packs
              </div>
              <h1 className="mt-6 max-w-3xl text-[clamp(42px,9vw,76px)] font-black uppercase leading-[0.88] tracking-tight">
                A library
                <br />
                for little
                <br />
                <span className="text-brand">droids.</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                BB-8 and BB-9E sounds, build guides, and files to download, remix, and
                build with. {TOTAL_SOUNDS} clips across {AUDIO_PACKS.length} packs,
                plus ASCAS&apos;s life-size BB-8 Instructables guide.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={scrollToPacks}
                  className="inline-flex items-center justify-center gap-3 border border-accent bg-accent px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-black transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Music2 size={16} aria-hidden="true" />
                  Browse audio packs
                </button>
                <button
                  type="button"
                  onClick={scrollToLibrary}
                  className="inline-flex items-center justify-center gap-3 border border-white/20 px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-300 transition-colors hover:border-white hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  Browse {TOTAL_SOUNDS} sounds
                </button>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-zinc-600">
                <span>{TOTAL_SOUNDS} clips</span>
                <span className="text-accent/60">/</span>
                <span>{AUDIO_PACKS.length} packs</span>
                <span className="text-accent/60">/</span>
                <span>2 droids</span>
                <span className="text-accent/60">/</span>
                <span>MP3 previews</span>
              </div>
            </div>

            <div className="relative border border-white/15 bg-[#04070d]/95 shadow-[0_30px_80px_-30px_rgba(255,92,0,0.3)]">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-zinc-400">
                  Droid index
                </span>
                <span className="flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  Pack ready
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 p-4">
                <button
                  type="button"
                  onClick={() => {
                    setDroid('BB-8');
                    setCategory('All');
                    setPack('all');
                    setSearch('');
                    setVisibleCount(24);
                    scrollToLibrary();
                  }}
                  className="group overflow-hidden border border-amber-300/20 bg-amber-300/[0.03] text-left transition-colors hover:border-amber-300/60"
                >
                  <img src={bb8Portrait} alt="BB-8 portrait" className="w-full" />
                  <span className="flex items-center justify-between border-t border-white/10 px-3 py-2.5">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-amber-200">
                      BB-8
                    </span>
                    <span className="font-mono text-[9px] text-zinc-500">
                      {DROID_COUNTS.find((item) => item.droid === 'BB-8')?.count} clips
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDroid('BB-9E');
                    setCategory('All');
                    setPack('all');
                    setSearch('');
                    setVisibleCount(24);
                    scrollToLibrary();
                  }}
                  className="group overflow-hidden border border-cyan-300/20 bg-cyan-300/[0.03] text-left transition-colors hover:border-cyan-300/60"
                >
                  <img src={bb9ePortrait} alt="BB-9E portrait" className="w-full" />
                  <span className="flex items-center justify-between border-t border-white/10 px-3 py-2.5">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-cyan-200">
                      BB-9E
                    </span>
                    <span className="font-mono text-[9px] text-zinc-500">
                      {DROID_COUNTS.find((item) => item.droid === 'BB-9E')?.count} clips
                    </span>
                  </span>
                </button>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 px-4 py-3">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500">
                  {DROID_COUNTS.find((item) => item.droid === 'Generated')?.count} generated droid clips
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setDroid('Generated');
                    setCategory('All');
                    setPack('all');
                    setSearch('');
                    setVisibleCount(24);
                    scrollToLibrary();
                  }}
                  className="flex items-center gap-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-zinc-400 transition-colors hover:text-accent"
                >
                  Browse
                  <ArrowRight size={11} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="relative border-t border-white/10 bg-black/60">
            <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/10 md:grid-cols-4">
              {[
                { label: 'Audio clips', value: String(TOTAL_SOUNDS), detail: 'Every file indexed' },
                { label: 'Audio packs', value: String(AUDIO_PACKS.length).padStart(2, '0'), detail: 'Battlefront + Jen + ASCAS' },
                { label: 'Build guides', value: String(BUILD_GUIDES.length).padStart(2, '0'), detail: 'Saved Instructables PDF' },
                { label: 'Preview format', value: 'MP3', detail: 'All browser ready' },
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

        <section id="packs" className="scroll-mt-20 border-b border-white/10 py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-accent">
                  The downloads
                </p>
                <h2 className="mt-4 text-4xl font-black uppercase leading-none tracking-tight md:text-6xl">
                  {AUDIO_PACKS.length} audio packs
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-zinc-400">
                Three audio sources, one library. Grab the download packs or preview every
                clip below before you download.
              </p>
            </div>

            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {AUDIO_PACKS.map((pack) => (
                <article key={pack.id} className="flex flex-col border border-white/15 bg-[#04070d]">
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                      Pack {pack.number}
                    </span>
                    <span className="truncate font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
                      {pack.source}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-2xl font-black uppercase leading-none tracking-tight xl:text-3xl">
                      {pack.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-zinc-400">{pack.description}</p>

                    <div className="mt-6 grid grid-cols-3 gap-px border border-white/10 bg-white/10">
                      {[
                        [String(pack.clips), 'clips'],
                        [String(pack.wavFiles), pack.formats.includes('WAV') ? 'WAV files' : 'files'],
                        [formatBytes(pack.fileSize), 'download'],
                      ].map(([value, label]) => (
                        <div key={label} className="bg-[#04070d] px-3 py-3">
                          <p className="text-lg font-black tracking-tight text-white">{value}</p>
                          <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-zinc-600">
                            {label}
                          </p>
                        </div>
                      ))}
                    </div>
                    <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-600">
                      {pack.formats}
                    </p>
                    {pack.credit ? (
                      <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-cyan-300/80">
                        Shared with thanks to {pack.credit}
                      </p>
                    ) : null}

                    <div className="mt-auto flex flex-col gap-2 pt-6">
                      <a
                        href={pack.file}
                        download={pack.fileName}
                        className="inline-flex items-center justify-center gap-2 border border-accent bg-accent px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-black transition-colors hover:bg-white"
                      >
                        <Download size={13} aria-hidden="true" />
                        Download pack
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setPack(pack.id);
                          setDroid('All');
                          setCategory('All');
                          setSearch('');
                          setVisibleCount(24);
                          scrollToLibrary();
                        }}
                        className="inline-flex items-center justify-center gap-2 border border-white/15 px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:border-white hover:text-white"
                      >
                        Preview pack
                        <ArrowRight size={12} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-4 grid border border-white/15 bg-[#04070d] lg:grid-cols-[1.08fr_0.92fr]">
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-400">
                    What&apos;s inside
                  </p>
                  <FileAudio size={18} className="text-accent" aria-hidden="true" />
                </div>
                <div className="mt-6 flex h-14 items-end gap-1" aria-hidden="true">
                  {WAVE_HEIGHTS.map((height, index) => (
                    <span
                      key={index}
                      className="flex-1 bg-accent/60"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
                <div className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                  {CATEGORY_COUNTS.map(({ category: name, count }) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => {
                        setCategory(name);
                        setDroid('All');
                        setPack('all');
                        setSearch('');
                        setVisibleCount(24);
                        scrollToLibrary();
                      }}
                      className="group flex w-full items-center gap-2 border-b border-white/10 pb-2 text-left transition-colors hover:border-accent/40"
                    >
                      <span className="w-16 shrink-0 font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-zinc-400 sm:w-20">
                        {name}
                      </span>
                      <span className="h-1 flex-1 bg-white/10">
                        <span
                          className="block h-1 bg-accent/70 transition-all group-hover:bg-accent"
                          style={{ width: `${(count / TOTAL_SOUNDS) * 100}%` }}
                        />
                      </span>
                      <span className="w-5 text-right font-mono text-[9px] text-zinc-500">{count}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 p-6 sm:p-8 lg:border-l lg:border-t-0">
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-amber-300">
                  About these packs
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  Pack 01 is fan-made audio exported from the Frostbite engine in{' '}
                  <span className="text-zinc-200">Star Wars Battlefront II</span>. Pack 02 is
                  Jen&apos;s BB-9E SFX v001. Pack 03 is ASCAS&apos;s BB-8 voice set from the
                  life-size droid project.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-500">
                  Star Wars, Battlefront, BB-8, and BB-9E are trademarks of Lucasfilm Ltd. and
                  Electronic Arts / DICE. This is an unofficial fan resource, not affiliated with
                  or endorsed by them. Check the rights that apply before publishing or selling
                  work that uses these files.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="guides" className="scroll-mt-20 border-b border-white/10 bg-[#03060b] py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-accent">
                  Build references
                </p>
                <h2 className="mt-4 text-4xl font-black uppercase leading-none tracking-tight md:text-6xl">
                  Build guides
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-zinc-400">
                Saved build docs for future reference — download the PDF locally so the guide
                stays available even if the original page moves.
              </p>
            </div>

            <div className="mt-8 grid gap-4">
              {BUILD_GUIDES.map((guide) => (
                <article
                  key={guide.id}
                  className="grid border border-white/15 bg-[#04070d] lg:grid-cols-[1.2fr_0.8fr]"
                >
                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                        Guide {guide.number}
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
                        {guide.source}
                      </span>
                    </div>
                    <h3 className="mt-4 text-3xl font-black uppercase leading-none tracking-tight md:text-4xl">
                      {guide.title}
                    </h3>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400">
                      {guide.description}
                    </p>
                    {guide.credit ? (
                      <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-cyan-300/80">
                        Shared with thanks to {guide.credit}
                      </p>
                    ) : null}
                    <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                      <a
                        href={guide.file}
                        download={guide.fileName}
                        className="inline-flex items-center justify-center gap-2 border border-accent bg-accent px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-black transition-colors hover:bg-white"
                      >
                        <Download size={13} aria-hidden="true" />
                        Download {guide.format}
                      </a>
                      {guide.externalUrl ? (
                        <a
                          href={guide.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 border border-white/15 px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:border-white hover:text-white"
                        >
                          Open on Instructables
                          <ExternalLink size={12} aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                  <div className="border-t border-white/10 p-6 sm:p-8 lg:border-l lg:border-t-0">
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                        Guide details
                      </p>
                      <BookOpen size={16} className="text-accent" aria-hidden="true" />
                    </div>
                    <div className="mt-4 divide-y divide-white/10 border-y border-white/10">
                      {[
                        ['Steps', String(guide.steps)],
                        ['Format', guide.format],
                        ['Size', formatBytes(guide.fileSize)],
                        ['Credit', guide.credit ?? '—'],
                      ].map(([label, value]) => (
                        <div key={label} className="flex items-center justify-between gap-4 py-3">
                          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
                            {label}
                          </span>
                          <span className="text-right text-xs font-bold text-zinc-300">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="library" className="scroll-mt-20 border-b border-white/10 bg-[#03060b] py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-accent">
                  Sound library
                </p>
                <h2 className="mt-4 text-4xl font-black uppercase leading-none tracking-tight md:text-6xl">
                  Browse the sounds
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-zinc-400">
                Audition every clip in the browser. Filter by pack, droid, or action, or search
                the original file names. Download the ZIPs for the untouched WAVs.
              </p>
            </div>

            <div className="mt-8 border border-white/15 bg-zinc-950 p-4 sm:p-5">
              <label className="flex items-center gap-3 border border-white/10 bg-black px-3 py-2.5">
                <Search size={15} className="shrink-0 text-zinc-500" aria-hidden="true" />
                <input
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setVisibleCount(24);
                  }}
                  type="search"
                  placeholder="Search clips or original file names..."
                  className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-zinc-600 focus:outline-none"
                  aria-label="Search sounds"
                />
                {search ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSearch('');
                      setVisibleCount(24);
                    }}
                    className="flex h-7 w-7 shrink-0 items-center justify-center border border-white/10 text-zinc-500 transition-colors hover:border-white/30 hover:text-white"
                    aria-label="Clear sound search"
                  >
                    <X size={12} />
                  </button>
                ) : null}
              </label>

              <div className="mt-4 flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="w-16 shrink-0 font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-zinc-600">
                    Pack
                  </span>
                  {PACK_FILTERS.map((option) => (
                    <FilterChip
                      key={option.id}
                      active={pack === option.id}
                      onClick={() => {
                        setPack(option.id);
                        setVisibleCount(24);
                      }}
                    >
                      {option.label}
                      {option.id !== 'all'
                        ? ` ${PACK_COUNTS.find((item) => item.id === option.id)?.count ?? ''}`
                        : ''}
                    </FilterChip>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="w-16 shrink-0 font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-zinc-600">
                    Droid
                  </span>
                  {DROID_FILTERS.map((option) => (
                    <FilterChip key={option} active={droid === option} onClick={() => {
                        setDroid(option);
                        setVisibleCount(24);
                      }}>
                      {option}
                      {option !== 'All'
                        ? ` ${DROID_COUNTS.find((item) => item.droid === option)?.count ?? ''}`
                        : ''}
                    </FilterChip>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="w-16 shrink-0 font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-zinc-600">
                    Type
                  </span>
                  {CATEGORY_FILTERS.map((option) => (
                    <FilterChip
                      key={option}
                      active={category === option}
                      onClick={() => {
                        setCategory(option);
                        setVisibleCount(24);
                      }}
                    >
                      {option}
                    </FilterChip>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500">
                  Showing {shown.length} of {filtered.length} clips
                  {filtersActive ? ' · filtered' : ''}
                </p>
                <div className="flex items-center gap-2">
                  {filtersActive ? (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="border border-white/10 px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-zinc-500 transition-colors hover:border-white/30 hover:text-white"
                    >
                      Clear filters
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => filtered[0] && playSound(filtered[0])}
                    disabled={filtered.length === 0}
                    className="inline-flex items-center gap-2 border border-accent/40 bg-accent/10 px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-accent transition-colors hover:bg-accent hover:text-black disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Play size={11} aria-hidden="true" />
                    Play all
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-4 border border-white/10 bg-black">
              {shown.length === 0 ? (
                <div className="px-5 py-16 text-center">
                  <p className="text-lg font-black uppercase">No sounds match that.</p>
                  <p className="mt-2 text-sm text-zinc-500">
                    Try a shorter search, or clear the filters and browse everything.
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-5 border border-white/15 px-4 py-2.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:border-brand hover:text-brand"
                  >
                    Clear filters
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-white/[0.07]">
                  {shown.map((sound) => {
                    const isCurrent = current?.id === sound.id;
                    const isPlaying = isCurrent && playing;
                    return (
                      <div
                        key={sound.id}
                        className={`group flex items-center gap-3 px-3 py-2.5 transition-colors sm:px-4 ${
                          isCurrent ? 'bg-accent/[0.06]' : 'hover:bg-white/[0.025]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => playSound(sound)}
                          className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-colors ${
                            isCurrent
                              ? 'border-accent bg-accent text-black'
                              : 'border-white/15 text-zinc-300 hover:border-accent hover:text-accent'
                          }`}
                          aria-label={`${isPlaying ? 'Pause' : 'Play'} ${sound.label} (${sound.droid})`}
                        >
                          {isPlaying ? <Pause size={13} /> : <Play size={13} />}
                        </button>

                        <button
                          type="button"
                          onClick={() => playSound(sound)}
                          className="flex min-w-0 flex-1 items-center gap-3 text-left"
                        >
                          <span
                            className={`inline shrink-0 border px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase tracking-[0.1em] sm:px-2 sm:py-1 sm:tracking-[0.12em] ${DROID_STYLES[sound.droid]}`}
                          >
                            {sound.droid}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-bold text-zinc-100">
                              {sound.label}
                            </span>
                            <span
                              className="mt-0.5 hidden truncate font-mono text-[8px] uppercase tracking-[0.08em] text-zinc-600 sm:block"
                              title={sound.original}
                            >
                              {sound.original}
                            </span>
                          </span>
                        </button>

                        <span className="hidden w-16 shrink-0 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-600 md:block">
                          {sound.category}
                        </span>
                        <span className="w-10 shrink-0 text-right font-mono text-[9px] tabular-nums text-zinc-500">
                          {formatTime(sound.duration)}
                        </span>
                        <a
                          href={sound.file}
                          download={`${sound.id}.mp3`}
                          className="flex h-8 w-8 shrink-0 items-center justify-center text-zinc-600 transition-colors hover:text-accent"
                          aria-label={`Download ${sound.label} as MP3`}
                          title="Download MP3 preview"
                        >
                          <Download size={13} />
                        </a>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {visibleCount < filtered.length ? (
              <div className="mt-4 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((value) => value + 24)}
                  className="border border-white/15 px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-300 transition-colors hover:border-accent hover:text-accent"
                >
                  Load 24 more
                </button>
              </div>
            ) : null}

            <p className="mt-4 flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.14em] text-zinc-600">
              <Sparkles size={11} className="text-accent/70" aria-hidden="true" />
              Battlefront and Jen packs ship WAV originals. ASCAS clips are MP3 in both the
              preview library and the download zip.
            </p>
          </div>
        </section>

        <section id="more" className="scroll-mt-20 py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-8 border border-white/15 bg-[#04070d] p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-10">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-accent">
                  More resources
                </p>
                <h2 className="mt-4 text-3xl font-black uppercase leading-none tracking-tight md:text-5xl">
                  The vault is growing.
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                  This page is built to hold every BB-8 and BB-9E resource: models, textures,
                  project files, audio, build guides, and anything else worth sharing. Audio
                  packs and the ASCAS Instructables guide are live. More droid material will
                  land here over time.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="mailto:contact@jimwashkau.com?subject=BB-8%20resource%20idea"
                    className="inline-flex items-center gap-2 border border-white/15 px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:border-accent hover:text-accent"
                  >
                    Suggest a resource
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                  <a
                    href="/bb8"
                    className="inline-flex items-center gap-2 border border-white/15 px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:border-brand hover:text-brand"
                  >
                    Visit BB-8
                    <ArrowRight size={12} aria-hidden="true" />
                  </a>
                  <a
                    href="/bb9"
                    className="inline-flex items-center gap-2 border border-white/15 px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:border-cyan-300 hover:text-cyan-300"
                  >
                    Visit BB-9E
                    <ArrowRight size={12} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="border border-white/10 bg-black/50 p-5">
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                  In the vault now
                </p>
                <div className="mt-4 divide-y divide-white/10 border-y border-white/10">
                  {[
                    ['Audio packs', `${AUDIO_PACKS.length} packs · ${TOTAL_SOUNDS} clips`],
                    ['Build guides', `${BUILD_GUIDES.length} PDF · ASCAS Instructables`],
                    ['Next up', 'Models, textures, and project files'],
                    ['Attribution', 'Fan-made · not affiliated'],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between gap-4 py-3">
                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
                        {label}
                      </span>
                      <span className="text-right text-xs font-bold text-zinc-300">{value}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.14em] text-zinc-600">
                  <Heart size={11} className="text-accent/70" aria-hidden="true" />
                  Built for the little droid fans
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-white/10 py-10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
            <p className="text-center font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-zinc-600 md:text-left">
              BB-8 &amp; BB-9E Resources / A JimWashkau.com fan project
              <br />
              Unofficial. Not affiliated with Lucasfilm, EA, or DICE.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-500">
              <a href="/" className="transition-colors hover:text-brand">Home</a>
              <a href="/bb8" className="transition-colors hover:text-brand">BB-8</a>
              <a href="/bb9" className="transition-colors hover:text-brand">BB-9E</a>
              <a href="/apps" className="transition-colors hover:text-brand">Apps</a>
              <a href="#packs" className="transition-colors hover:text-accent">
                Audio packs
              </a>
              <a href="#guides" className="transition-colors hover:text-accent">
                Build guides
              </a>
            </div>
          </div>
        </footer>
      </main>

      <audio
        ref={audioRef}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => setElapsed(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => {
          if (Number.isFinite(event.currentTarget.duration)) {
            setDuration(event.currentTarget.duration);
          }
        }}
        onEnded={handleEnded}
      />

      {current ? (
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-accent/30 bg-black/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
            <button
              type="button"
              onClick={() => playSound(current)}
              className="flex h-10 w-10 shrink-0 items-center justify-center border border-accent bg-accent text-black transition-colors hover:bg-white"
              aria-label={playing ? 'Pause current sound' : 'Play current sound'}
            >
              {playing ? <Pause size={15} /> : <Play size={15} />}
            </button>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span
                  className={`hidden border px-1.5 py-0.5 font-mono text-[7px] font-bold uppercase tracking-[0.1em] sm:inline ${DROID_STYLES[current.droid]}`}
                >
                  {current.droid}
                </span>
                <span className="truncate text-xs font-bold text-zinc-100 sm:text-sm">
                  {current.label}
                </span>
              </div>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="w-8 shrink-0 font-mono text-[8px] tabular-nums text-zinc-500">
                  {formatTime(elapsed)}
                </span>
                <input
                  type="range"
                  min={0}
                  max={duration || current.duration}
                  step={0.01}
                  value={Math.min(elapsed, duration || current.duration)}
                  onChange={(event) => {
                    const value = Number(event.target.value);
                    setElapsed(value);
                    if (audioRef.current) audioRef.current.currentTime = value;
                  }}
                  className="bb8-range min-w-0 flex-1"
                  aria-label="Seek current sound"
                />
                <span className="w-8 shrink-0 text-right font-mono text-[8px] tabular-nums text-zinc-500">
                  {formatTime(duration || current.duration)}
                </span>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => playRelative(-1)}
                className="hidden h-8 w-8 items-center justify-center text-zinc-500 transition-colors hover:text-white sm:flex"
                aria-label="Previous sound"
              >
                <SkipBack size={14} />
              </button>
              <button
                type="button"
                onClick={() => playRelative(1)}
                className="hidden h-8 w-8 items-center justify-center text-zinc-500 transition-colors hover:text-white sm:flex"
                aria-label="Next sound"
              >
                <SkipForward size={14} />
              </button>
              <a
                href={current.file}
                download={`${current.id}.mp3`}
                className="flex h-8 w-8 items-center justify-center text-zinc-500 transition-colors hover:text-accent"
                aria-label="Download current sound"
              >
                <Download size={14} />
              </a>
              <button
                type="button"
                onClick={closePlayer}
                className="flex h-8 w-8 items-center justify-center text-zinc-500 transition-colors hover:text-white"
                aria-label="Close audio player"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
