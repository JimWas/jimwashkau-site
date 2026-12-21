import { useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import {
  texasRegistrationFaqs,
  texasRegistrationIntro,
  texasRegistrationJsonLd,
  texasRegistrationSections,
  type GuideSection,
} from './data/texasCarRegistrationGuide';

export default function TexasCarRegistrationGuide() {
  useEffect(() => {
    const id = 'texas-registration-jsonld';
    let tag = document.getElementById(id) as HTMLScriptElement | null;
    if (!tag) {
      tag = document.createElement('script');
      tag.id = id;
      tag.type = 'application/ld+json';
      document.head.appendChild(tag);
    }
    tag.text = texasRegistrationJsonLd();
    return () => tag?.remove();
  }, []);

  return (
    <div className="min-h-screen bg-[#07090d] text-white selection:bg-brand selection:text-white">
      <Analytics />

      <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
          <a href="/" className="text-lg font-black uppercase tracking-[-0.03em]">
            JimWashkau<span className="text-brand">.com</span>
          </a>
          <div className="flex items-center gap-5">
            <a href="/houston-locals-guide" className="hidden text-xs font-bold uppercase tracking-[0.18em] text-zinc-400 transition-colors hover:text-white sm:inline">
              Houston guide
            </a>
            <a href="/whats-new" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-zinc-400 transition-colors hover:text-white">
              <ArrowLeft size={15} /> What’s New
            </a>
          </div>
        </div>
      </nav>

      <header className="relative isolate overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_78%,rgba(0,102,204,.28),transparent_34%),radial-gradient(circle_at_88%_18%,rgba(255,92,0,.14),transparent_28%)]" />
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col justify-end px-6 pb-16 pt-32 md:pb-20 md:pt-40">
          <p className="text-xs font-black uppercase tracking-[0.32em] text-[#7eb6ff]">Texas Car Registration Guide</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-black normal-case leading-[0.9] tracking-[-0.06em] text-white md:text-7xl lg:text-8xl">
            Register, renew, and <span className="text-brand">replace a sticker</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-zinc-200 md:text-xl">
            Deadlines, insurance, emissions counties, county tax office visits, yearly fees, and the Houston offices that issue Harris County stickers.
          </p>
          <div className="mt-10 h-px w-40 bg-brand" />
          <div className="mt-8 flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-[0.18em] text-zinc-400">
            <span className="inline-flex items-center gap-2 text-brand">
              <MapPin size={14} /> Texas
            </span>
            <span>Updated December 2026</span>
            <span>New residents: 30 days</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <div className="space-y-6 text-lg leading-relaxed text-zinc-300">
          {texasRegistrationIntro.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </div>

        <nav aria-label="Guide sections" className="mt-12 border border-white/10 bg-white/[0.03] p-6 md:p-8">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-brand">On this page</p>
          <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm text-zinc-300">
            {texasRegistrationSections.map((section) => (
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
          {texasRegistrationSections.map((section) => (
            <GuideSectionBlock key={section.id} section={section} />
          ))}
        </div>

        <section id="faq" className="mt-16 scroll-mt-24 border-t border-white/10 pt-14">
          <h2 className="text-3xl font-black normal-case tracking-[-0.04em] text-white md:text-4xl">
            Frequently asked questions
          </h2>
          <div className="mt-8 space-y-8">
            {texasRegistrationFaqs.map((item) => (
              <div key={item.question} className="border-t border-white/10 pt-8 first:border-t-0 first:pt-0">
                <h3 className="text-xl font-black normal-case tracking-[-0.03em] text-white">{item.question}</h3>
                <p className="mt-4 text-base leading-relaxed text-zinc-400">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-16 border-t border-white/10 pt-8 text-sm leading-relaxed text-zinc-500">
          <p>Rules, fees, and office hours change. Confirm details with TxDMV and your county tax office before you go.</p>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-bold uppercase tracking-[0.16em]">
            <a href="/houston-locals-guide" className="text-zinc-300 transition-colors hover:text-brand">
              Houston Locals Guide
            </a>
            <a href="/blog" className="text-zinc-300 transition-colors hover:text-brand">
              Travel notes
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
          <>
            <div className="space-y-4 md:hidden">
              {section.table.rows.map((row) => (
                <div key={row[0]} className="border border-white/10 bg-white/[0.03] p-5">
                  {row.map((cell, index) => (
                    <p key={`${row[0]}-${index}`} className={index === 0 ? 'text-lg font-black text-white' : 'mt-2 text-sm leading-relaxed text-zinc-300'}>
                      {index === 0 ? cell : (
                        <>
                          <span className="mr-2 text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-500">{section.table?.headers[index]}</span>
                          {cell}
                        </>
                      )}
                    </p>
                  ))}
                </div>
              ))}
            </div>
            <div className="hidden overflow-x-auto border border-white/10 md:block">
              <table className="w-full border-collapse text-left text-sm">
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
                        <td key={`${row[0]}-${index}`} className={`border-b border-white/10 px-4 py-4 align-top ${index === 0 ? 'font-bold text-white' : ''}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
        {section.links && section.links.length > 0 && (
          <ul className="space-y-2 text-base">
            {section.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-bold text-brand hover:text-white"
                  {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
