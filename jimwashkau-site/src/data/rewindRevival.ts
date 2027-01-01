export const rewindRevivalPath = '/rewind-revival';
export const rewindRevivalAliases = ['/rewind'] as const;
export const rewindRevivalOrigin = 'https://www.jimwashkau.com';
export const rewindRevivalUrl = `${rewindRevivalOrigin}${rewindRevivalPath}`;
export const rewindRevivalHero = '/rewind-revival/concept-board.png';
export const rewindRevivalHeroAlt =
  'Rewind Revival visual concept board showing tape preservation, restoration, and social video services';
export const rewindRevivalEmail = 'contact@jimwashkau.com';
export const rewindRevivalMailto = `mailto:${rewindRevivalEmail}?subject=${encodeURIComponent('Rewind Revival quote request')}`;

export const rewindRevivalMeta = {
  title: 'Rewind Revival | VHS & Home Video Digitization',
  description:
    'Preserve VHS and VHS-C tapes first. MiniDV, Video8, Hi8, and other formats are assessed by request. Digitizing, optional restoration, and social-ready edits from $29 per tape.',
  headline: 'YOUR MEMORIES. A SECOND LIFE.',
  label: 'Rewind Revival',
  mark: 'VHS',
} as const;

export const rewindRevivalFormats =
  'VHS and VHS-C initially · MiniDV, Video8, Hi8, and other formats assessed by request';

export const rewindRevivalTrust = [
  'Your originals are returned',
  'Private digital delivery',
  'Restoration is optional',
  'Every tape handled with care',
] as const;

export const rewindRevivalServices = [
  {
    num: '01 / PRESERVE',
    title: 'Professional digitizing',
    body: 'Convert aging tapes into convenient MP4 files, with an archival-quality master retained as the preservation source.',
  },
  {
    num: '02 / RESTORE',
    title: 'Thoughtful enhancement',
    body: 'Deinterlacing, noise reduction, color correction, stabilization where practical, and careful upscaling for modern screens.',
  },
  {
    num: '03 / REIMAGINE',
    title: 'Ready to share',
    body: 'Turn the best moments into family highlight films, YouTube videos, Instagram Reels, and TikTok clips.',
  },
] as const;

export const rewindRevivalSteps = [
  {
    num: '01',
    title: 'Tell us what you have',
    body: 'Share tape formats, quantities, and any special requests. We confirm what can be processed.',
  },
  {
    num: '02',
    title: 'Drop off or ship',
    body: 'Each item is logged and inspected. We confirm the project scope before work begins.',
  },
  {
    num: '03',
    title: 'We digitize & restore',
    body: 'Your original footage is preserved first. Enhancements are made to a separate working copy.',
  },
  {
    num: '04',
    title: 'Enjoy your memories',
    body: 'Review your files, request agreed edits, and receive your digital delivery and original tapes.',
  },
] as const;

export type RewindRevivalPackage = {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  readonly priceNote: string;
  readonly summary: string;
  readonly featured?: boolean;
  readonly features: readonly string[];
  readonly cta: string;
};

export const rewindRevivalPackages: readonly RewindRevivalPackage[] = [
  {
    id: 'essential',
    name: 'Essential',
    price: 29,
    priceNote: '/ tape',
    summary: 'A dependable digital copy of your original footage.',
    features: [
      'Professional tape transfer',
      'MP4 digital delivery',
      'Original aspect ratio preserved',
      'Original tape returned',
    ],
    cta: 'Choose Essential',
  },
  {
    id: 'restored',
    name: 'Restored',
    price: 79,
    priceNote: '/ tape',
    summary: 'A cleaner, more watchable version for modern screens.',
    featured: true,
    features: [
      'Everything in Essential',
      'Deinterlacing and noise reduction',
      'Color and exposure correction',
      'Careful 1080p upscale when suitable',
    ],
    cta: 'Choose Restored',
  },
  {
    id: 'story-edit',
    name: 'Story Edit',
    price: 129,
    priceNote: '/ tape*',
    summary: 'Preservation plus a curated edit of standout moments.',
    features: [
      'Everything in Restored',
      'Curated highlights edit',
      'Simple titles and transitions',
      'Share-ready final video',
    ],
    cta: 'Choose Story Edit',
  },
];

export const rewindRevivalAddOns = [
  'AI colorization',
  'Advanced repair',
  '4K exports',
  'USB drives',
  'Social clips',
] as const;

export const rewindRevivalPromises = [
  'Original tapes are never discarded or recorded over.',
  'Enhancements are created separately from the untouched digital master.',
  'Private delivery by default. Public posting only with your written permission.',
  'AI-assisted colorization and enhancement are disclosed as interpretations, not historical fact.',
] as const;

export type RewindRevivalFaq = { readonly question: string; readonly answer: string };

export const rewindRevivalFaqs: readonly RewindRevivalFaq[] = [
  {
    question: 'What tape formats can you transfer?',
    answer:
      'VHS and VHS-C are the initial focus. MiniDV, Video8, Hi8, and other formats can be assessed by request. Tell us the format when you ask for a quote so we can confirm it can be processed.',
  },
  {
    question: 'Will every tape look HD after restoration?',
    answer:
      'No. Upscaling can make footage more suitable for modern displays, but it cannot recover detail that was not present in the original recording. Results vary with tape condition and source quality.',
  },
  {
    question: 'Can you colorize black-and-white footage?',
    answer:
      'AI-assisted colorization may be available as an optional service. Colors are estimates and should not be treated as historically accurate unless independently verified.',
  },
  {
    question: 'Do you post videos to my social accounts?',
    answer:
      'Social-ready editing can be provided. Publishing to any public account requires your explicit written approval and an agreed access method. Never send account passwords by email.',
  },
  {
    question: 'What if a tape is damaged or moldy?',
    answer:
      'Stop handling it and tell us about its condition. Some tapes need specialist assessment or may be unsafe to process with standard equipment. Additional fees or a decline may apply.',
  },
  {
    question: 'How long do you keep my files?',
    answer:
      'The retention and deletion schedule is stated with your order. Download and verify your files during that window, and ask if you need copies kept longer.',
  },
];

export function rewindRevivalQuoteMailto(options?: {
  tapes?: number;
  service?: string;
  amount?: string;
}) {
  const tapes = options?.tapes == null ? undefined : Math.max(1, Math.min(500, Math.round(options.tapes)));
  const service = options?.service;
  const amount = options?.amount;
  const body =
    tapes && service && amount
      ? `Hello, I would like a quote for ${tapes} tapes. Service: ${service}. Starting estimate: ${amount}. Please let me know next steps.`
      : 'Hello, I would like a quote for Rewind Revival tape digitizing. Please let me know next steps.';
  return `mailto:${rewindRevivalEmail}?subject=${encodeURIComponent('Rewind Revival quote request')}&body=${encodeURIComponent(body)}`;
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function buildRewindRevivalJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        name: 'Rewind Revival',
        url: rewindRevivalUrl,
        image: `${rewindRevivalOrigin}${rewindRevivalHero}`,
        description: rewindRevivalMeta.description,
        email: rewindRevivalEmail,
        areaServed: [
          { '@type': 'City', name: 'Las Vegas' },
          { '@type': 'AdministrativeArea', name: 'Nevada' },
        ],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Las Vegas',
          addressRegion: 'NV',
          addressCountry: 'US',
        },
        makesOffer: rewindRevivalPackages.map((item) => ({
          '@type': 'Offer',
          name: item.name,
          price: String(item.price),
          priceCurrency: 'USD',
          description: `${item.summary} Starting price ${item.priceNote.replace('/', 'per')}.`,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: rewindRevivalFaqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${rewindRevivalOrigin}/` },
          { '@type': 'ListItem', position: 2, name: 'Rewind Revival', item: rewindRevivalUrl },
        ],
      },
    ],
  };
}

export function rewindRevivalJsonLd() {
  return JSON.stringify(buildRewindRevivalJsonLd()).replaceAll('<', '\\u003c');
}

/** Crawlable HTML for bots and no-JS readers. React mounts the interactive page over the same root. */
export function renderRewindRevivalPage() {
  const services = rewindRevivalServices
    .map(
      (item) => `<article>
        <p>${escapeHtml(item.num)}</p>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.body)}</p>
      </article>`,
    )
    .join('\n      ');

  const steps = rewindRevivalSteps
    .map(
      (item) => `<div>
        <p>${escapeHtml(item.num)}</p>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.body)}</p>
      </div>`,
    )
    .join('\n      ');

  const packages = rewindRevivalPackages
    .map(
      (item) => `<article>
        <h3>${escapeHtml(item.name)}${item.featured ? ' — Most requested' : ''}</h3>
        <p>$${item.price} ${escapeHtml(item.priceNote)}</p>
        <p>${escapeHtml(item.summary)}</p>
        <ul>${item.features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join('')}</ul>
        <p><a href="#quote">${escapeHtml(item.cta)}</a></p>
      </article>`,
    )
    .join('\n      ');

  const faqs = rewindRevivalFaqs
    .map(
      (item) => `<div>
        <h3>${escapeHtml(item.question)}</h3>
        <p>${escapeHtml(item.answer)}</p>
      </div>`,
    )
    .join('\n      ');

  return `<div class="rewind-revival">
  <nav>
    <a href="${rewindRevivalPath}">Rewind Revival</a>
    <a href="#services">Services</a>
    <a href="#process">How it works</a>
    <a href="#pricing">Pricing</a>
    <a href="#faq">FAQ</a>
    <a href="#quote">Get an estimate</a>
    <a href="/">JimWashkau.com</a>
  </nav>
  <header>
    <p>Video preservation · Restoration · Storytelling</p>
    <h1>Your memories deserve a second life.</h1>
    <p>Those family tapes hold more than old footage. They hold voices, milestones, and moments you thought were gone. We bring them into today, carefully and beautifully.</p>
    <p>${escapeHtml(rewindRevivalFormats)}</p>
    <img src="${rewindRevivalHero}" alt="${escapeHtml(rewindRevivalHeroAlt)}" />
  </header>
  <p>${rewindRevivalTrust.map((item) => escapeHtml(item)).join(' · ')}</p>
  <section id="services">
    <h2>Preserve it. Restore it. Share it.</h2>
    <p>Start with a clean digital copy, then choose the level of restoration and storytelling that makes sense for your footage.</p>
    ${services}
  </section>
  <section id="process">
    <h2>Four steps. A lifetime of memories.</h2>
    <p>We keep the process clear, personal, and careful at every stage.</p>
    ${steps}
  </section>
  <section id="pricing">
    <h2>Choose the level of revival.</h2>
    <p>Per-tape starting prices. Final quotes depend on tape length, condition, format, and the work requested.</p>
    ${packages}
    <p>*Story Edit pricing is a starting point and may change with footage length and editing complexity. AI colorization, advanced repair, 4K exports, USB drives, and social clips are quoted as add-ons.</p>
  </section>
  <section id="quote">
    <h2>Get a quick starting estimate.</h2>
    <p>Choose a service level and enter an approximate quantity. Damaged, moldy, unusually long, or hard-to-play tapes may require a separate assessment. This is an estimate, not a confirmed order.</p>
    <p>Essential — $29/tape. Restored — $79/tape. Story Edit — from $129/tape.</p>
    <p><a href="${escapeHtml(rewindRevivalQuoteMailto())}">Request a quote</a></p>
  </section>
  <section>
    <h2>Your tapes are irreplaceable. We treat them that way.</h2>
    ${rewindRevivalPromises.map((item) => `<p>${escapeHtml(item)}</p>`).join('\n    ')}
  </section>
  <section>
    <h2>Better viewing. Same memories.</h2>
    <p>Old footage can benefit from careful cleanup, but no process can recreate detail that was never captured. We aim for natural, faithful results rather than an over-processed look.</p>
    <p>Restoration options may include deinterlacing, noise reduction, color balancing, stabilization, and resolution enhancement where the source supports it.</p>
  </section>
  <section id="faq">
    <h2>Frequently asked questions</h2>
    ${faqs}
  </section>
  <section id="contact">
    <h2>Some moments are too important to leave on a shelf.</h2>
    <p><a href="${escapeHtml(rewindRevivalMailto)}">Contact Rewind Revival</a> at ${escapeHtml(rewindRevivalEmail)}.</p>
    <p>Las Vegas, Nevada · Local drop-off and mail-in service planned</p>
  </section>
</div>`;
}
