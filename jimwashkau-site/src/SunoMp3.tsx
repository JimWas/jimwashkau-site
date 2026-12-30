import {
  ArrowRight,
  Check,
  Download,
  Eye,
  FileAudio,
  FolderDown,
  Info,
  KeyRound,
  Laptop,
  ListMusic,
  LockKeyhole,
  Music2,
  Play,
  Radio,
  Search,
  ShieldCheck,
  Sparkles,
  Tags,
  Zap,
} from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import './SunoMp3.css';

const VERSION = '1.2.0';
const DOWNLOAD_URL = `/downloads/suno-mp3-downloader-v${VERSION}.zip`;

const steps = [
  {
    number: '01',
    icon: <Radio size={23} aria-hidden="true" />,
    title: 'Find the stream.',
    body: 'Open Create, browse your Library, or just press Play. The extension reads My Songs directly and notices the audio request when a track starts—no network tab, no URL to paste.',
    note: 'No URL hunting',
  },
  {
    number: '02',
    icon: <KeyRound size={23} aria-hidden="true" />,
    title: 'Unlock it locally.',
    body: 'It asks Suno for the playback rights your session already has, unwraps the content key, and decrypts the audio inside your browser.',
    note: 'Runs on your computer',
  },
  {
    number: '03',
    icon: <FileAudio size={23} aria-hidden="true" />,
    title: 'Keep the MP3.',
    body: 'FFmpeg.wasm encodes a 192 kbps MP3, adds the title, artist, cover, lyrics and Suno tags, then hands the finished file to Chrome’s download manager.',
    note: 'Saved to Downloads/Suno',
  },
];

const pipeline = [
  'Stream found',
  'Playback rights',
  'Local decrypt',
  'MP3 encode',
  'ID3 tags + cover',
];

const faqs = [
  {
    question: 'Is Suno MP3 Downloader free?',
    answer:
      'Yes. The current release is free to download and use, with no account for this tool. If a song needs Suno Pro to unlock a full model or a private track, that is a separate Suno plan.',
  },
  {
    question: 'Does it work from the Create page?',
    answer:
      'Yes. Tracks in your My Songs list are read from the same clip data Suno uses, so they can appear in the popup without opening each song or pressing Play. After installing or updating, refresh the Suno tab once; the empty popup also offers “Reload Suno to scan My Songs.”',
  },
  {
    question: 'How do I find one song in a long list?',
    answer:
      'Use the search bar at the top of the popup. It filters by title, artist, or style tag as you type; case and accents are ignored, and multiple words match in any order. Press “/” to focus search, then Escape or the × button to clear it. Filtering never removes tracks or stops a download.',
  },
  {
    question: 'Why do some songs download as only one minute?',
    answer:
      'Those rows are preview-only in Suno—often a newer model marked “Upgrade for full song” or “PREVIEW” in My Songs. The extension shows them as Preview · 1:00, calls the action Download preview, and names the file “… (Preview).mp3.” Choose a full-length row or unlock the full song in Suno; the extension cannot fetch the rest of a preview.',
  },
  {
    question: 'Where do my MP3s go, and what is inside them?',
    answer:
      'Finished files go to Downloads/Suno through Chrome’s normal download manager. Audio is 44.1 kHz stereo MP3 at 192 kbps, tagged with title, artist, album, year, style tags, cover art and lyrics when Suno returns them.',
  },
  {
    question: 'What data leaves my browser?',
    answer:
      'None of your audio, cover art, lyrics or tags. The extension talks directly to Suno for song metadata and playback rights, and fetches audio from the media host after you approve that host on your first download. Decryption and MP3 encoding happen on your computer. There is no extension server and no analytics in the extension.',
  },
  {
    question: 'Which browsers and devices does it support?',
    answer:
      'Chrome and Chromium-based desktop browsers, version 116 or newer, on macOS, Windows and Linux. It is not a Firefox or Safari extension, and it is not on the Chrome Web Store yet—install it from the ZIP on this page.',
  },
  {
    question: 'Is this affiliated with Suno or Google?',
    answer:
      'No. It is an independent project by Jim Washkau. Suno and Chrome are trademarks of their respective owners. Download only music you have the right to use, and follow Suno’s terms.',
  },
];

function PopupMockup() {
  return (
    <div className="suno-mock-wrap">
      <div
        className="suno-mock"
        role="img"
        aria-label="Illustrative Suno MP3 Downloader popup: Signal Fires is converting to MP3 at 82 percent, Low Orbit was saved to Downloads, and Paper Satellites is a one-minute preview available to download."
      >
        <div className="suno-mock-glow" aria-hidden="true" />
        <div className="suno-mock-panel">
          <div className="suno-mock-top">
            <div className="suno-mock-brand">
              <img src="/suno-mp3/icon-128.png" width="34" height="34" alt="" />
              <div>
                <strong>Suno MP3</strong>
                <span>stream sniffer + local converter</span>
              </div>
            </div>
            <span className="suno-mock-live">
              <i aria-hidden="true" />
              Listening
            </span>
          </div>

          <div className="suno-mock-listhead">
            <span>Tracks</span>
            <small>3 detected</small>
          </div>

          <div className="suno-mock-track suno-mock-track--active">
            <div className="suno-mock-cover suno-cover-a" aria-hidden="true" />
            <div className="suno-mock-info">
              <div className="suno-mock-title">
                <strong>Signal Fires</strong>
                <span>3:42</span>
              </div>
              <p>Mara Vale · Audio stream</p>
              <div className="suno-mock-progress" aria-hidden="true">
                <span style={{ width: '82%' }} />
              </div>
              <div className="suno-mock-progressmeta">
                <span>Converting to MP3…</span>
                <b>82%</b>
              </div>
            </div>
          </div>

          <div className="suno-mock-track">
            <div className="suno-mock-cover suno-cover-b" aria-hidden="true" />
            <div className="suno-mock-info">
              <div className="suno-mock-title">
                <strong>Low Orbit</strong>
                <span>4:18</span>
              </div>
              <p>Mara Vale · Audio stream</p>
              <div className="suno-mock-done">
                <Check size={12} aria-hidden="true" />
                <span>Saved to Downloads</span>
                <small>8.2 MB</small>
              </div>
            </div>
          </div>

          <div className="suno-mock-track suno-mock-track--preview">
            <div className="suno-mock-cover suno-cover-c" aria-hidden="true" />
            <div className="suno-mock-info">
              <div className="suno-mock-title">
                <strong>Paper Satellites</strong>
                <span>1:00</span>
              </div>
              <p>Mara Vale · Preview · 1:00</p>
              <div className="suno-mock-previewnote">
                <span>Preview only. Full song unavailable.</span>
                <i>Download preview</i>
              </div>
            </div>
          </div>

          <div className="suno-mock-foot">
            <LockKeyhole size={11} aria-hidden="true" />
            <span>Decryption &amp; conversion stay on this device.</span>
          </div>
        </div>

        <div className="suno-float suno-float--tags" aria-hidden="true">
          <span className="suno-float-icon">
            <Tags size={15} />
          </span>
          <div>
            <small>MP3 metadata</small>
            <b>Cover + lyrics embedded</b>
          </div>
        </div>
        <div className="suno-float suno-float--saved" aria-hidden="true">
          <span className="suno-float-icon">
            <Check size={16} />
          </span>
          <div>
            <small>Saved locally</small>
            <b>Downloads/Suno</b>
          </div>
        </div>
      </div>
      <p className="suno-mock-caption">Illustrative popup · your track list will vary</p>
    </div>
  );
}

function DownloadButton({ compact = false }: { compact?: boolean }) {
  return (
    <a
      className={`suno-btn suno-btn-primary${compact ? ' suno-btn-compact' : ''}`}
      href={DOWNLOAD_URL}
      download
    >
      <Download size={18} aria-hidden="true" />
      Download for Chrome
    </a>
  );
}

export default function SunoMp3() {
  return (
    <div className="suno-page">
      <Analytics />

      <header className="suno-nav">
        <div className="suno-wrap suno-nav-inner">
          <a className="suno-logo" href="/suno-mp3" aria-label="Suno MP3 Downloader home">
            <img src="/suno-mp3/icon-128.png" width="36" height="36" alt="" />
            <span>
              <strong>Suno MP3</strong>
              <small>by JimWashkau.com</small>
            </span>
          </a>
          <nav className="suno-nav-links" aria-label="Page sections">
            <a href="#how-it-works">How it works</a>
            <a href="#features">Features</a>
            <a href="#privacy">Privacy</a>
            <a href="#install">Install</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className="suno-nav-cta" href={DOWNLOAD_URL} download>
            <Download size={14} aria-hidden="true" />
            Download
          </a>
        </div>
      </header>

      <main>
        <section className="suno-hero">
          <div className="suno-hero-grid" aria-hidden="true" />
          <div className="suno-hero-glow" aria-hidden="true" />
          <div className="suno-wrap suno-hero-grid-wrap">
            <div className="suno-hero-copy">
              <p className="suno-kicker">
                <span className="suno-kicker-dot" aria-hidden="true" />
                Chrome extension · v{VERSION}
              </p>
              <h1>
                Keep the music.
                <span>Take it with you.</span>
              </h1>
              <p className="suno-lede">
                Suno MP3 Downloader catches the song you’re playing—or the tracks already in{' '}
                <strong>My Songs</strong>—decrypts the stream in your browser, and saves a tagged
                MP3 with cover art and lyrics.
              </p>
              <div className="suno-actions">
                <DownloadButton />
                <a className="suno-btn suno-btn-ghost" href="#how-it-works">
                  <Play size={16} aria-hidden="true" />
                  See how it works
                </a>
              </div>
              <p className="suno-action-meta">
                Free · Chrome 116+ · Installs in under a minute
              </p>
              <ul className="suno-trust" aria-label="Highlights">
                <li>
                  <Check size={14} aria-hidden="true" />
                  Create, Library &amp; song pages
                </li>
                <li>
                  <Check size={14} aria-hidden="true" />
                  No sign-up for this tool
                </li>
                <li>
                  <Check size={14} aria-hidden="true" />
                  No cloud conversion
                </li>
              </ul>
            </div>
            <PopupMockup />
          </div>

          <div className="suno-wrap">
            <div className="suno-signalbar" aria-label="At a glance">
              <div className="suno-signal-item">
                <b>MP3</b>
                <span>192 kbps · 44.1 kHz stereo</span>
              </div>
              <div className="suno-signal-item">
                <b>Tagged</b>
                <span>Title, artist, cover, lyrics</span>
              </div>
              <div className="suno-signal-item">
                <b>Local</b>
                <span>Decrypt + convert in-browser</span>
              </div>
              <div className="suno-signal-item">
                <b>List-aware</b>
                <span>Reads My Songs on Create &amp; Library</span>
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="suno-section suno-how">
          <div className="suno-wrap">
            <div className="suno-section-head">
              <p className="suno-label">01 / How it works</p>
              <h2>
                From Suno stream
                <br />
                to saved MP3.
              </h2>
              <p>
                No screen recording, no URL hunting, no cloud converter. Three steps, all inside
                Chrome.
              </p>
            </div>

            <div className="suno-steps">
              {steps.map((step) => (
                <article className="suno-step" key={step.number}>
                  <span className="suno-step-num">{step.number}</span>
                  <span className="suno-step-icon">{step.icon}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                  <span className="suno-step-note">
                    <Zap size={12} aria-hidden="true" />
                    {step.note}
                  </span>
                </article>
              ))}
            </div>

            <div className="suno-pipeline" aria-label="Stream to MP3 pipeline">
              {pipeline.map((item, index) => (
                <span className="suno-pipeline-step" key={item}>
                  <i aria-hidden="true" />
                  {item}
                  {index < pipeline.length - 1 && (
                    <ArrowRight className="suno-pipeline-arrow" size={13} aria-hidden="true" />
                  )}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="suno-section suno-features">
          <div className="suno-wrap">
            <div className="suno-section-head">
              <p className="suno-label">02 / What you get</p>
              <h2>
                More than a
                <br />
                stream grabber.
              </h2>
              <p>
                It finds the right track, tells you the truth about previews, and leaves you with a
                file that belongs in a music library.
              </p>
            </div>

            <div className="suno-bento">
              <article className="suno-bento-card suno-bento-create">
                <div className="suno-bento-copy">
                  <span className="suno-card-label">
                    <ListMusic size={14} aria-hidden="true" />
                    Create-page aware
                  </span>
                  <h3>Your My Songs list, already in the popup.</h3>
                  <p>
                    The extension reads the clip data behind Suno’s My Songs panel. Open Create or
                    Library, launch the popup, and your tracks are there—without opening each song
                    page or pressing Play first. Then find the one you want by title, artist, or
                    style tag.
                  </p>
                </div>
                <div className="suno-mini-songs" aria-hidden="true">
                  <div className="suno-mini-head">
                    <span>My Songs</span>
                    <em>3 found</em>
                  </div>
                  <div className="suno-mini-search">
                    <Search size={10} aria-hidden="true" />
                    <span>Search title, artist, or style</span>
                  </div>
                  <div className="suno-mini-row">
                    <i className="suno-mini-cover suno-cover-a" />
                    <div className="suno-mini-info">
                      <b>Signal Fires</b>
                      <span>V6 · 3:42</span>
                    </div>
                    <em className="suno-mini-badge">MP3</em>
                  </div>
                  <div className="suno-mini-row">
                    <i className="suno-mini-cover suno-cover-b" />
                    <div className="suno-mini-info">
                      <b>Low Orbit</b>
                      <span>V6 · 4:18</span>
                    </div>
                    <em className="suno-mini-badge">MP3</em>
                  </div>
                  <div className="suno-mini-row">
                    <i className="suno-mini-cover suno-cover-c" />
                    <div className="suno-mini-info">
                      <b>Paper Satellites</b>
                      <span>V6.1 · 1:00</span>
                    </div>
                    <em className="suno-mini-badge suno-mini-badge--preview">Preview</em>
                  </div>
                </div>
              </article>

              <article className="suno-bento-card suno-bento-private">
                <span className="suno-card-label">
                  <ShieldCheck size={14} aria-hidden="true" />
                  Private by architecture
                </span>
                <h3>Your audio never leaves the browser.</h3>
                <p>
                  Playback rights come straight from Suno. Decryption and MP3 encoding happen in
                  the extension, on your computer.
                </p>
                <div className="suno-local-flow" aria-hidden="true">
                  <div className="suno-local-row">
                    <span className="suno-local-icon">
                      <KeyRound size={14} />
                    </span>
                    <div>
                      <b>Unlock</b>
                      <span>WebCrypto, in-extension</span>
                    </div>
                    <em>local</em>
                  </div>
                  <div className="suno-local-row">
                    <span className="suno-local-icon">
                      <FileAudio size={14} />
                    </span>
                    <div>
                      <b>Encode</b>
                      <span>FFmpeg.wasm, on this device</span>
                    </div>
                    <em>local</em>
                  </div>
                  <div className="suno-local-row">
                    <span className="suno-local-icon">
                      <FolderDown size={14} />
                    </span>
                    <div>
                      <b>Save</b>
                      <span>Downloads/Suno/*.mp3</span>
                    </div>
                    <em>local</em>
                  </div>
                </div>
              </article>

              <article className="suno-bento-card suno-bento-small">
                <span className="suno-card-label">
                  <Tags size={14} aria-hidden="true" />
                  Tagged, not just downloaded
                </span>
                <h3>Saved like a real album cut.</h3>
                <p>
                  Title, artist, album, year, style, lyrics and cover art are written into the MP3.
                  Custom Suno ID tags keep your library searchable.
                </p>
                <div className="suno-tag-cloud" aria-hidden="true">
                  <span>Title</span>
                  <span>Artist</span>
                  <span>Cover</span>
                  <span>Lyrics</span>
                  <span>Genre</span>
                  <span>Suno ID</span>
                </div>
              </article>

              <article className="suno-bento-card suno-bento-small">
                <span className="suno-card-label">
                  <Eye size={14} aria-hidden="true" />
                  Preview-aware
                </span>
                <h3>We tell you when it’s a preview.</h3>
                <p>
                  If Suno only offers 1:00 on that row, the button says Download preview and the
                  filename gets “(Preview).” No guessing, no misleading full-song label.
                </p>
                <div className="suno-mini-preview" aria-hidden="true">
                  <b>Preview · 1:00</b>
                  <span>Full song · Upgrade in Suno</span>
                </div>
              </article>

              <article className="suno-bento-card suno-bento-small">
                <span className="suno-card-label">
                  <Zap size={14} aria-hidden="true" />
                  In your control
                </span>
                <h3>Every step, visible.</h3>
                <p>
                  Watch rights, download, decrypt, convert and save progress. Cancel mid-stream or
                  retry without starting a new hunt for the song.
                </p>
                <div className="suno-control-demo" aria-hidden="true">
                  <div className="suno-control-row">
                    <span>
                      <i />
                      Converting · 72%
                    </span>
                    <em>Cancel</em>
                  </div>
                  <div className="suno-control-track">
                    <span style={{ width: '72%' }} />
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="suno-honest" aria-labelledby="suno-honest-title">
          <div className="suno-wrap suno-honest-grid">
            <div className="suno-honest-copy">
              <p className="suno-label">03 / The honest part</p>
              <h2 id="suno-honest-title">
                A full song when Suno gives you one.
                <span>A preview when it doesn’t.</span>
              </h2>
              <p>
                Some newer models arrive as 60-second previews with an upgrade prompt. This
                extension respects that line—and makes it obvious which file you’re about to save.
              </p>
            </div>
            <div className="suno-honest-list">
              <article className="suno-honest-item">
                <span className="suno-honest-icon">
                  <Eye size={19} aria-hidden="true" />
                </span>
                <div>
                  <h3>A 60-second row stays 60 seconds.</h3>
                  <p>
                    If My Songs says “Upgrade for full song” or “PREVIEW,” the popup shows Preview ·
                    1:00, the action reads Download preview, and the file is named “(Preview).mp3.”
                  </p>
                </div>
              </article>
              <article className="suno-honest-item">
                <span className="suno-honest-icon">
                  <LockKeyhole size={19} aria-hidden="true" />
                </span>
                <div>
                  <h3>Private songs use your own access.</h3>
                  <p>
                    Sign in to Suno and press Play once when needed. The extension only downloads
                    what your Suno session can already play; it does not bypass upgrades, paywalls,
                    or private tracks.
                  </p>
                </div>
              </article>
              <article className="suno-honest-item">
                <span className="suno-honest-icon">
                  <FileAudio size={19} aria-hidden="true" />
                </span>
                <div>
                  <h3>The filename tells the truth.</h3>
                  <p>
                    Full songs are saved with their real duration. Preview files carry a Preview
                    name so they never get mixed into your library as though they were the complete
                    track.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="privacy" className="suno-section suno-privacy">
          <div className="suno-wrap suno-privacy-grid">
            <div className="suno-privacy-copy">
              <p className="suno-label">04 / Under the hood</p>
              <h2>
                Nothing leaves your browser.
                <span>That’s the architecture.</span>
              </h2>
              <p>
                Most “Suno downloaders” are remote websites that ask for links or audio. This one
                is a local tool: the only network conversations are the ones Suno playback already
                needs, plus the audio fetch you approve.
              </p>
              <ul className="suno-privacy-points">
                <li>
                  <Check size={15} aria-hidden="true" />
                  <span>No extension server, no remote code, no analytics in the extension.</span>
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  <span>No audio, cover art, lyrics or tags uploaded anywhere.</span>
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  <span>
                    Your signed-in token stays in session storage and is sent only to Suno’s own
                    API endpoints.
                  </span>
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  <span>
                    Chrome asks for access to the audio CDN host the first time you download from
                    it.
                  </span>
                </li>
              </ul>
            </div>

            <div className="suno-data-card" role="group" aria-label="Local data path">
              <div className="suno-data-head">
                <span>
                  <LockKeyhole size={14} aria-hidden="true" />
                  Local data path
                </span>
                <em>only what’s needed</em>
              </div>
              <div className="suno-data-row">
                <span className="suno-data-icon">
                  <Music2 size={16} aria-hidden="true" />
                </span>
                <div>
                  <b>Song info</b>
                  <span>title, artist, cover, duration</span>
                </div>
                <em className="suno-data-badge">from Suno</em>
              </div>
              <div className="suno-data-row">
                <span className="suno-data-icon">
                  <KeyRound size={16} aria-hidden="true" />
                </span>
                <div>
                  <b>Playback rights</b>
                  <span>your session’s current licence</span>
                </div>
                <em className="suno-data-badge">to Suno</em>
              </div>
              <div className="suno-data-row">
                <span className="suno-data-icon">
                  <Download size={16} aria-hidden="true" />
                </span>
                <div>
                  <b>Encrypted audio</b>
                  <span>fetched from the media host</span>
                </div>
                <em className="suno-data-badge">your OK</em>
              </div>
              <div className="suno-data-row suno-data-row--local">
                <span className="suno-data-icon">
                  <ShieldCheck size={16} aria-hidden="true" />
                </span>
                <div>
                  <b>Unlock + encode</b>
                  <span>WebCrypto &amp; ffmpeg.wasm, in-extension</span>
                </div>
                <em className="suno-data-badge">local</em>
              </div>
              <div className="suno-data-row suno-data-row--local">
                <span className="suno-data-icon">
                  <FolderDown size={16} aria-hidden="true" />
                </span>
                <div>
                  <b>Downloads/Suno/*.mp3</b>
                  <span>tagged MP3 handed to Chrome</span>
                </div>
                <em className="suno-data-badge">local</em>
              </div>
              <div className="suno-data-foot">
                <LockKeyhole size={12} aria-hidden="true" />
                Audio is unlocked and encoded on this device.
              </div>
            </div>
          </div>
        </section>

        <section id="install" className="suno-section suno-install">
          <div className="suno-wrap">
            <div className="suno-install-top">
              <div className="suno-install-copy">
                <p className="suno-label">05 / Install</p>
                <h2>
                  Playing in
                  <br />
                  under a minute.
                </h2>
                <p>
                  Download v{VERSION}, unzip it, and load it as an unpacked Chrome extension. No
                  build tools, no command line, no store account.
                </p>
              </div>
              <div className="suno-download-box">
                <div className="suno-download-head">
                  <img src="/suno-mp3/icon-128.png" width="52" height="52" alt="" />
                  <div>
                    <span>Chrome extension</span>
                    <b>Suno MP3 Downloader</b>
                    <small>Version {VERSION} · 10 MB · Chrome 116+</small>
                  </div>
                </div>
                <DownloadButton />
                <div className="suno-download-meta">
                  <span>Free · direct download</span>
                  <span>No account</span>
                </div>
                <p className="suno-download-fine">
                  <ShieldCheck size={13} aria-hidden="true" />
                  Not on the Chrome Web Store yet. Distributed directly from JimWashkau.com.
                </p>
              </div>
            </div>

            <ol className="suno-install-steps">
              <li>
                <span className="suno-install-num">01</span>
                <FolderDown className="suno-install-icon" size={23} aria-hidden="true" />
                <h3>Download &amp; unzip</h3>
                <p>Save the ZIP above and extract it into a folder you can keep.</p>
              </li>
              <li>
                <span className="suno-install-num">02</span>
                <Laptop className="suno-install-icon" size={23} aria-hidden="true" />
                <h3>Open Chrome extensions</h3>
                <p>
                  Visit <code>chrome://extensions</code> and switch on Developer mode.
                </p>
              </li>
              <li>
                <span className="suno-install-num">03</span>
                <Sparkles className="suno-install-icon" size={23} aria-hidden="true" />
                <h3>Load unpacked</h3>
                <p>Choose the unzipped folder—the one with manifest.json inside.</p>
              </li>
              <li>
                <span className="suno-install-num">04</span>
                <Music2 className="suno-install-icon" size={23} aria-hidden="true" />
                <h3>Open Suno &amp; go</h3>
                <p>
                  Refresh Suno once, open Create or press Play, then click the Suno MP3 toolbar
                  icon.
                </p>
              </li>
            </ol>

            <div className="suno-install-note">
              <Info size={18} aria-hidden="true" />
              <p>
                <b>Two small prompts, on purpose.</b> The first download asks Chrome for access to
                the audio host. And if you installed the extension while Suno was already open,
                refresh that Suno tab once so it can attach to the loaded My Songs list.
              </p>
            </div>
          </div>
        </section>

        <section id="faq" className="suno-section suno-faq">
          <div className="suno-wrap suno-faq-grid">
            <div className="suno-faq-intro">
              <p className="suno-label">06 / Questions</p>
              <h2>
                The details,
                <br />
                before you click.
              </h2>
              <p>
                Short answers about previews, privacy, and what the extension does with your Suno
                session.
              </p>
              <a className="suno-text-link" href="#install">
                Jump to install
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
            <div className="suno-faq-list">
              {faqs.map((faq) => (
                <details className="suno-faq-item" key={faq.question}>
                  <summary>
                    <span>{faq.question}</span>
                    <span className="suno-faq-plus" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <div className="suno-faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="suno-final">
          <div className="suno-wrap suno-final-inner">
            <img
              className="suno-final-mark"
              src="/suno-mp3/icon-128.png"
              width="64"
              height="64"
              alt=""
            />
            <p className="suno-label">Ready when you are</p>
            <h2>
              The song is already playing.
              <span>Now keep it.</span>
            </h2>
            <div className="suno-actions suno-actions--center">
              <DownloadButton />
              <a className="suno-btn suno-btn-ghost" href="#how-it-works">
                Read how it works
              </a>
            </div>
            <p className="suno-action-meta">Free · v{VERSION} · Chrome 116+ on desktop</p>
          </div>
        </section>
      </main>

      <footer className="suno-footer">
        <div className="suno-wrap">
          <div className="suno-footer-top">
            <a className="suno-footer-brand" href="/">
              JimWashkau<span>.com</span>
            </a>
            <nav className="suno-footer-links" aria-label="JimWashkau.com">
              <a href="/apps">All tools</a>
              <a href="/whats-new">What’s New</a>
              <a href="/support">Support</a>
              <a href="/privacy">Privacy</a>
              <a href="/terms">Terms</a>
            </nav>
          </div>
          <p className="suno-footer-disclaimer">
            Suno is a trademark of its respective owner. Suno MP3 Downloader is an independent
            project by Jim Washkau and is not affiliated with or endorsed by Suno or Google. Only
            download music you have the right to use, and follow Suno’s terms. Chrome is a trademark
            of Google LLC.
          </p>
          <div className="suno-footer-bottom">
            <span>© 2026 Jim Washkau</span>
            <span>Built for the browser. Kept on your computer.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
