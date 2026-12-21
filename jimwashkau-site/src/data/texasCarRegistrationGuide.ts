export const texasRegistrationPath = '/texas-car-registration-guide';
export const texasRegistrationAliases = ['/guides/texas-car-registration'] as const;
export const texasRegistrationOrigin = 'https://www.jimwashkau.com';
export const texasRegistrationUrl = `${texasRegistrationOrigin}${texasRegistrationPath}`;

export const texasRegistrationMeta = {
  title: 'Texas Car Registration Guide | Jim Washkau',
  description:
    'A practical Texas car registration guide: new-resident deadlines, insurance, emissions counties, county tax office visits, renewal, and how to replace a missing windshield sticker. Includes Houston Harris County locations.',
  headline: 'TEXAS CAR REGISTRATION.',
  label: 'Registration guide',
  mark: 'TX',
  published: '2026-12-21',
  modified: '2026-12-21',
} as const;

export type GuideFaq = { readonly question: string; readonly answer: string };

export const texasRegistrationFaqs: readonly GuideFaq[] = [
  {
    question: 'How long do new Texas residents have to register a car?',
    answer:
      'TxDMV says you have 30 days from the time you move to Texas to register your vehicle. After that, penalty fees may apply. Active-duty military and non-resident full-time students attending a Texas college or university are not required to register or title their vehicles in Texas.',
  },
  {
    question: 'Do I still need a safety inspection to register a car in Texas?',
    answer:
      'Not for most passenger vehicles. As of January 1, 2025, non-commercial vehicles no longer need a safety inspection before registration or renewal. You still pay a $7.50 inspection replacement fee at registration. Commercial vehicles still need a safety inspection. In 18 emissions counties, gasoline vehicles still need a passing emissions inspection.',
  },
  {
    question: 'What does it cost to replace a Texas registration sticker?',
    answer:
      'TxDMV lists a $6.50 replacement fee: $6 for the replacement plus a $0.50 automation fee. In Harris County the same $6.50 applies in person or by mail. Tell the county office if you never received the original sticker; the office may waive the fee in some cases.',
  },
  {
    question: 'Where can I get a new registration sticker in Houston?',
    answer:
      'Any Harris County Tax Office branch can handle vehicle registration. Two convenient Houston locations are Burnett Bayland at 6000 Chimney Rock Rd, Houston, TX 77081, and Palm Center at 5300 Griggs Rd, Houston, TX 77021. Harris County branches are open Monday, Tuesday, Thursday, and Friday from 8:00 a.m. to 4:30 p.m., and closed Wednesdays. Call 713-274-8000 before you go.',
  },
  {
    question: 'Can I renew Texas registration online?',
    answer:
      'Yes, if you already have Texas registration. You can renew up to 90 days before the sticker expires, or up to 12 months after expiration if you have not received a citation for expired registration. Renew through Texas by Texas or TxDMV. In an emissions county, the vehicle must pass the emissions inspection first. Allow up to about three weeks for the new sticker to arrive by mail.',
  },
];

type Table = { readonly headers: readonly string[]; readonly rows: readonly (readonly string[])[] };
type GuideLink = { readonly label: string; readonly href: string };

export type GuideSection = {
  readonly id: string;
  readonly title: string;
  readonly paragraphs: readonly string[];
  readonly bullets?: readonly string[];
  readonly table?: Table;
  readonly links?: readonly GuideLink[];
};

export const texasRegistrationIntro = [
  'Texas registration is handled by your county tax assessor-collector, not by a statewide DMV counter. TxDMV sets the rules, the county office issues the plates and windshield sticker, and DPS handles driver licenses. This guide walks through first-time Texas registration, yearly renewal, and the replacement-sticker steps TxDMV sent when a sticker never arrived.',
  'Fees, office hours, and inspection rules change. Treat the numbers here as a planning snapshot from TxDMV, Texas.gov, TCEQ, and the Harris County Tax Office as of December 2026, then confirm the total and the document list with your county office before you go.',
] as const;

export const texasRegistrationSections: readonly GuideSection[] = [
  {
    id: 'who-must-register',
    title: 'Who has to register, and when',
    paragraphs: [
      'Most vehicles driven on Texas public roads must be registered. New residents have 30 days from the move to register. If you buy a vehicle in Texas, the buyer must title it within 30 days of the sale. A dealer usually files that title application for you. A private-party buyer should go to the county tax office with the seller.',
      'You are not required to title an out-of-state vehicle in Texas, but first-time Texas registrants still complete Application for Texas Title and/or Registration (Form 130-U). If you keep the out-of-state title, check Registration Purposes Only on that form. New residents also need a Texas driver license from DPS within 90 days of moving.',
    ],
    bullets: [
      'New resident vehicle registration: 30 days after moving to Texas.',
      'Texas title transfer after a sale: 30 days from the date of sale.',
      'Texas driver license for new residents: 90 days after moving.',
      'Active-duty military and non-resident full-time students: not required to register or title in Texas.',
    ],
    links: [
      { label: 'TxDMV: New to Texas', href: 'https://www.txdmv.gov/motorists/new-to-texas' },
      { label: 'Form 130-U', href: 'https://www.txdmv.gov/sites/default/files/form_files/Form-130-U.pdf' },
      { label: 'County tax offices', href: 'https://www.txdmv.gov/tax-assessor-collectors/county-tax-offices' },
    ],
  },
  {
    id: 'insurance-inspection',
    title: 'Insurance and inspection before you register',
    paragraphs: [
      'Texas minimum liability insurance is $30,000 per injured person, $60,000 per accident, and $25,000 for property damage. Bring proof of coverage that meets those limits. Some out-of-state policies are accepted if the limits are high enough; insurance from a no-fault state is not accepted in Harris County.',
      'Non-commercial vehicles no longer need a Texas safety inspection. If the car is registered in an emissions county, a gasoline vehicle generally needs a passing emissions inspection before first registration or renewal. TCEQ says gasoline vehicles are inspected annually from age 2 through 24. Electric vehicles, diesel vehicles, motorcycles, and mopeds are not required to take the emissions test. New vehicles are exempt from emissions testing for the first two years. Proof of insurance is required at the inspection station.',
    ],
    bullets: [
      'Emissions counties: Bexar, Brazoria, Collin, Dallas, Denton, El Paso, Ellis, Fort Bend, Galveston, Harris, Johnson, Kaufman, Montgomery, Parker, Rockwall, Tarrant, Travis, and Williamson.',
      'Bexar County emissions testing began November 1, 2026.',
      'Harris County, including Houston, requires the emissions inspection.',
      'Commercial vehicles still need a commercial safety inspection in every county.',
    ],
    links: [
      { label: 'DPS inspection station locator', href: 'https://www.dps.texas.gov/apps/rsd/vi/VIactiveStationLocator/' },
      { label: 'TCEQ emissions program', href: 'https://www.tceq.texas.gov/airquality/mobilesource/vim/overview.html' },
      { label: 'Download a Vehicle Inspection Report', href: 'https://www.mytxcar.org' },
    ],
  },
  {
    id: 'first-registration',
    title: 'First Texas registration at the county tax office',
    paragraphs: [
      'First-time Texas registration is an in-person county tax office visit. Bring the title or out-of-state registration, a completed Form 130-U, current photo ID, proof of insurance, and payment. Vehicles last titled or registered out of state need VIN verification: the emissions inspection covers this in emissions counties, and Form 130-U has a self-certification checkbox when an inspection is not required. The old VTR-270 VIN form is obsolete.',
      'Some county offices require appointments. Harris County lets new residents walk in without an appointment from 8:00 a.m. to 1:00 p.m. on Monday, Tuesday, Thursday, and Friday, and offers appointment slots outside that window. Confirm photo-ID rules on the TxDMV photo-ID page, because first-time Texas registration ID rules have changed.',
    ],
    bullets: [
      'Title or out-of-state registration receipt.',
      'Completed Form 130-U. Check Registration Purposes Only if you are not surrendering the out-of-state title.',
      'Current driver license or other government-issued photo ID.',
      'Proof of current liability insurance meeting Texas minimums.',
      'Passing emissions Vehicle Inspection Report if the county office cannot see the inspection in the state database.',
      'Payment. Methods vary by county.',
    ],
    links: [
      { label: 'TxDMV photo ID requirements', href: 'https://www.txdmv.gov/photo-id-requirements' },
      { label: 'Harris County Tax Office', href: 'https://www.hctax.net/' },
      { label: 'Harris County auto appointments', href: 'https://www.hctax.net/auto/appointments/appointment' },
    ],
  },
  {
    id: 'fees',
    title: 'What Texas registration usually costs',
    paragraphs: [
      'Passenger cars and light trucks at 6,000 pounds or less pay a $50.75 base registration fee, plus $1 for TexasSure insurance verification, plus the $7.50 inspection replacement fee, plus local county fees. Texas.gov says most passenger vehicles total about $74 to $86 a year depending on county. Harris County lists $78.25 for most vehicles and light trucks at 6,000 pounds or less. Confirm your total on the renewal notice or with the county office.',
      'New residents who previously registered the vehicle in their own name in another state generally pay a one-time $90 new-resident tax instead of the 6.25% motor vehicle use tax. A private-party Texas purchase is taxed at 6.25% of the purchase price or standard presumptive value, whichever is higher. Fully electric cars and trucks at 10,000 pounds or less add $200 a year, or $400 when a new EV is issued two years of registration. A $20 late penalty applies after registration expires. You may drive up to five working days after expiration without penalty; after that, a citation can be up to $200.',
    ],
    table: {
      headers: ['Item', 'Typical amount', 'Notes'],
      rows: [
        ['Passenger vehicle, 6,000 lb or less', '$50.75 base', 'Plus $1 TexasSure and county fees'],
        ['Inspection replacement fee', '$7.50 / year', '$16.75 on a brand-new, never-registered vehicle'],
        ['Emissions inspection fee', '$2.75', 'Collected at registration in emissions counties'],
        ['Processing and handling', '$4.75', 'Shown on renewal notices'],
        ['Most passenger renewals', 'About $74–$86', 'Harris County lists $78.25 for many cars'],
        ['New-resident tax', '$90 once', 'If the vehicle was already registered in your name elsewhere'],
        ['Electric vehicle surcharge', '$200 / year', 'Hybrids are not charged this fee'],
        ['Replacement sticker or plates', '$6.50', '$6 replacement + $0.50 automation fee'],
        ['Late renewal penalty', '$20', 'After the registration expires'],
      ],
    },
    links: [
      { label: 'TxDMV registration fee chart', href: 'https://www.txdmv.gov/sites/default/files/body-files/FeeChart_1C.pdf' },
      { label: 'Texas.gov vehicle registration', href: 'https://www.texas.gov/licenses-ids-vehicles/vehicle-registration' },
    ],
  },
  {
    id: 'houston-offices',
    title: 'Houston tax office locations for a registration sticker',
    paragraphs: [
      'Harris County registration is handled at the Harris County Tax Office. If you live in Fort Bend, Montgomery, Brazoria, Galveston, or another nearby county, use that county’s tax office instead. The two Houston branches below are practical stops for a first sticker or a replacement sticker.',
      'All Harris County branches are open Monday, Tuesday, Thursday, and Friday from 8:00 a.m. to 4:30 p.m., and closed Wednesdays. The main auto line is 713-274-8000. Mail for Harris County auto renewals goes to Annette Ramirez, Harris County Tax Assessor-Collector, P.O. Box 4089, Houston, TX 77210-4089.',
    ],
    table: {
      headers: ['Office', 'Address', 'Hours'],
      rows: [
        [
          'Burnett Bayland',
          '6000 Chimney Rock Rd, Houston, TX 77081',
          'Mon, Tue, Thu, Fri 8:00 a.m.–4:30 p.m. Closed Wednesday',
        ],
        [
          'Palm Center',
          '5300 Griggs Rd, Houston, TX 77021',
          'Mon, Tue, Thu, Fri 8:00 a.m.–4:30 p.m. Closed Wednesday',
        ],
      ],
    },
    bullets: [
      'New residents can walk in at any Harris County branch from 8:00 a.m. to 1:00 p.m. on Monday, Tuesday, Thursday, and Friday.',
      'Outside walk-in hours, book a New Resident or title appointment.',
      'Renewals can also go through grocery-store partners, participating AAA offices, mail, or online.',
      'Card payments at Harris County branches add a vendor fee. Call for current payment options.',
    ],
    links: [
      { label: 'Harris County Tax Office locations', href: 'https://www.hctax.net/' },
      { label: 'Find any Texas county tax office', href: 'https://www.txdmv.gov/tax-assessor-collectors/county-tax-offices' },
    ],
  },
  {
    id: 'renewal',
    title: 'Renewing a Texas registration',
    paragraphs: [
      'You can renew up to 90 days before expiration, or up to 12 months after expiration if you have not been cited for expired registration. The expiration month stays the same. Online renewal is available through Texas by Texas or TxDMV using the renewal notice, or the plate number and last four digits of the VIN. Online payment has a two-business-day hold before the sticker prints, then up to about three weeks for mailing. The online receipt is temporary proof of registration.',
      'To renew by mail, send the renewal notice, proof of insurance, payment, and a copy of the emissions Vehicle Inspection Report if you live in an emissions county. In person, take the renewal notice and proof of insurance to the county tax office or an approved substation. If you lost the notice, use the plate number, VIN, or last year’s registration receipt. Track a mailed sticker at TxDMV.gov/track.',
    ],
    bullets: [
      'Put the new windshield sticker in the lower-left corner of the windshield.',
      'Sign up for eReminder at the county office so renewal notices also arrive by email.',
      'Update your address on the motor vehicle record when you move inside Texas.',
      'If you sold the vehicle, file a Vehicle Transfer Notification within 30 days.',
    ],
    links: [
      { label: 'Renew on TxDMV', href: 'https://www.txdmv.gov/motorists/register-your-vehicle' },
      { label: 'Track a registration sticker', href: 'https://www.txdmv.gov/track' },
    ],
  },
  {
    id: 'replacement-sticker',
    title: 'Replacing a missing or damaged registration sticker',
    paragraphs: [
      'If the original sticker never arrived, or the sticker is lost, stolen, or unreadable, request a replacement in person or by mail at any county tax office. TxDMV Customer Service lists these steps. Tell the office you did not receive the original sticker. The $6.50 fee is required, but the county may waive it in some cases.',
      'County offices differ: some are appointment-only, some have drive-through or drop-off, and some handle mail or phone requests. Call your county tax office before you go. Harris County issues replacement stickers and plates in person at any branch, or by mail with Form VTR-60. Another person can pick up a Harris County replacement if the owner signs form MV-454 and provides a copy of the driver license.',
    ],
    bullets: [
      'Completed Replacement Plates/Sticker Application (Form VTR-60), or vehicle information such as the VIN or license plate number. The form is required if you mail the request. In person, the county may accept vehicle information instead of the form.',
      'Copy of the owner’s current driver license or other government-issued photo ID. This is usually required in person.',
      '$6.50 replacement fee. By mail, pay with a check or money order payable to the county tax office. Cash is accepted in person. Ask the county which other methods they take. Do not mail cash.',
      'Harris County mail: send Form VTR-60 and a check or money order payable to Annette Ramirez, Harris County Tax Assessor-Collector, Attn: Supv. Renewals, 2nd Floor Auto, P.O. Box 4089, Houston, TX 77210-4089. Write “address change” in large letters on the form if you moved.',
      'If more than three weeks have passed since a Harris County mail or online renewal and the sticker still has not arrived, confirm the fees posted, then apply for the $6.50 replacement. Harris County mail help: 713-274-8301 or HCAuto@tax.hctx.net.',
    ],
    links: [
      { label: 'Form VTR-60', href: 'https://www.txdmv.gov/sites/default/files/form_files/VTR-60.pdf' },
      { label: 'County tax offices', href: 'https://www.txdmv.gov/tax-assessor-collectors/county-tax-offices' },
      { label: 'TxDMV photo ID requirements', href: 'https://www.txdmv.gov/photo-id-requirements' },
      { label: 'Ask TxDMV', href: 'mailto:AskDMV@TXDMV.gov' },
    ],
  },
  {
    id: 'buying-selling',
    title: 'Buying or selling a car in Texas',
    paragraphs: [
      'If you buy from a dealer, the dealer files the title application. Keep the receipt showing the vehicle was titled in your name. If you buy from an individual, take the signed title, Form 130-U with the sales price, insurance, and any lien release to the county tax office. Ask the seller to go with you so the office can check the title before you pay. Title processing takes at least 20 business days.',
      'Sellers should give the buyer a properly signed title with the date of sale and odometer reading, plus a signed Form 130-U. File a Vehicle Transfer Notification so later tickets and tolls do not stay on your record. As of July 1, 2025, Texas replaced temporary tags with metal plates under House Bill 718.',
    ],
    links: [
      { label: 'TxDMV: Buying or selling a vehicle', href: 'https://www.txdmv.gov/motorists/buying-or-selling-a-vehicle' },
    ],
  },
  {
    id: 'official-help',
    title: 'Official contacts',
    paragraphs: [
      'This page is a practical field guide, not a substitute for TxDMV, DPS, TCEQ, or your county tax office. For a missing sticker, replacement plates, or a county-specific payment question, contact TxDMV Consumer Relations or the county office that issued the registration.',
    ],
    bullets: [
      'TxDMV Consumer Relations: AskDMV@TXDMV.gov',
      'TxDMV phone: 512-465-3000 or 1-888-368-4689',
      'Harris County Tax Office auto: 713-274-8000 or HCAuto@tax.hctx.net',
      'TCEQ registration-denial hotline: 1-888-295-0141',
    ],
    links: [
      { label: 'TxDMV.gov', href: 'https://www.txdmv.gov/' },
      { label: 'Texas DPS driver licenses', href: 'https://www.dps.texas.gov/section/driver-license/moving-texas' },
    ],
  },
];

export function buildTexasRegistrationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${texasRegistrationUrl}#page`,
        url: texasRegistrationUrl,
        name: texasRegistrationMeta.title,
        description: texasRegistrationMeta.description,
        inLanguage: 'en',
        datePublished: texasRegistrationMeta.published,
        dateModified: texasRegistrationMeta.modified,
        isPartOf: {
          '@type': 'WebSite',
          name: 'JimWashkau.com',
          url: `${texasRegistrationOrigin}/`,
        },
        about: {
          '@type': 'AdministrativeArea',
          name: 'Texas',
        },
        author: { '@id': `${texasRegistrationOrigin}/#jim-washkau` },
      },
      {
        '@type': 'Person',
        '@id': `${texasRegistrationOrigin}/#jim-washkau`,
        name: 'Jim Washkau',
        url: `${texasRegistrationOrigin}/`,
        sameAs: [
          'https://www.linkedin.com/in/jimwashkau/',
          'https://github.com/JimWas',
          'https://x.com/JimWashkau',
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${texasRegistrationUrl}#faq`,
        url: texasRegistrationUrl,
        mainEntity: texasRegistrationFaqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
            author: { '@id': `${texasRegistrationOrigin}/#jim-washkau` },
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${texasRegistrationOrigin}/` },
          { '@type': 'ListItem', position: 2, name: 'Texas Car Registration Guide', item: texasRegistrationUrl },
        ],
      },
    ],
  };
}

export function texasRegistrationJsonLd() {
  return JSON.stringify(buildTexasRegistrationJsonLd()).replaceAll('<', '\\u003c');
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderTable(table: Table) {
  const cards = table.rows
    .map(
      (row) => `<div class="border border-white/10 bg-white/[0.03] p-5">
        ${row
          .map((cell, index) =>
            index === 0
              ? `<p class="text-lg font-black text-white">${escapeHtml(cell)}</p>`
              : `<p class="mt-2 text-sm leading-relaxed text-zinc-300"><span class="mr-2 text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-500">${escapeHtml(table.headers[index] ?? '')}</span>${escapeHtml(cell)}</p>`,
          )
          .join('')}
      </div>`,
    )
    .join('');

  return `<div class="space-y-4 md:hidden">${cards}</div>
    <div class="hidden overflow-x-auto border border-white/10 md:block">
      <table class="w-full border-collapse text-left text-sm">
        <thead class="bg-white/[0.06] text-xs uppercase tracking-[0.12em] text-zinc-300">
          <tr>${table.headers.map((header) => `<th class="border-b border-white/10 px-4 py-4">${escapeHtml(header)}</th>`).join('')}</tr>
        </thead>
        <tbody class="text-zinc-400">
          ${table.rows
            .map(
              (row) =>
                `<tr>${row
                  .map(
                    (cell, index) =>
                      `<td class="border-b border-white/10 px-4 py-4 align-top ${index === 0 ? 'font-bold text-white' : ''}">${escapeHtml(cell)}</td>`,
                  )
                  .join('')}</tr>`,
            )
            .join('')}
        </tbody>
      </table>
    </div>`;
}

/** Crawlable HTML for bots and no-JS readers. React mounts the interactive page over the same root. */
export function renderTexasRegistrationPage() {
  const toc = texasRegistrationSections
    .map(
      (section) =>
        `<li><a href="#${escapeHtml(section.id)}" class="text-zinc-300 hover:text-brand">${escapeHtml(section.title)}</a></li>`,
    )
    .join('');

  const sections = texasRegistrationSections
    .map((section) => {
      const paragraphs = section.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('\n      ');
      const bullets = section.bullets
        ? `<ul class="list-disc space-y-2 pl-6 marker:text-brand">${section.bullets
            .map((item) => `<li>${escapeHtml(item)}</li>`)
            .join('')}</ul>`
        : '';
      const table = section.table ? renderTable(section.table) : '';
      const links = section.links
        ? `<ul class="space-y-2 text-base">${section.links
            .map(
              (link) =>
                `<li><a href="${escapeHtml(link.href)}" class="font-bold text-brand hover:text-white">${escapeHtml(link.label)}</a></li>`,
            )
            .join('')}</ul>`
        : '';

      return `<section id="${escapeHtml(section.id)}" class="scroll-mt-24 border-t border-white/10 pt-14">
      <h2 class="text-3xl font-black normal-case tracking-[-0.04em] text-white md:text-4xl">${escapeHtml(section.title)}</h2>
      <div class="mt-8 space-y-6 text-lg leading-relaxed text-zinc-300">
      ${paragraphs}
      ${bullets}
      ${table}
      ${links}
      </div>
    </section>`;
    })
    .join('\n    ');

  const faqs = texasRegistrationFaqs
    .map(
      (item) => `<div class="border-t border-white/10 pt-8">
        <h3 class="text-xl font-black normal-case tracking-[-0.03em] text-white">${escapeHtml(item.question)}</h3>
        <p class="mt-4 text-base leading-relaxed text-zinc-400">${escapeHtml(item.answer)}</p>
      </div>`,
    )
    .join('\n      ');

  return `<div class="min-h-screen bg-[#07090d] text-white selection:bg-brand selection:text-white">
  <nav class="border-b border-white/10 bg-black/90">
    <div class="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
      <a href="/" class="text-lg font-black uppercase tracking-[-0.03em]">JimWashkau<span class="text-brand">.com</span></a>
      <a href="/whats-new" class="text-xs font-bold uppercase tracking-[0.18em] text-zinc-400 hover:text-white">What’s New</a>
    </div>
  </nav>
  <header class="relative isolate overflow-hidden border-b border-white/10 bg-[#07090d]">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_18%_78%,rgba(0,102,204,.28),transparent_34%),radial-gradient(circle_at_88%_18%,rgba(255,92,0,.14),transparent_28%)]"></div>
    <div class="relative z-10 mx-auto flex max-w-6xl flex-col justify-end px-6 pb-16 pt-28">
      <p class="text-xs font-black uppercase tracking-[0.32em] text-[#7eb6ff]">Texas Car Registration Guide</p>
      <h1 class="mt-5 max-w-4xl text-5xl font-black normal-case leading-[0.92] tracking-[-0.06em] text-white md:text-7xl">Register, renew, and <span class="text-brand">replace a sticker</span></h1>
      <p class="mt-7 max-w-2xl text-lg leading-relaxed text-zinc-200">Deadlines, insurance, emissions counties, county tax office visits, yearly fees, and the Houston offices that issue Harris County stickers.</p>
    </div>
  </header>
  <main class="mx-auto max-w-3xl px-6 py-16 md:py-24">
    <div class="space-y-6 text-lg leading-relaxed text-zinc-300">
      ${texasRegistrationIntro.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('\n      ')}
    </div>
    <nav aria-label="Guide sections" class="mt-12 border border-white/10 bg-white/[0.03] p-6 md:p-8">
      <p class="text-xs font-black uppercase tracking-[0.25em] text-brand">On this page</p>
      <ol class="mt-5 list-decimal space-y-3 pl-5 text-sm">${toc}</ol>
    </nav>
    <div class="mt-16 space-y-16">${sections}</div>
    <section id="faq" class="mt-16 scroll-mt-24 border-t border-white/10 pt-14">
      <h2 class="text-3xl font-black normal-case tracking-[-0.04em] text-white md:text-4xl">Frequently asked questions</h2>
      <div class="mt-8 space-y-8">${faqs}</div>
    </section>
    <footer class="mt-16 border-t border-white/10 pt-8 text-sm leading-relaxed text-zinc-500">
      <p>Rules, fees, and office hours change. Confirm details with TxDMV and your county tax office before you go.</p>
      <p class="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-bold uppercase tracking-[0.16em]">
        <a href="/houston-locals-guide" class="text-zinc-300 hover:text-brand">Houston Locals Guide</a>
        <a href="/blog" class="text-zinc-300 hover:text-brand">Travel notes</a>
        <a href="/whats-new" class="text-zinc-300 hover:text-brand">What’s new</a>
      </p>
    </footer>
  </main>
</div>`;
}
