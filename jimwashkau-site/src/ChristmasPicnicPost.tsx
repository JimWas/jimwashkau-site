import { useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { ArrowLeft, CalendarDays, MapPin } from 'lucide-react';
import {
  picnicCredits,
  picnicIntro,
  picnicPostHero,
  picnicPostHeroAlt,
  picnicPostJsonLd,
  picnicPostMap,
  picnicPostMapAlt,
  picnicSources,
  picnicSpots,
  picnicTips,
  type PicnicSpot,
} from './data/christmasPicnicPost';

export default function ChristmasPicnicPost() {
  useEffect(() => {
    const id = 'christmas-picnic-jsonld';
    let tag = document.getElementById(id) as HTMLScriptElement | null;
    if (!tag) {
      tag = document.createElement('script');
      tag.id = id;
      tag.type = 'application/ld+json';
      document.head.appendChild(tag);
    }
    tag.text = picnicPostJsonLd();
    return () => tag?.remove();
  }, []);

  const parks = picnicSpots.filter((spot) => spot.number <= 5);
  const rooftops = picnicSpots.filter((spot) => spot.number >= 6);

  return (
    <div className="min-h-screen bg-[#07090d] text-white selection:bg-brand selection:text-white">
      <Analytics />
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
          <a href="/" className="text-lg font-black uppercase tracking-[-0.03em]">
            JimWashkau<span className="text-brand">.com</span>
          </a>
          <div className="flex items-center gap-5">
            <a href="/blog" className="hidden text-xs font-bold uppercase tracking-[0.18em] text-zinc-400 transition-colors hover:text-white sm:inline">
              Travel notes
            </a>
            <a href="/houston-locals-guide" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-zinc-400 transition-colors hover:text-white">
              <ArrowLeft size={15} /> Houston guide
            </a>
          </div>
        </div>
      </nav>

      <header className="relative isolate min-h-[100svh] overflow-hidden">
        <img
          src={picnicPostHero}
          alt={picnicPostHeroAlt}
          width={1800}
          height={1200}
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.72)_0%,rgba(7,9,13,.48)_38%,rgba(7,9,13,.9)_78%,#07090d_100%)]" />
        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-6 pb-16 pt-28 md:pb-20">
          <p className="text-xs font-black uppercase tracking-[0.32em] text-white">Houston picnic notes</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-black normal-case leading-[0.9] tracking-[-0.06em] text-white md:text-7xl">
            The Best Spots for a Christmas Day Picnic with a <span className="text-brand">Skyline View</span> in Houston
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-zinc-200 md:text-xl">
            Public lawns, published hours, and holiday notes for a December picnic with the downtown towers in view.
          </p>
          <div className="mt-10 h-px w-40 bg-brand" />
          <div className="mt-8 flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-[0.18em] text-zinc-400">
            <span className="inline-flex items-center gap-2 text-brand">
              <MapPin size={14} /> Houston, TX
            </span>
            <span className="inline-flex items-center gap-2">
              <CalendarDays size={14} /> December 24, 2026
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <div className="space-y-6 text-lg leading-relaxed text-zinc-300">
          {picnicIntro.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </div>

        <figure className="mt-12 overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.03]">
          <img src={picnicPostMap} alt={picnicPostMapAlt} width={760} height={949} className="w-full" />
          <figcaption className="px-5 py-4 text-sm leading-relaxed text-zinc-400">
            Seven picnic spots across central Houston. Map data © OpenStreetMap contributors.
          </figcaption>
        </figure>

        <ol className="mt-8 grid gap-3 sm:grid-cols-2">
          {picnicSpots.map((spot) => (
            <li key={spot.id}>
              <a href={`#${spot.id}`} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-zinc-300 transition-colors hover:border-brand/60">
                <span className="font-black text-brand">{spot.number}</span>
                <span>{spot.name}</span>
              </a>
            </li>
          ))}
        </ol>

        <section className="mt-16">
          <h2 className="text-3xl font-black normal-case tracking-[-0.04em] text-white md:text-4xl">Top public parks</h2>
          <p className="mt-4 text-lg leading-relaxed text-zinc-300">
            Public lawns are the practical Christmas Day choice. The Mount is listed with these parks, and its note says McGovern Centennial Gardens are closed on Christmas Day.
          </p>
          <div className="mt-10 space-y-14">
            {parks.map((spot) => (
              <SpotCard key={spot.id} spot={spot} />
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-black normal-case tracking-[-0.04em] text-white md:text-4xl">Rooftop and elevated spaces</h2>
          <p className="mt-4 text-lg leading-relaxed text-zinc-300">Call ahead for holiday hours, tickets, and food rules.</p>
          <div className="mt-10 space-y-14">
            {rooftops.map((spot) => (
              <SpotCard key={spot.id} spot={spot} />
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-white/10 pt-14">
          <h2 className="text-3xl font-black normal-case tracking-[-0.04em] text-white md:text-4xl">Quick Christmas Day picnic tips</h2>
          <ul className="mt-8 list-disc space-y-4 pl-6 text-lg leading-relaxed text-zinc-300 marker:text-brand">
            {picnicTips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>

        <section className="mt-16 border-t border-white/10 pt-14">
          <h2 className="text-3xl font-black normal-case tracking-[-0.04em] text-white md:text-4xl">Sources checked</h2>
          <ul className="mt-6 space-y-3 text-base text-zinc-400">
            {picnicSources.map((source) => (
              <li key={source.href}>
                <a href={source.href} className="text-zinc-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-brand">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 border-t border-white/10 pt-14">
          <h2 className="text-2xl font-black normal-case tracking-[-0.04em] text-white">Photo and map credits</h2>
          <ul className="mt-5 space-y-2 text-sm leading-relaxed text-zinc-500">
            {picnicCredits.map((credit) => (
              <li key={credit.text}>
                {credit.text}
                {credit.sourceHref && (
                  <>
                    {' · '}
                    <a href={credit.sourceHref} className="underline decoration-white/20 underline-offset-4 hover:text-brand">
                      Source
                    </a>
                  </>
                )}
                {credit.licenseHref ? (
                  <>
                    {' · '}
                    <a href={credit.licenseHref} className="underline decoration-white/20 underline-offset-4 hover:text-brand">
                      {credit.license}
                    </a>
                  </>
                ) : credit.license ? (
                  <> · {credit.license}</>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        <footer className="mt-16 border-t border-white/10 pt-8 text-sm leading-relaxed text-zinc-500">
          <p>Hours, holiday closures, and food rules change. Confirm details with the park, venue, or museum before you go.</p>
          <p className="mt-4">
            Looking for more local Houston guides, neighborhood notes, and lifestyle tips? Start with the{' '}
            <a href="/houston-locals-guide" className="font-bold text-zinc-300 hover:text-brand">
              Houston Locals Guide
            </a>{' '}
            or the{' '}
            <a href="/blog" className="font-bold text-zinc-300 hover:text-brand">
              travel notes
            </a>{' '}
            on JimWashkau.com.
          </p>
        </footer>
      </main>
    </div>
  );
}

function SpotCard({ spot }: { spot: PicnicSpot }) {
  return (
    <article id={spot.id} className="scroll-mt-28 border-t border-white/10 pt-10">
      <p className="text-xs font-black uppercase tracking-[0.22em] text-brand">Spot {spot.number}</p>
      <h3 className="mt-3 text-3xl font-black normal-case tracking-[-0.04em] text-white">{spot.name}</h3>
      <p className="mt-3 text-sm leading-relaxed text-zinc-400">{spot.address}</p>
      {spot.image && (
        <figure className="mt-6 overflow-hidden rounded-[1.5rem] border border-white/10">
          <img src={spot.image} alt={spot.imageAlt || spot.name} className="aspect-[16/10] w-full object-cover" loading="lazy" />
          {spot.imageCaption && <figcaption className="bg-white/[0.03] px-4 py-3 text-sm text-zinc-500">{spot.imageCaption}</figcaption>}
        </figure>
      )}
      <dl className="mt-6 space-y-4 text-lg leading-relaxed text-zinc-300">
        <div>
          <dt className="text-sm font-black uppercase tracking-[0.16em] text-white">The vibe</dt>
          <dd className="mt-2">{spot.vibe}</dd>
        </div>
        <div>
          <dt className="text-sm font-black uppercase tracking-[0.16em] text-white">Best features</dt>
          <dd className="mt-2">{spot.features}</dd>
        </div>
        <div>
          <dt className="text-sm font-black uppercase tracking-[0.16em] text-white">Published hours</dt>
          <dd className="mt-2">{spot.hours}</dd>
        </div>
        <div className="border-l-2 border-brand bg-brand/5 px-5 py-4">
          <dt className="text-sm font-black uppercase tracking-[0.16em] text-white">Christmas Day</dt>
          <dd className="mt-2 text-base">{spot.christmas}</dd>
        </div>
      </dl>
    </article>
  );
}
