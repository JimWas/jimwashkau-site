import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Pause, Play, Radio as RadioIcon, RotateCw, SkipForward, Volume2 } from 'lucide-react';
import { getRadioPosition, radioAudioBase, radioTracks } from './data/radioSchedule';
import { radioUpdates } from './data/radioUpdates';

function time(value: number) {
  return `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, '0')}`;
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(`${date}T12:00:00`));
}

export default function Radio() {
  const audio = useRef<HTMLAudioElement>(null);
  const playing = useRef(false);
  const clockOffset = useRef(0);
  const loadedIndex = useRef(-1);
  const personalPosition = useRef<{ index: number; offset: number } | null>(null);
  const [personal, setPersonal] = useState(false);
  const [position, setPosition] = useState(() => getRadioPosition(Date.now()));
  const [status, setStatus] = useState('Ready');
  const [error, setError] = useState('');
  const [listening, setListening] = useState(false);
  const [volume, setVolume] = useState(0.7);

  function currentPosition() {
    const local = personalPosition.current;
    if (!local) return getRadioPosition(Date.now() + clockOffset.current);
    const player = audio.current;
    if (player && loadedIndex.current === local.index && player.readyState >= 1) {
      local.offset = player.currentTime;
    }
    return { ...local };
  }

  function synchronize(force = false) {
    const current = currentPosition();
    setPosition(current);
    const player = audio.current;
    if (!player || !playing.current) return;
    if (loadedIndex.current !== current.index || force) {
      loadedIndex.current = current.index;
      setStatus('Connecting');
      player.src = radioAudioBase + radioTracks[current.index].file;
      player.load();
    } else if (!personalPosition.current && player.readyState >= 1 && Math.abs(player.currentTime - current.offset) > 3) {
      player.currentTime = current.offset;
    }
  }

  useEffect(() => {
    let disposed = false;
    async function updateClock() {
      const started = Date.now();
      try {
        const response = await fetch('/api/radio-time', { cache: 'no-store' });
        if (!response.ok) return;
        const result: { now: number } = await response.json();
        if (!disposed && Number.isFinite(result.now)) clockOffset.current = result.now - (started + Date.now()) / 2;
      } catch { /* Local previews use the device clock. */ }
    }
    void updateClock();
    const tick = window.setInterval(() => synchronize(), 1000);
    const clock = window.setInterval(() => void updateClock(), 60000);
    const resume = () => { if (!document.hidden) { void updateClock(); synchronize(); } };
    document.addEventListener('visibilitychange', resume);
    return () => {
      disposed = true;
      window.clearInterval(tick);
      window.clearInterval(clock);
      document.removeEventListener('visibilitychange', resume);
    };
  }, []);

  async function startAudio() {
    const player = audio.current;
    if (!player || !playing.current) return;
    const current = personalPosition.current
      ? { ...personalPosition.current }
      : getRadioPosition(Date.now() + clockOffset.current);
    if (current.index !== loadedIndex.current) { synchronize(); return; }
    player.currentTime = current.offset;
    try {
      await player.play();
    } catch (failure) {
      if (failure instanceof DOMException && failure.name === 'AbortError') return;
      if (playing.current && loadedIndex.current === current.index) { setError('Playback could not start. Press Play to try again.'); stop(); }
    }
  }

  function stop() {
    currentPosition();
    playing.current = false;
    audio.current?.pause();
    setListening(false);
    setStatus('Paused');
  }

  function tuneIn() {
    currentPosition();
    setError('');
    playing.current = true;
    setListening(true);
    synchronize(true);
    // Begin playback within the click gesture for mobile browsers.
    void audio.current?.play().catch(() => {});
  }

  function skip() {
    const current = currentPosition();
    personalPosition.current = { index: (current.index + 1) % radioTracks.length, offset: 0 };
    loadedIndex.current = -1;
    setPersonal(true);
    tuneIn();
  }

  function backToLive() {
    personalPosition.current = null;
    setPersonal(false);
    tuneIn();
  }

  const track = radioTracks[position.index];
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <header className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 min-h-20 flex items-center justify-between gap-4">
          <a href="/" className="text-xl font-bold uppercase">JimWashkau<span className="text-brand">.com</span></a>
          <a href="/" className="flex items-center gap-2 text-sm"><ArrowLeft size={16} /> Home</a>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-6 py-16 md:py-24">
        <div className="flex items-center gap-3 text-brand text-sm font-bold uppercase"><RadioIcon size={20} /> Original music, around the clock</div>
        <h1 className="text-5xl md:text-7xl font-bold mt-6 mb-10">JimWashkau Radio</h1>
        <section className="border-y border-white/15 py-10" aria-label="Radio player">
          <div className="flex items-center gap-2 text-sm text-emerald-400"><span className="w-2 h-2 rounded-full bg-emerald-400" /> {personal ? 'Your playlist' : 'Now on the station'}</div>
          <div className="flex items-center gap-6 mt-5">
            <img src="/radio-cover.jpg" alt="Artwork from Jim Washkau's original recordings" className="w-24 h-24 md:w-36 md:h-36 object-cover shrink-0 rounded" />
            <div className="min-w-0"><h2 className="text-2xl md:text-4xl font-bold break-words">{track.title.replaceAll('_', ' ')}</h2><p className="text-white/50 mt-2">Jim Washkau</p></div>
          </div>
          <div className="h-1 bg-white/10 mt-8 overflow-hidden"><div className="h-full bg-brand" style={{ width: `${position.offset / track.duration * 100}%` }} /></div>
          <div className="flex justify-between text-xs text-white/50 mt-2 tabular-nums"><span>{time(position.offset)}</span><span>{time(track.duration)}</span></div>
          <div className="flex flex-wrap items-center gap-6 mt-8">
            <button onClick={listening ? stop : tuneIn} aria-label={listening ? 'Pause radio' : 'Play radio'} title={listening ? 'Pause radio' : 'Play radio'} className="w-16 h-16 shrink-0 rounded-full bg-brand flex items-center justify-center hover:brightness-110">{listening ? <Pause size={26} /> : <Play size={26} />}</button>
            <button onClick={skip} aria-label="Skip song" title="Skip song" className="w-12 h-12 shrink-0 flex items-center justify-center border border-white/20 hover:border-brand hover:text-brand"><SkipForward size={24} /></button>
            {personal && <button onClick={backToLive} className="inline-flex items-center gap-2 text-sm text-emerald-400 hover:text-white"><RadioIcon size={18} /> Back to Live</button>}
            <span className="text-sm text-white/60" role="status">{status}</span>
            <label className="flex items-center gap-3 ml-auto"><Volume2 size={20} /><span className="sr-only">Volume</span><input aria-label="Volume" type="range" min="0" max="1" step="0.01" value={volume} onChange={event => { const next = Number(event.target.value); setVolume(next); if (audio.current) audio.current.volume = next; }} className="w-28 accent-blue-500" /></label>
          </div>
          {error && <div className="mt-6 flex items-center gap-4 text-red-300" role="alert"><p>{error}</p><button onClick={tuneIn} aria-label="Reconnect" title="Reconnect"><RotateCw size={20} /></button></div>}
        </section>
        <section className="pt-10" aria-label="Upcoming tracks">
          <h2 className="text-lg font-bold mb-4">Coming Up</h2>
          {Array.from({ length: 5 }, (_, step) => radioTracks[(position.index + step + 1) % radioTracks.length]).map((next, index) => <div key={next.file} className="flex items-center gap-5 py-4 border-b border-white/10"><span className="text-brand text-sm tabular-nums">{String(index + 1).padStart(2, '0')}</span><span className="flex-1 min-w-0 break-words">{next.title.replaceAll('_', ' ')}</span><span className="text-white/40 text-sm tabular-nums">{time(next.duration)}</span></div>)}
        </section>
        <section className="pt-16 border-t border-white/15 mt-16" aria-labelledby="station-updates-title">
          <p className="text-brand text-sm font-bold uppercase tracking-[0.2em]">Station log</p>
          <h2 id="station-updates-title" className="text-3xl md:text-4xl font-bold mt-3 mb-3">Updates</h2>
          <p className="text-white/50 max-w-2xl mb-10">
            Songs added to the rotation and other station changes. Everyone hears the same schedule.
          </p>
          <div className="space-y-10">
            {radioUpdates.map((update) => (
              <article key={`${update.date}-${update.title}`} className="border-b border-white/10 pb-10 last:border-b-0 last:pb-0">
                <p className="text-sm text-white/40 tabular-nums">{formatDate(update.date)}</p>
                <h3 className="text-xl md:text-2xl font-bold mt-2">{update.title}</h3>
                <p className="text-white/60 mt-2 max-w-2xl">{update.summary}</p>
                {update.tracksAdded && update.tracksAdded.length > 0 && (
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {update.tracksAdded.map((title) => (
                      <li key={title} className="text-sm text-white/80 border-l border-brand/60 pl-4 py-1">
                        {title}
                      </li>
                    ))}
                  </ul>
                )}
                <ul className="mt-5 space-y-2">
                  {update.items.map((item) => (
                    <li key={item} className="text-sm text-white/45">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-10 text-sm text-white/35">
            Site-wide changes also appear on{' '}
            <a href="/whats-new" className="text-white/55 underline underline-offset-4 hover:text-brand">What&apos;s New</a>.
          </p>
        </section>
        <footer className="mt-12 text-sm text-white/40">Original recordings by Jim Washkau. All rights reserved.</footer>
        <audio ref={audio} preload="none" onLoadedMetadata={() => { if (audio.current) audio.current.volume = volume; void startAudio(); }} onPlaying={() => { if (playing.current) { setStatus(personalPosition.current ? 'Playing' : 'On air'); setError(''); } else audio.current?.pause(); }} onWaiting={() => { if (playing.current) setStatus('Buffering'); }} onEnded={() => { if (personalPosition.current) skip(); else synchronize(); }} onError={() => { setError('The music connection was interrupted. Try reconnecting.'); stop(); }} />
      </main>
    </div>
  );
}
