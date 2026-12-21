export type WritingLink = { readonly text: string; readonly href: string };

export type WritingEntry = {
  readonly id: string;
  readonly topic: string;
  readonly question: string;
  readonly paragraphs: readonly string[];
};

export type WritingContent = {
  readonly kicker: string;
  readonly headline: string;
  readonly author: string;
  readonly description: string;
  readonly intro: string;
  readonly entries: readonly WritingEntry[];
  readonly links: readonly WritingLink[];
};

const origin = 'https://www.jimwashkau.com';
const pageUrl = `${origin}/writing`;

export function linkify(text: string, links: readonly WritingLink[]) {
  const sorted = links.filter((link) => link.text.length > 0).sort((a, b) => b.text.length - a.text.length);
  const parts: { text: string; href?: string }[] = [];
  let rest = text;

  while (rest.length > 0) {
    let nearest: { index: number; link: WritingLink } | null = null;
    for (const link of sorted) {
      const index = rest.indexOf(link.text);
      if (index !== -1 && (nearest === null || index < nearest.index)) nearest = { index, link };
    }
    if (!nearest || nearest.link.text.length === 0) {
      parts.push({ text: rest });
      break;
    }
    if (nearest.index > 0) parts.push({ text: rest.slice(0, nearest.index) });
    parts.push({ text: nearest.link.text, href: nearest.link.href });
    rest = rest.slice(nearest.index + nearest.link.text.length);
  }

  return parts;
}

export function buildWritingJsonLd(writing: WritingContent) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${pageUrl}#page`,
        url: pageUrl,
        name: 'Questions & Writing Samples | Jim Washkau',
        description: writing.description,
        inLanguage: 'en',
        datePublished: '2026-12-09',
        dateModified: '2026-12-09',
        isPartOf: {
          '@type': 'WebSite',
          name: 'JimWashkau.com',
          url: `${origin}/`,
        },
        mainEntity: { '@id': `${origin}/#jim-washkau` },
      },
      {
        '@type': 'Person',
        '@id': `${origin}/#jim-washkau`,
        name: writing.author,
        url: `${origin}/`,
        sameAs: [
          'https://www.linkedin.com/in/jimwashkau/',
          'https://github.com/JimWas',
          'https://x.com/JimWashkau',
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#questions`,
        url: pageUrl,
        mainEntity: writing.entries.map((entry) => ({
          '@type': 'Question',
          name: entry.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: entry.paragraphs.join('\n\n'),
            author: { '@id': `${origin}/#jim-washkau` },
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Writing', item: pageUrl },
        ],
      },
    ],
  };
}

export function writingJsonLd(writing: WritingContent) {
  return JSON.stringify(buildWritingJsonLd(writing)).replaceAll('<', '\\u003c');
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function linkedHtml(text: string, links: readonly WritingLink[]) {
  return linkify(text, links).map((part) => {
    const safe = escapeHtml(part.text);
    if (!part.href) return safe;
    return `<a href="${escapeHtml(part.href)}" class="text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand" target="_blank" rel="noopener noreferrer">${safe}</a>`;
  }).join('');
}

export function renderWritingPage(writing: WritingContent) {
  const questions = writing.entries.map((entry, index) => `
    <li>
      <a href="#${escapeHtml(entry.id)}" class="group grid grid-cols-[auto_1fr] gap-4">
        <span class="pt-1 font-mono text-sm text-brand">0${index + 1}</span>
        <span>
          <span class="block text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-500">${escapeHtml(entry.topic)}</span>
          <span class="mt-2 block text-base font-bold normal-case leading-snug tracking-normal text-white group-hover:text-brand">${escapeHtml(entry.question)}</span>
        </span>
      </a>
    </li>`).join('');

  const articles = writing.entries.map((entry) => `
    <article id="${escapeHtml(entry.id)}" class="scroll-mt-8 border-t border-white/10 pt-12">
      <p class="text-xs font-black uppercase tracking-[0.25em] text-brand">${escapeHtml(entry.topic)}</p>
      <h2 class="mt-4 text-3xl font-black normal-case leading-tight tracking-[-0.03em] text-white md:text-4xl">${escapeHtml(entry.question)}</h2>
      <div class="mt-8 space-y-6 text-lg leading-relaxed text-zinc-300">
        ${entry.paragraphs.map((paragraph) => `<p>${linkedHtml(paragraph, writing.links)}</p>`).join('\n        ')}
      </div>
    </article>`).join('');

  return `<div class="min-h-screen bg-[#080808] text-white selection:bg-brand selection:text-white">
  <nav class="border-b border-white/10 bg-black/90">
    <div class="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
      <a href="/" class="text-lg font-black uppercase tracking-[-0.03em]">JimWashkau<span class="text-brand">.com</span></a>
      <a href="/" class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-zinc-400 hover:text-white">← Home</a>
    </div>
  </nav>
  <main class="mx-auto max-w-3xl px-6 py-16 md:py-24">
    <header>
      <p class="text-xs font-black uppercase tracking-[0.3em] text-brand">${escapeHtml(writing.kicker)}</p>
      <h1 class="mt-5 text-5xl font-black normal-case leading-[0.94] tracking-[-0.05em] text-white md:text-7xl">Questions I have <span class="text-brand">been asked</span></h1>
      <p class="mt-8 text-lg leading-relaxed text-zinc-400">${escapeHtml(writing.intro)}</p>
      <p class="mt-6 text-sm leading-relaxed text-zinc-500">By <a href="/" class="font-bold text-white hover:text-brand">${escapeHtml(writing.author)}</a> · <a href="https://www.linkedin.com/in/jimwashkau/" class="font-bold text-white hover:text-brand" target="_blank" rel="noopener noreferrer">LinkedIn</a></p>
    </header>
    <nav aria-label="Questions on this page" class="mt-12 border border-white/10 bg-white/[0.03] p-6 md:p-8">
      <p class="text-xs font-black uppercase tracking-[0.25em] text-brand">On this page</p>
      <ol class="mt-6 space-y-6">${questions}
      </ol>
    </nav>
    <div class="mt-16 space-y-16">${articles}
    </div>
    <footer class="mt-16 border-t border-white/10 pt-8 text-sm leading-relaxed text-zinc-500">
      <p>These are Jim Washkau’s own answers, kept in his words from his work at Swets.</p>
      <p class="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-bold uppercase tracking-[0.16em]">
        <a href="/blog" class="text-zinc-300 hover:text-brand">Travel notes</a>
        <a href="/houston-locals-guide" class="text-zinc-300 hover:text-brand">Houston Locals Guide</a>
        <a href="/texas-car-registration-guide" class="text-zinc-300 hover:text-brand">Texas Car Registration Guide</a>
        <a href="/whats-new" class="text-zinc-300 hover:text-brand">What’s new</a>
        <a href="mailto:contact@jimwashkau.com" class="text-zinc-300 hover:text-brand">Contact</a>
      </p>
    </footer>
  </main>
</div>`;
}
