import { useMemo, useState } from 'react';
import { NurseryBuddies } from 'little-droid/BB8Buddies';
import { buddyNames, buddyProfiles, type BuddyId } from 'little-droid/BB8BuddyCatalog';
import { littleActivities } from 'little-droid/BB8LittleActivities';
import './DroidWiki.css';

interface ActivityGroup {
  name: string;
  items: typeof littleActivities[number][];
}

function groupActivities(items: readonly typeof littleActivities[number][]): ActivityGroup[] {
  const groups: Record<string, typeof littleActivities[number][]> = {
    'Games & Puzzles': [],
    'Playdates & Buddies': [],
    'Surprises': [],
    'Idle & Window Moments': [],
    'Cozy, Cowboy & Everyday Adventures': [],
  };

  for (const item of items) {
    if (item.id.startsWith('game-')) groups['Games & Puzzles'].push(item);
    else if (item.id.startsWith('playdate-') || item.id.startsWith('buddy-') || item.id === 'secret-handshake') groups['Playdates & Buddies'].push(item);
    else if (item.id.startsWith('surprise-')) groups['Surprises'].push(item);
    else if (item.id.startsWith('idle-') || item.id.startsWith('ambient-')) groups['Idle & Window Moments'].push(item);
    else groups['Cozy, Cowboy & Everyday Adventures'].push(item);
  }

  return Object.entries(groups)
    .filter(([, list]) => list.length > 0)
    .map(([name, list]) => ({ name, items: list }));
}

const GALLERY_PHOTOS = [
  { src: '/wall-photos/desert-dune-companions.jpg', alt: 'BB-8 and companion in the desert dunes' },
  { src: '/wall-photos/mission-control-with-bb-8.jpg', alt: 'Mission control with BB-8' },
  { src: '/wall-photos/nostalgic-nasa-portrait-with-bb-8.jpg', alt: 'Nostalgic NASA portrait with BB-8' },
  { src: '/wall-photos/paris-terrace-with-bb-8-and-bicycle.jpg', alt: 'Paris terrace with BB-8 and bicycle' },
  { src: '/wall-photos/sunset-droid-portrait-at-launch-tower.jpg', alt: 'Sunset droid portrait at launch tower' },
  { src: '/wall-photos/walking-the-dunes-with-bb-8.jpg', alt: 'Walking the dunes with BB-8' },
];

export default function DroidWiki() {
  const [query, setQuery] = useState('');
  const buddyList = useMemo(() => Object.entries(buddyNames), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return littleActivities;
    return littleActivities.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.title.toLowerCase().includes(q) ||
        a.detail.toLowerCase().includes(q) ||
        a.id.toLowerCase().includes(q),
    );
  }, [query]);

  const grouped = useMemo(() => groupActivities(filtered), [filtered]);

  return (
    <main className="droid-wiki">
      <div className="droid-wiki-shell">
        <header className="droid-wiki-topbar">
          <div>
            <a href="/bb8">← Back to BB-8 Nursery</a> · <a href="/bb9">BB-9E Nursery</a> ·{' '}
            <a href="/bb8?sound-workshop=1">Sound Workshop</a>
          </div>
          <span className="droid-wiki-badge">Droidpedia · Little Droid Encyclopedia</span>
        </header>

        <div className="droid-wiki-layout">
          <article className="droid-wiki-article">
            <h1>BB-8 &amp; BB-9E (Little Droid Nursery)</h1>
            <p className="droid-wiki-lead">
              <strong>BB-8</strong> and <strong>BB-9E</strong> are two tiny, expressive astromech droids living in the
              Little Droid Nursery. They roll, daydream, play {littleActivities.length} different activities, host
              space buddies, and chat with visitors in real time.
            </p>

            <nav className="droid-wiki-toc" aria-label="Table of contents">
              <h2>Contents</h2>
              <ol>
                <li><a href="#droids">Meet the Droids</a></li>
                <li><a href="#buddies">Buddies &amp; Friends ({buddyList.length})</a></li>
                <li><a href="#features">Interactive Features</a></li>
                <li><a href="#activities">All {littleActivities.length} Activities</a></li>
              </ol>
            </nav>

            <section id="droids" className="droid-wiki-section">
              <h2>Meet the Droids</h2>
              <div className="droid-wiki-cards">
                <div className="droid-wiki-card">
                  <img className="droid-wiki-card-img" src="/wall-photos/bb8jw.jpg" alt="BB-8" />
                  <h3>BB-8</h3>
                  <p>
                    Bright, bouncy, and endlessly curious. BB-8 has a higher, cheerful beep-boop voice, loves
                    playdates, stargazing, and spinning in happy circles.
                  </p>
                </div>
                <div className="droid-wiki-card">
                  <img className="droid-wiki-card-img" src="/wall-photos/bb9.jpg" alt="BB-9E" />
                  <h3>BB-9E</h3>
                  <p>
                    Shy, observant, and secretly very sweet. BB-9E speaks in warm, low tones, watches over the
                    nursery corner, and quietly joins BB-8’s adventures.
                  </p>
                </div>
              </div>
            </section>

            <section id="gallery" className="droid-wiki-section">
              <h2>Photo Gallery</h2>
              <div className="droid-wiki-gallery">
                {GALLERY_PHOTOS.map((photo) => (
                  <img key={photo.src} src={photo.src} alt={photo.alt} loading="lazy" />
                ))}
              </div>
            </section>

            <section id="buddies" className="droid-wiki-section">
              <h2>Buddies &amp; Friends ({buddyList.length})</h2>
              <p>
                Space buddies and plush friends drop by the nursery for playdates, turn-taking, shared naps, and
                cardboard spaceship launches.
              </p>
              <div className="droid-wiki-cards">
                {buddyList.map(([id, name]) => {
                  const profile = buddyProfiles[id as BuddyId];
                  const viewBox =
                    profile.kind === 'helicopter'
                      ? '620 90 250 210'
                      : profile.side === 'left'
                        ? '14 394 244 244'
                        : '702 394 244 244';
                  return (
                    <div key={id} className="droid-wiki-card">
                      <div className="droid-wiki-buddy-stage">
                        <svg viewBox={viewBox} role="img" aria-label={name}>
                          <NurseryBuddies visiting={[id]} sleeping={false} />
                        </svg>
                      </div>
                      <h3>{name}</h3>
                      <p>{profile.mission}. {profile.note}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            <section id="features" className="droid-wiki-section">
              <h2>Interactive Features</h2>
              <div className="droid-wiki-cards">
                <div className="droid-wiki-card">
                  <h3>Live Conversation</h3>
                  <p>Talk with BB-8 or BB-9E using your microphone or text—complete with synthesized droid beeps.</p>
                </div>
                <div className="droid-wiki-card">
                  <h3>Sound Workshop</h3>
                  <p>Design 1–60 second droid voices, batch-generate up to 50 variations, and export WAV files.</p>
                </div>
                <div className="droid-wiki-card">
                  <h3>Room &amp; Wall Photos</h3>
                  <p>Customize the nursery room layout and pin your own photos to the little wall.</p>
                </div>
              </div>
            </section>

            <section id="activities" className="droid-wiki-section">
              <h2>All {littleActivities.length} Activities</h2>
              <input
                className="droid-wiki-search"
                type="search"
                aria-label="Filter activities"
                placeholder={`Search ${littleActivities.length} activities…`}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {grouped.map((group) => (
                <details key={group.name} className="droid-wiki-details" open={Boolean(query.trim())}>
                  <summary>
                    <span>{group.name} ({group.items.length})</span>
                    <span>{query.trim() ? '▾' : '▸'}</span>
                  </summary>
                  <div className="droid-wiki-activity-list">
                    {group.items.map((item) => (
                      <div key={item.id} className="droid-wiki-activity">
                        <strong>{item.label}</strong>
                        <span>{item.detail}</span>
                      </div>
                    ))}
                  </div>
                </details>
              ))}
            </section>
          </article>

          <aside className="droid-wiki-infobox" aria-label="Droid infobox">
            <div className="droid-wiki-infobox-header">BB-8 &amp; BB-9E</div>
            <img className="droid-wiki-infobox-img" src="/wall-photos/desert-dune-companions.jpg" alt="BB-8 and BB-9E" />
            <table>
              <tbody>
                <tr><th>Home</th><td>Little Droid Nursery</td></tr>
                <tr><th>Residents</th><td>BB-8, BB-9E</td></tr>
                <tr><th>Activities</th><td>{littleActivities.length}</td></tr>
                <tr><th>Buddies</th><td>{buddyList.length}</td></tr>
                <tr><th>Voice</th><td>Browser-synthesized beeps</td></tr>
                <tr><th>Visit</th><td><a href="/bb8">/bb8</a> · <a href="/bb9">/bb9</a></td></tr>
                <tr><th>Studio</th><td><a href="/bb8?sound-workshop=1">Sound Workshop</a></td></tr>
              </tbody>
            </table>
          </aside>
        </div>
      </div>
    </main>
  );
}
