import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import {
  houstonGuideFaqs,
  houstonGuideHero,
  houstonGuideHeroAlt,
  houstonGuideIntro,
  houstonGuideJsonLd,
  houstonGuideSections,
  type GuideSection,
} from './data/houstonLocalsGuide';

export default function HoustonLocalsGuide() {
  const [heroReady, setHeroReady] = useState(false);

  useEffect(() => {
    const id = 'houston-guide-jsonld';
    let tag = document.getElementById(id) as HTMLScriptElement | null;
    if (!tag) {
      tag = document.createElement('script');
      tag.id = id;
      tag.type = 'application/ld+json';
      document.head.appendChild(tag);
    }
    tag.text = houstonGuideJsonLd();
    const frame = window.requestAnimationFrame(() => setHeroReady(true));
    return () => {
      window.cancelAnimationFrame(frame);
      tag?.remove();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#07090d] text-white selection:bg-brand selection:text-white">
      <Analytics />
      <style>{`
        @keyframes houston-hero-rise {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes houston-hero-zoom {
          from { transform: scale(1.08); }
          to { transform: scale(1); }
        }
        @keyframes houston-rule-draw {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        .houston-hero-copy { opacity: 0; }
        .houston-hero-copy.is-ready { animation: houston-hero-rise 900ms cubic-bezier(.2,.8,.2,1) both; }
        .houston-hero-copy.is-ready.delay-1 { animation-delay: 120ms; }
        .houston-hero-copy.is-ready.delay-2 { animation-delay: 240ms; }
        .houston-hero-image { transform: scale(1.08); }
        .houston-hero-image.is-ready { animation: houston-hero-zoom 2.4s cubic-bezier(.16,1,.3,1) both; }
        .houston-rule { transform: scaleX(0); transform-origin: left center; }
        .houston-rule.is-ready { animation: houston-rule-draw 900ms 320ms cubic-bezier(.2,.8,.2,1) both; }
        @media (prefers-reduced-motion: reduce) {
          .houston-hero-copy,
          .houston-hero-copy.is-ready,
          .houston-hero-image,
          .houston-hero-image.is-ready,
          .houston-rule,
          .houston-rule.is-ready {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
          <a href="/" className="text-lg font-black uppercase tracking-[-0.03em]">
            JimWashkau<span className="text-brand">.com</span>
          </a>
          <div className="flex items-center gap-5">
            <a href="/blog" className="hidden text-xs font-bold uppercase tracking-[0.18em] text-zinc-400 transition-colors hover:text-white sm:inline">
              Travel notes
            </a>
            <a href="/whats-new" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-zinc-400 transition-colors hover:text-white">
              <ArrowLeft size={15} /> What’s New
            </a>
          </div>
        </div>
      </nav>

      <header className="relative isolate min-h-[100svh] overflow-hidden">
        <img
          src={houstonGuideHero}
          alt={houstonGuideHeroAlt}
          width={1024}
          height={576}
          className={`houston-hero-image absolute inset-0 h-full w-full object-cover ${heroReady ? 'is-ready' : ''}`}
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.62)_0%,rgba(7,9,13,.35)_38%,rgba(7,9,13,.88)_78%,#07090d_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_78%,rgba(0,102,204,.28),transparent_34%),radial-gradient(circle_at_88%_18%,rgba(255,92,0,.14),transparent_28%)]" />
        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-6 pb-16 pt-28 md:pb-20">
          <p className={`houston-hero-copy text-xs font-black uppercase tracking-[0.32em] text-[#7eb6ff] ${heroReady ? 'is-ready' : ''}`}>
            Houston Locals Guide
          </p>
          <h1 className={`houston-hero-copy delay-1 mt-5 max-w-4xl text-5xl font-black normal-case leading-[0.9] tracking-[-0.06em] text-white md:text-7xl lg:text-8xl ${heroReady ? 'is-ready' : ''}`}>
            A Houston Local’s <span className="text-brand">Winter Date Guide</span>
          </h1>
          <p className={`houston-hero-copy delay-2 mt-7 max-w-2xl text-lg leading-relaxed text-zinc-200 md:text-xl ${heroReady ? 'is-ready' : ''}`}>
            Budget-friendly, low-key, and alcohol-optional nights across Montrose, the Museum District, Rice, and Asiatown.
          </p>
          <div className={`houston-rule mt-10 h-px w-40 bg-brand ${heroReady ? 'is-ready' : ''}`} />
          <div className="mt-8 flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-[0.18em] text-zinc-400">
            <span className="inline-flex items-center gap-2 text-brand">
              <MapPin size={14} /> Houston, TX
            </span>
            <span>Winter 2026–2027</span>
            <span>$0–$25 evenings for two</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <div className="space-y-6 text-lg leading-relaxed text-zinc-300">
          {houstonGuideIntro.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </div>

        <nav aria-label="Guide sections" className="mt-12 border border-white/10 bg-white/[0.03] p-6 md:p-8">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-brand">On this page</p>
          <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm text-zinc-300">
            {houstonGuideSections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="transition-colors hover:text-brand">
                  {section.title}
                </a>
              </li>
            ))}
            <li>
              <a href="#faq" className="transition-colors hover:text-brand">
                Frequently asked questions
              </a>
            </li>
          </ol>
        </nav>

        <div className="mt-16 space-y-16">
          {houstonGuideSections.map((section) => (
            <GuideSectionBlock key={section.id} section={section} />
          ))}
        </div>

        <section id="faq" className="mt-16 scroll-mt-24 border-t border-white/10 pt-14">
          <h2 className="text-3xl font-black normal-case tracking-[-0.04em] text-white md:text-4xl">
            Frequently asked questions
          </h2>
          <div className="mt-8 space-y-8">
            {houstonGuideFaqs.map((item) => (
              <div key={item.question} className="border-t border-white/10 pt-8 first:border-t-0 first:pt-0">
                <h3 className="text-xl font-black normal-case tracking-[-0.03em] text-white">{item.question}</h3>
                <p className="mt-4 text-base leading-relaxed text-zinc-400">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-16 border-t border-white/10 pt-8 text-sm leading-relaxed text-zinc-500">
          <p>Hours, free windows, and seasonal dates change. Confirm details with venues before you go.</p>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-bold uppercase tracking-[0.16em]">
            <a href="/blog" className="text-zinc-300 transition-colors hover:text-brand">
              Travel notes
            </a>
            <a href="/texas-car-registration-guide" className="text-zinc-300 transition-colors hover:text-brand">
              Texas Car Registration Guide
            </a>
            <a href="/writing" className="text-zinc-300 transition-colors hover:text-brand">
              Writing
            </a>
            <a href="/whats-new" className="inline-flex items-center gap-2 text-zinc-300 transition-colors hover:text-brand">
              What’s new <ArrowRight size={14} />
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
}

function GuideSectionBlock({ section }: { section: GuideSection }) {
  return (
    <section id={section.id} className="scroll-mt-24 border-t border-white/10 pt-14">
      <h2 className="text-3xl font-black normal-case tracking-[-0.04em] text-white md:text-4xl">{section.title}</h2>
      <div className="mt-8 space-y-6 text-lg leading-relaxed text-zinc-300">
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 64)}>{paragraph}</p>
        ))}
        {section.bullets && section.bullets.length > 0 && (
          <ul className="list-disc space-y-2 pl-6 marker:text-brand">
            {section.bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        {section.table && (
          <div className="overflow-x-auto border border-white/10">
            <table className="min-w-[720px] w-full border-collapse text-left text-sm">
              <thead className="bg-white/[0.06] text-xs uppercase tracking-[0.12em] text-zinc-300">
                <tr>
                  {section.table.headers.map((header) => (
                    <th key={header} className="border-b border-white/10 px-4 py-4">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-zinc-400">
                {section.table.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, index) => (
                      <td key={`${row[0]}-${index}`} className={`border-b border-white/10 px-4 py-4 ${index === 0 ? 'font-bold text-white' : ''}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {section.itineraries && (
          <div className="space-y-6">
            {section.itineraries.map((item) => (
              <div key={item.title} className="border-l-2 border-brand bg-brand/5 px-6 py-5">
                <h3 className="text-xl font-black normal-case tracking-[-0.03em] text-white">{item.title}</h3>
                <p className="mt-2 text-sm font-bold uppercase tracking-[0.16em] text-brand">{item.cost}</p>
                <ol className="mt-4 list-decimal space-y-3 pl-5 text-base text-zinc-300">
                  {item.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
