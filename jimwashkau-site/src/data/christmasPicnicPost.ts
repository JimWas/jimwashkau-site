export const picnicPostPath = '/blog/houston-christmas-picnic-skyline';
export const picnicPostOrigin = 'https://www.jimwashkau.com';
export const picnicPostUrl = `${picnicPostOrigin}${picnicPostPath}`;
export const picnicPostHero = '/blog/houston-christmas-picnic-skyline/hero.jpg';
export const picnicPostHeroAlt =
  'Downtown Houston skyline rising beyond Buffalo Bayou Park, with the bayou and a park path in the foreground';
export const picnicPostMap = '/blog/houston-christmas-picnic-skyline/map.jpg';
export const picnicPostMapAlt =
  'Map of Houston Christmas Day picnic spots, numbered from Buffalo Bayou Park to the PNC Roof Garden';

export const picnicPostMeta = {
  title: 'The Best Spots for a Christmas Day Picnic with a Skyline View in Houston | Jim Washkau',
  description:
    'A Houston Christmas Day picnic guide to skyline lawns at Buffalo Bayou Park, Eleanor Tinsley Park, Hogg Park, Skylawn, and the PNC Roof Garden, plus Hermann Park holiday closures.',
  headline: 'CHRISTMAS DAY PICNIC. SKYLINE VIEW.',
  label: 'Houston picnic notes',
  mark: 'HTX',
  published: '2026-12-24',
  modified: '2026-12-24',
} as const;

export type PicnicSpot = {
  readonly id: string;
  readonly number: number;
  readonly name: string;
  readonly address: string;
  readonly lat: number;
  readonly lon: number;
  readonly image?: string;
  readonly imageAlt?: string;
  readonly imageCaption?: string;
  readonly vibe: string;
  readonly features: string;
  readonly hours: string;
  readonly christmas: string;
};

export const picnicIntro = [
  'While many cities bundle up indoors for the holidays, Houston often gifts us with mild December afternoons—making a Christmas Day picnic one of the best ways to celebrate. National Weather Service normals for Bush Intercontinental Airport put December’s average high at 65.3°F and average low at 45.6°F. Packing a thermos of hot cocoa, some holiday leftovers, and a blanket to enjoy the downtown skyline is a low-stress, memorable way to spend the day.',
  'Because Christmas Day is a major holiday, open public parks are the most reliable bet. Rooftop gardens attached to commercial buildings or museums keep their own holiday schedules, and a few of those spaces do not allow a packed picnic. The hours below were checked against official pages in December 2026. Posted signs can still change, so confirm before you go.',
] as const;

export const picnicSpots: readonly PicnicSpot[] = [
  {
    id: 'buffalo-bayou-park',
    number: 1,
    name: 'Buffalo Bayou Park',
    address: 'Shepherd Drive to Sabine Street, between Allen Parkway and Memorial Drive. Visitor center: 105-B Sabine Street.',
    lat: 29.7618,
    lon: -95.3833,
    image: '/blog/houston-christmas-picnic-skyline/bayou-downtown.jpg',
    imageAlt: 'Downtown Houston skyline seen from Rosemont Bridge in Buffalo Bayou Park',
    imageCaption: 'Downtown Houston from Rosemont Bridge in Buffalo Bayou Park. Photo: LithiumAneurysm, CC BY-SA 4.0.',
    vibe: 'Classic, expansive, and picturesque. Buffalo Bayou Partnership describes this as the 160-acre green space just west of downtown, and it remains the most iconic place in the city to sit with the skyline in front of you.',
    features:
      'Wide lawns for blankets, hike-and-bike trails, gardens, and picnic spots along the water. The Lee & Joe Jamail Skatepark, at 103 Sabine Street, is a short walk for a post-lunch stroll. City skatepark hours for August 15, 2026 through May 31, 2027 are 9:00 a.m. to 10:00 p.m. daily.',
    hours:
      'Buffalo Bayou Partnership lists the park as open daily. Lighted areas are open 6:00 a.m. to 11:00 p.m. Other areas are open dawn to dusk. That leaves room for a quiet morning coffee, an afternoon meal, or a late-afternoon look at the towers. The Visitor Center at The Water Works is listed as open daily, 9:00 a.m. to 6:00 p.m.',
    christmas:
      'The partnership’s visitor pages list the park as open daily and do not publish a separate Christmas Day closure for the lawns and trails. The Buffalo Bayou Park Cistern is closed December 24, December 25, and January 1. Park rules prohibit alcoholic beverages and glass containers, and cooking is permitted only in designated fixed barbecue grills. Buffalo Bayou Partnership’s permits page says a group picnic needs a permit if there are more than 9 participants, or if props, tables, or tents are set up.',
  },
  {
    id: 'eleanor-tinsley-park',
    number: 2,
    name: 'Eleanor Tinsley Park',
    address: '3600 Allen Parkway, Houston, TX 77019',
    lat: 29.76123,
    lon: -95.37824,
    image: '/blog/houston-christmas-picnic-skyline/eleanor-tinsley.jpg',
    imageAlt: 'Green lawn and Eleanor Tinsley Park sign along a park path',
    imageCaption: 'Eleanor Tinsley Park lawn and sign. Photo: WhisperToMe, CC0.',
    vibe: 'Lively yet spacious. Nestled along Allen Parkway, this park-within-a-park is known for rolling green lawns that face downtown and give photographers a wide view of the skyline.',
    features:
      'The signature lawn, running trails, and room to spread out. Buffalo Bayou Partnership notes the Bud Light Amphitheater lawn, the open-air Nau Family Pavilion, Eleanor Tinsley Garden, and the nearby Jane Gregory Garden.',
    hours:
      'Eleanor Tinsley Park follows Buffalo Bayou Park hours: open daily, lighted areas 6:00 a.m. to 11:00 p.m., and other areas dawn to dusk.',
    christmas:
      'No separate Christmas Day closure for Eleanor Tinsley Park was published on the Buffalo Bayou Partnership pages reviewed for this guide. Confirm posted signs on the day, especially if you plan to stay after dusk.',
  },
  {
    id: 'nau-family-pavilion',
    number: 3,
    name: 'Nau Family Pavilion',
    address: '1550 Allen Parkway, Houston, TX 77019, in Eleanor Tinsley Park',
    lat: 29.76178,
    lon: -95.37925,
    image: '/blog/houston-christmas-picnic-skyline/sabine-bridge.jpg',
    imageAlt: 'Sabine Street Bridge and the Buffalo Bayou Park trail near downtown Houston',
    imageCaption:
      'Sabine Street Bridge at the east end of Buffalo Bayou Park, a short walk from Eleanor Tinsley Park. Photo: Ed Uthman, CC BY 3.0.',
    vibe: 'Convenient and comfortable for families or small groups that want a structured table or shade instead of a blanket on the grass.',
    features:
      'The open-air pavilion sits in Eleanor Tinsley Park, with the surrounding lawns, trails, and downtown views close by.',
    hours:
      'Buffalo Bayou Partnership’s pavilion page lists the address at 1550 Allen Parkway and does not publish separate walk-up hours. Access follows Buffalo Bayou Park hours.',
    christmas:
      'No pavilion-specific Christmas Day schedule was published on the pages reviewed. If you hope to use the pavilion itself, check with Buffalo Bayou Partnership; the surrounding park lawns remain the simpler Christmas Day picnic plan.',
  },
  {
    id: 'the-mount',
    number: 4,
    name: 'The Mount at McGovern Centennial Gardens',
    address: '1500 Hermann Drive, Houston, TX 77004, inside Hermann Park',
    lat: 29.72113,
    lon: -95.38739,
    image: '/blog/houston-christmas-picnic-skyline/the-mount.jpg',
    imageAlt: 'View from The Mount across McGovern Centennial Gardens toward Museum District towers',
    imageCaption:
      'Looking down the Centennial Green from The Mount. Photo: Kevin Paniagua, CC BY-SA 4.0.',
    vibe: 'Scenic and distinctive. Hermann Park Conservancy describes a 30-foot garden mount in McGovern Centennial Gardens. From the top, the view looks across the gardens toward the Museum District.',
    features:
      'Raised grassy terrain and a spiral path, a refreshing change from Houston’s flatter park lawns. From the top, the view looks across the gardens toward Museum District towers.',
    hours:
      'McGovern Centennial Gardens are open 9:00 a.m. to 5:00 p.m. in fall and winter, with last entry at 4:45 p.m. Hermann Park itself is open 6:00 a.m. to 11:00 p.m. daily.',
    christmas:
      'Hermann Park Conservancy lists McGovern Centennial Gardens as closed on Thanksgiving and Christmas Day. The Mount sits inside those gardens, so it is not a Christmas Day picnic stop under the published schedule. Hermann Park’s grounds stay on the 6:00 a.m. to 11:00 p.m. schedule. The Conservancy also lists the railroad, carousel, pedal boats, cafes, and the play and water gardens in The Commons as closed on Christmas Day.',
  },
  {
    id: 'hogg-park',
    number: 5,
    name: 'Hogg Park',
    address: '2211 South Street, Houston, TX 77009',
    lat: 29.77698,
    lon: -95.36706,
    vibe: 'Relaxed, quiet, and local. City of Houston records list Hogg Park at 2211 South Street, north of downtown, as a 2.337-acre park. Pin 5 on the map marks the park.',
    features:
      'A laid-back community park for a peaceful holiday meal when the larger bayou lawns feel busy. The city park listing does not describe a skyline overlook, so check the view on site if the downtown towers are the reason for the stop.',
    hours:
      'Houston Parks and Recreation lists city park hours as dawn to dusk unless other hours are posted, with exceptions for parks that have lighted sports fields. Hogg Park does not publish a separate schedule on the city park inventory. Daylight is the practical window for a picnic.',
    christmas:
      'No Christmas Day closure for Hogg Park was published in the city park notices reviewed. City park rules prohibit glass containers and, unless a park says otherwise, alcohol. Confirm any posted sign when you arrive.',
  },
  {
    id: 'skylawn',
    number: 6,
    name: 'Skylawn at POST Houston',
    address: '401 Franklin Street, Houston, TX 77201',
    lat: 29.76614,
    lon: -95.36454,
    image: '/blog/houston-christmas-picnic-skyline/post-houston.jpg',
    imageAlt: 'The former downtown Houston post office building that now houses POST Houston',
    imageCaption:
      'The former Barbara Jordan Post Office at 401 Franklin Street, now POST Houston, photographed before the POST renovation. Photo: WhisperToMe, public domain.',
    vibe: 'A five-acre rooftop park on the historic POST Houston building, with lawns, walkways, and a front-row view of the downtown skyline.',
    features:
      'POST describes Skylawn as a rooftop park and farm with views of downtown. From November 6, 2026 through January 10, 2027, the roof is also the site of Winter Wonderlawn.',
    hours:
      'POST Houston lists regular hours of 11:00 a.m. to 9:00 p.m. Sunday through Wednesday, and 11:00 a.m. to 10:00 p.m. Thursday through Saturday. During Winter Wonderlawn, POST says the rooftop is cleared at 4:30 p.m. and opens at 5:00 p.m., and rooftop access after 5:00 p.m. requires a ticket. After Thanksgiving, published tickets are $12 Monday through Thursday and $19 Friday through Sunday, with children 6 and under free.',
    christmas:
      'Christmas Day 2026 falls on a Friday, inside the Winter Wonderlawn dates. POST pages reviewed for this guide do not list a separate Christmas Day closure. Confirm the day’s rooftop schedule, ticket rules, and food policy before you go. POST event pages for Skylawn list “No Non-POST food or beverages,” so a packed picnic basket may not be allowed.',
  },
  {
    id: 'pnc-roof-garden',
    number: 7,
    name: 'PNC Roof Garden',
    address: '5101 Montrose Boulevard, Houston, TX 77006, on the Glassell School of Art',
    lat: 29.72795,
    lon: -95.39068,
    image: '/blog/houston-christmas-picnic-skyline/glassell.jpg',
    imageAlt: 'Glassell School of Art building at the Museum of Fine Arts, Houston',
    imageCaption:
      'The Glassell School of Art, whose walkable roof holds the PNC Roof Garden. Photo: WhisperToMe, CC0.',
    vibe: 'An elevated green roof in the Museum District, associated with the Museum of Fine Arts, Houston. MFAH describes the PNC Roof Garden as a sloping, walkable roof with views of the museum campus and the city.',
    features:
      'The garden continues The Brown Foundation, Inc. Plaza up the Glassell roof. MFAH lists the outdoor spaces as free and open to the public.',
    hours:
      'The Glassell Studio School page lists PNC Roof Garden hours of 8:00 a.m. to 6:00 p.m. on Sunday, 8:00 a.m. to 10:00 p.m. Monday through Friday, and 8:00 a.m. to 6:00 p.m. on Saturday. Confirm those hours with MFAH before visiting, because campus pages are not identical.',
    christmas:
      'MFAH’s Christmas Day notice says the museum buildings, Bayou Bend, and Rienzi are closed on Christmas Day, and that the outdoor spaces—including the PNC Roof Garden—are open every day. MFAH visiting guidelines also say outside food or drink is not permitted. Treat this as a skyline walk with museum-campus rules, and confirm holiday access before you go.',
  },
];

export const picnicTips = [
  'Bring layers. Houston weather in late December can swing from a mild afternoon to a breeze once the sun drops behind the buildings. December’s average low is in the mid-40s°F.',
  'Pack it in, pack it out. An extra trash bag helps keep the lawns clean on a holiday. Buffalo Bayou Park rules also ask visitors to leave no trace and to dispose of trash in the receptacles.',
  'Arrive for golden hour. Aim to set up about an hour before sunset so the glass towers catch the late light before the city lights come on.',
  'Match the food to the place. Public park lawns are the practical picnic choice. MFAH does not allow outside food or drink, and POST’s Skylawn event pages prohibit non-POST food and beverages. Buffalo Bayou Park also prohibits alcohol and glass containers.',
] as const;

export const picnicSources = [
  { label: 'Buffalo Bayou Park', href: 'https://buffalobayou.org/location/buffalo-bayou-park/' },
  { label: 'Buffalo Bayou visitor information', href: 'https://buffalobayou.org/visitor-information/' },
  { label: 'Buffalo Bayou Park permits', href: 'https://buffalobayou.org/permits/' },
  { label: 'Nau Family Pavilion', href: 'https://buffalobayou.org/venue/nau-family-pavilion/' },
  { label: 'Hermann Park hours', href: 'https://hermannpark.org/hours/' },
  { label: 'McGovern Centennial Gardens', href: 'https://hermannpark.org/visit/mcgovern-centennial-gardens/' },
  { label: 'McGovern Centennial Gardens overview', href: 'https://hermannpark.org/place/mcgovern-centennial-gardens/' },
  { label: 'City of Houston park sites', href: 'https://www.houstontx.gov/parks/parksitesg-n' },
  { label: 'Houston Parks inventory', href: 'https://houstontx.gov/parks/pdfs/HPARDInventory.pdf' },
  { label: 'Houston park rules and hours', href: 'https://www.houstontx.gov/parks/parkrules' },
  { label: 'Lee & Joe Jamail Skatepark', href: 'https://houstontx.gov/parks/skateparks' },
  { label: 'Skylawn at POST Houston', href: 'https://www.posthtx.com/skylawn' },
  { label: 'Winter Wonderlawn', href: 'https://www.posthtx.com/program/winter-wonderlawn-26' },
  { label: 'MFAH Christmas Day notice', href: 'https://www.mfah.org/events/museum-closed-today' },
  { label: 'MFAH visiting guidelines', href: 'https://www.mfah.org/visit/visiting-guidelines' },
  { label: 'PNC Roof Garden hours on the Glassell Studio School page', href: 'https://www.mfah.org/learn/glassell-studio-school' },
  { label: 'National Weather Service Houston climate normals', href: 'https://www.weather.gov/hgx/climate_iah_normals_summary' },
] as const;

export type PicnicCredit = {
  readonly text: string;
  readonly sourceHref?: string;
  readonly license?: string;
  readonly licenseHref?: string;
};

export const picnicCredits: readonly PicnicCredit[] = [
  {
    text: 'Hero photograph: Buffalo Bayou Park and the Houston skyline, Michael Barera, via Wikimedia Commons. Cropped and resized for the page.',
    sourceHref: 'https://commons.wikimedia.org/wiki/File:Houston_May_2022_13_(Buffalo_Bayou_Park_and_skyline).jpg',
    license: 'CC BY-SA 4.0',
    licenseHref: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  {
    text: 'Downtown view from Rosemont Bridge, LithiumAneurysm, via Wikimedia Commons. Resized for the page.',
    sourceHref: 'https://commons.wikimedia.org/wiki/File:Buffalo_Bayou_looking_towards_Downtown_Houston.jpg',
    license: 'CC BY-SA 4.0',
    licenseHref: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  {
    text: 'Eleanor Tinsley Park photograph, WhisperToMe, via Wikimedia Commons. Resized for the page.',
    sourceHref: 'https://commons.wikimedia.org/wiki/File:Eleanor_Tinsley_Park.jpg',
    license: 'CC0',
    licenseHref: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  {
    text: 'Sabine Street Bridge photograph, Ed Uthman, via Wikimedia Commons. Resized for the page.',
    sourceHref: 'https://commons.wikimedia.org/wiki/File:Sabine_Street_Bridge_(HDR).jpg',
    license: 'CC BY 3.0',
    licenseHref: 'https://creativecommons.org/licenses/by/3.0/',
  },
  {
    text: 'View from The Mount, Kevin Paniagua, via Wikimedia Commons. Resized for the page.',
    sourceHref: 'https://commons.wikimedia.org/wiki/File:McGovern_Centennial_Gardens_visto_desde_el_mont%C3%ADculo_de_Hermann_Park.jpg',
    license: 'CC BY-SA 4.0',
    licenseHref: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  {
    text: 'Glassell School of Art photograph, WhisperToMe, via Wikimedia Commons. Resized for the page.',
    sourceHref: 'https://commons.wikimedia.org/wiki/File:Glassell_School_of_Art_Houston_new_building.jpg',
    license: 'CC0',
    licenseHref: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  {
    text: 'Former Barbara Jordan Post Office photograph, WhisperToMe, via Wikimedia Commons. Resized for the page.',
    sourceHref: 'https://commons.wikimedia.org/wiki/File:HoustonMainPostOffice.JPG',
    license: 'Public domain',
  },
  {
    text: 'Map data © OpenStreetMap contributors. The map image is a rendered view of those tiles, with numbered pins placed from the coordinates listed for the seven spots.',
    sourceHref: 'https://www.openstreetmap.org/copyright',
  },
];

export function buildPicnicPostJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${picnicPostUrl}#article`,
        headline: 'The Best Spots for a Christmas Day Picnic with a Skyline View in Houston',
        description: picnicPostMeta.description,
        image: `${picnicPostOrigin}${picnicPostHero}`,
        datePublished: picnicPostMeta.published,
        dateModified: picnicPostMeta.modified,
        inLanguage: 'en',
        mainEntityOfPage: picnicPostUrl,
        author: {
          '@type': 'Person',
          name: 'Jim Washkau',
          url: `${picnicPostOrigin}/`,
        },
        publisher: {
          '@type': 'Person',
          name: 'Jim Washkau',
          url: `${picnicPostOrigin}/`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${picnicPostOrigin}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${picnicPostOrigin}/blog` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Christmas Day picnic with a skyline view',
            item: picnicPostUrl,
          },
        ],
      },
    ],
  };
}

export function picnicPostJsonLd() {
  return JSON.stringify(buildPicnicPostJsonLd()).replaceAll('<', '\\u003c');
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderPicnicPostPage() {
  const renderSpots = (spots: readonly PicnicSpot[]) =>
    spots
      .map(
        (spot) => `<article id="${escapeHtml(spot.id)}" class="scroll-mt-24 border-t border-white/10 pt-12">
        <p class="text-xs font-black uppercase tracking-[0.22em] text-brand">Spot ${spot.number}</p>
        <h3 class="mt-3 text-3xl font-black tracking-[-0.04em] text-white">${escapeHtml(spot.name)}</h3>
        <p class="mt-3 text-sm text-zinc-400">${escapeHtml(spot.address)}</p>
        ${spot.image ? `<img src="${escapeHtml(spot.image)}" alt="${escapeHtml(spot.imageAlt || spot.name)}" class="mt-6 w-full rounded-2xl border border-white/10 object-cover" />
        <p class="mt-3 text-sm text-zinc-500">${escapeHtml(spot.imageCaption || '')}</p>` : ''}
        <p class="mt-6 text-lg leading-relaxed text-zinc-300"><strong class="text-white">The vibe:</strong> ${escapeHtml(spot.vibe)}</p>
        <p class="mt-4 text-lg leading-relaxed text-zinc-300"><strong class="text-white">Best features:</strong> ${escapeHtml(spot.features)}</p>
        <p class="mt-4 text-lg leading-relaxed text-zinc-300"><strong class="text-white">Published hours:</strong> ${escapeHtml(spot.hours)}</p>
        <p class="mt-4 text-lg leading-relaxed text-zinc-300"><strong class="text-white">Christmas Day:</strong> ${escapeHtml(spot.christmas)}</p>
      </article>`,
      )
      .join('\n');

  return `<div class="min-h-screen bg-[#07090d] text-white">
    <nav class="border-b border-white/10 bg-black/90">
      <div class="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <a href="/" class="text-lg font-black uppercase tracking-[-0.03em]">JimWashkau<span class="text-brand">.com</span></a>
        <a href="/blog" class="text-xs font-bold uppercase tracking-[0.18em] text-zinc-400">Travel notes</a>
      </div>
    </nav>
    <header class="relative isolate min-h-[70vh] overflow-hidden">
      <img src="${picnicPostHero}" alt="${escapeHtml(picnicPostHeroAlt)}" class="absolute inset-0 h-full w-full object-cover" />
      <div class="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.55)_0%,rgba(7,9,13,.92)_100%)]"></div>
      <div class="relative z-10 mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-end px-6 pb-16 pt-28">
        <p class="text-xs font-black uppercase tracking-[0.32em] text-white">Houston picnic notes</p>
        <h1 class="mt-5 max-w-4xl text-5xl font-black leading-[0.92] tracking-[-0.06em] text-white md:text-7xl">The Best Spots for a Christmas Day Picnic with a <span class="text-brand">Skyline View</span> in Houston</h1>
      </div>
    </header>
    <main class="mx-auto max-w-3xl px-6 py-16">
      ${picnicIntro.map((paragraph) => `<p class="mt-6 text-lg leading-relaxed text-zinc-300">${escapeHtml(paragraph)}</p>`).join('\n')}
      <figure class="mt-10">
        <img src="${picnicPostMap}" alt="${escapeHtml(picnicPostMapAlt)}" class="w-full rounded-2xl border border-white/10" />
        <figcaption class="mt-3 text-sm text-zinc-500">Numbered picnic spots across central Houston. Map data © OpenStreetMap contributors.</figcaption>
      </figure>
      <h2 class="mt-16 text-3xl font-black tracking-[-0.04em] text-white">Top public parks</h2>
      <p class="mt-4 text-lg leading-relaxed text-zinc-300">Public lawns are the practical Christmas Day choice. The Mount is listed with these parks, and its note says McGovern Centennial Gardens are closed on Christmas Day.</p>
      ${renderSpots(picnicSpots.filter((spot) => spot.number <= 5))}
      <h2 class="mt-16 text-3xl font-black tracking-[-0.04em] text-white">Rooftop and elevated spaces</h2>
      ${renderSpots(picnicSpots.filter((spot) => spot.number >= 6))}
      <h2 class="mt-16 text-3xl font-black tracking-[-0.04em] text-white">Quick Christmas Day picnic tips</h2>
      <ul class="mt-6 list-disc space-y-3 pl-6 text-lg text-zinc-300">${picnicTips.map((tip) => `<li>${escapeHtml(tip)}</li>`).join('')}</ul>
      <h2 class="mt-16 text-3xl font-black tracking-[-0.04em] text-white">Sources checked</h2>
      <ul class="mt-6 space-y-2 text-base text-zinc-400">${picnicSources.map((source) => `<li><a href="${escapeHtml(source.href)}">${escapeHtml(source.label)}</a></li>`).join('')}</ul>
      <h2 class="mt-16 text-3xl font-black tracking-[-0.04em] text-white">Photo and map credits</h2>
      <ul class="mt-6 space-y-2 text-sm text-zinc-500">${picnicCredits
        .map((credit) => {
          const source = credit.sourceHref
            ? ` · <a href="${escapeHtml(credit.sourceHref)}">Source</a>`
            : '';
          const license = credit.licenseHref
            ? ` · <a href="${escapeHtml(credit.licenseHref)}">${escapeHtml(credit.license || 'License')}</a>`
            : credit.license
              ? ` · ${escapeHtml(credit.license)}`
              : '';
          return `<li>${escapeHtml(credit.text)}${source}${license}</li>`;
        })
        .join('')}</ul>
      <p class="mt-10 text-lg leading-relaxed text-zinc-300">Looking for more local Houston guides? Start with the <a href="/houston-locals-guide" class="text-brand">Houston Locals Guide</a>, or stay with the <a href="/blog" class="text-brand">travel notes</a> on JimWashkau.com.</p>
    </main>
  </div>`;
}
