export const houstonGuidePath = '/houston-locals-guide';
export const houstonGuideAliases = ['/guides/houston-winter-dates'] as const;
export const houstonGuideOrigin = 'https://www.jimwashkau.com';
export const houstonGuideUrl = `${houstonGuideOrigin}${houstonGuidePath}`;
export const houstonGuideHero = '/houston-locals-guide/hero.jpg';
export const houstonGuideHeroAlt =
  'Golden winter sunset light across Houston’s downtown skyline and bayou trees';

export const houstonGuideMeta = {
  title: 'Houston Locals Guide: Budget Winter Dates | Jim Washkau',
  description:
    'A Houston local’s winter date guide for budget-friendly, low-key, alcohol-optional nights—free museums, METRORail tips, cozy cafes, comedy, and ready-to-run itineraries under $25.',
  headline: 'HOUSTON LOCALS GUIDE.',
  label: 'Winter budget dates',
  mark: 'HTX',
  published: '2026-12-10',
  modified: '2026-12-10',
} as const;

export type GuideFaq = { readonly question: string; readonly answer: string };

export const houstonGuideFaqs: readonly GuideFaq[] = [
  {
    question: 'How much does a budget winter date in Houston cost?',
    answer:
      'By pairing free admission windows and no-minimum venues with a $1.25 METRORail ride or free neighborhood lots, two people can plan a full evening for $0 to $25 total using published local rates. Garage parking in Hermann Park and the Museum District often costs $10 to $30 and is the biggest budget threat.',
  },
  {
    question: 'When are Houston museums free in winter?',
    answer:
      'Always-free stops include The Menil Collection, Richmond Hall, Rothko Chapel, Contemporary Arts Museum Houston, Houston Center for Contemporary Craft, and Houston Center for Photography. MFAH permanent collections are free all day Thursday, Asia Society Texas exhibitions are free Thursday noon–7 p.m., Holocaust Museum Houston is free Thursday 2–5 p.m., and HMNS free permanent exhibits run Tuesday 5–8 p.m.',
  },
  {
    question: 'What are good alcohol-optional date ideas in Houston?',
    answer:
      'Tea houses like The Path of Tea, late-night boba and dessert spots in Asiatown, Agora and Siphon Coffee in Montrose, Station Theater’s BYOB/no-minimum comedy, Coral Sword board games, bookstores, Sawyer Yards open studios, and free twilight shows at Rice’s Twilight Epiphany Skyspace all work without centering a bar tab.',
  },
  {
    question: 'How do you avoid expensive Houston garage parking on a date?',
    answer:
      'Ride METRORail Red Line ($1.25, or a $3 Day Pass for unlimited local rides), use free lots at The Menil (1515 W. Alabama), free street parking near CAMH, free Hermann Park Lots A and C for gardens, free METRO Transit Center and most Park & Ride lots, or limited free parking at Buffalo Bayou Park Cistern.',
  },
];

type Table = { readonly headers: readonly string[]; readonly rows: readonly (readonly string[])[] };

export type GuideSection = {
  readonly id: string;
  readonly title: string;
  readonly paragraphs: readonly string[];
  readonly bullets?: readonly string[];
  readonly table?: Table;
  readonly itineraries?: readonly {
    readonly title: string;
    readonly cost: string;
    readonly steps: readonly string[];
  }[];
};

export const houstonGuideIntro = [
  'Winter is the easiest season in Houston to plan an affordable, unhurried date that neither centers on a bar tab nor demands a strenuous workout. During the city’s three-month cool season from late November through late February, average daily highs stay below 70°F—mostly hovering in the mid-60s°F—with comfortable afternoon air that lets you stroll between galleries or sit outdoors at twilight without summer’s oppressive heat.',
  'Best of all, Houston’s inner-loop cultural hubs—Montrose, the Museum District, Midtown, Rice Village, Downtown, and the East End—concentrate always-free museums, conservatory recitals, pay-what-you-want comedy, board game cafes, and late-night tea houses along a single transit corridor.',
  'For young adults on a budget, the biggest threat to an inexpensive Houston night out is rarely admission—it is garage parking and default drink minimums. Garage rates in Hermann Park and the Museum District run $10 to $30 for a standard visit (and up to $35 for extended museum stays), easily rivaling the cost of dinner. By pairing free admission windows and no-minimum venues with the $1.25 METRORail Red Line or free neighborhood lots, two people can plan a full evening for $0 to $25 total using verifiable local rates.',
] as const;

export const houstonGuideSections: readonly GuideSection[] = [
  {
    id: 'weather-transit',
    title: 'The Winter Weather and Transit Playbook',
    paragraphs: [
      'National Weather Service Houston climate normals (IAH) record January as the coolest month, with an average high of 63.8°F and low of 43.7°F, before February warms to an average high of 67.8°F and low of 47.6°F. December averages highs of 63°F to 66°F and lows of 45°F to 48°F. Rain still occurs in winter, averaging roughly 2.9 to 4.2 inches per month across December through February (with February historically ranking as one of the driest months), while dew points sit comfortably in the 45°F to 49°F range rather than summer’s muggy 70s°F. Keep a light jacket handy for evenings—especially at open-air venues—and pair outdoor plans with a nearby indoor backup.',
      'Skipping paid garages is the simplest way to protect your budget. A single ride on METRORail or a local METRO bus costs $1.25 regular ($0.60 discounted), and paying with a physical or virtual RideMETRO Fare Card or a credit/debit card includes free transfers to equal- or lesser-value services for up to three hours (note that cash fares do not receive change or free transfers). If you plan to hop between neighborhoods, a $3 METRO Day Pass covers unlimited local bus and rail rides until 2 a.m. the following day. Parking is free at METRO Transit Centers and all METRO Park & Ride lots except Fannin South, which charges $5 daily (or $25–$50 during major stadium events like Texans games or the Rodeo, with rail rides included for everyone in the car). Along the main Red Line corridor connecting Downtown, the Museum District, Hermann Park, and Rice University, trains run roughly every 6 minutes on weekdays and every 12 minutes on weekends during most hours.',
    ],
  },
  {
    id: 'museum-district',
    title: 'Museum District and Montrose Art Hopping',
    paragraphs: [
      'You do not need to pay museum admission in Houston if you plan around always-free campuses and weekly free windows. Four Montrose and Museum District stops charge zero admission whenever they are open, require minimal walking inside compact galleries, and offer free lot or street parking. The Menil Collection (1533 Sul Ross St.) sits on a quiet, tree-lined Montrose campus and is always free Wednesday through Sunday from 11 a.m. to 7 p.m. (closing at 5 p.m. on Christmas Eve and New Year’s Eve, and closed Mondays, Tuesdays, and major holidays). On the same campus, Richmond Hall houses Dan Flavin’s glowing fluorescent light installation, an atmospheric indoor stop typically open Thursday through Sunday from noon to 7 p.m. Steps away, the Rothko Chapel (3900 Yupon at Sul Ross) is free with no tickets required Tuesday through Sunday (listed as 10 a.m. to 6 p.m. in its reopening notice, though its schedule also shows 4:30 p.m. closing times Monday–Thursday; leave phones, cameras, food, and drinks outside for this quiet space).',
      'Nearby, the Contemporary Arts Museum Houston (CAMH) at 5216 Montrose Blvd. offers rotating contemporary exhibitions with free admission (open Wednesday and Friday–Sunday 11 a.m. to 6 p.m., and open late Thursdays until 9 p.m.). Two other always-free spots make effortless 30-to-60-minute stops: the Houston Center for Contemporary Craft (4848 Main St., with free parking behind the building accessed from Rosedale and Travis streets) and the Houston Center for Photography (1441 W. Alabama St., closed Mondays and Tuesdays, open until 9 p.m. Wednesdays and Thursdays and until 5 p.m. Friday–Sunday).',
      'For Houston’s major ticketed museums, Thursday anchors the free calendar, while Tuesday evening covers natural science.',
      'Two scheduling details help you avoid surprises. First, MFAH stays open until 9 p.m. on Thursdays—local Reddit threads note that going later in the evening avoids daytime crowds, and you can stroll the Nancy and Rich Kinder Building and the historically free Cullen Sculpture Garden without rushing. (Special ticketed exhibitions cost extra, though a Thursday All Access upgrade for ages 13+ is listed at $10; MFAH sometimes sets up a bar cart with beer and wine on Thursdays, which is easy to bypass.) Second, verify HMNS directly before leaving: a December 2026 check of the museum’s official calendar confirms that several third-party guides mistakenly list Thursday evenings, whereas HMNS actually holds its first-come, first-served free hours on Tuesdays from 5 p.m. to 8 p.m.',
    ],
    table: {
      headers: [
        'Cultural Venue',
        'Neighborhood & Address',
        'Free Admission Window',
        'Standard Adult Price & Discounts',
        'Low-Effort Parking & Transit Tip',
      ],
      rows: [
        [
          'The Menil Collection & Richmond Hall',
          'Montrose (1533 Sul Ross St.)',
          'Always free (Wed–Sun 11 a.m.–7 p.m.; Richmond Hall Thu–Sun noon–7 p.m.)',
          'Free',
          'Free lot at 1515 W. Alabama St. (between Mandell and Mulberry) and free street parking',
        ],
        [
          'Contemporary Arts Museum Houston (CAMH)',
          'Museum District (5216 Montrose Blvd.)',
          'Always free; open late Thu 11 a.m.–9 p.m. (closed Mon–Tue)',
          'Free',
          'Free nearby street parking, or Red Line to Museum District station',
        ],
        [
          'Museum of Fine Arts, Houston (MFAH)',
          'Museum District (1001 Bissonnet St.)',
          'Free permanent collections all day Thu (open 11 a.m.–9 p.m.)',
          '$24 adult; local discount guides list $20 for seniors, ages 13–18, and students with ID',
          'Skip $10–$18 museum garages; ride Red Line to Museum District station',
        ],
        [
          'Asia Society Texas',
          'Museum District (1370 Southmore Blvd.)',
          'Free exhibitions Thu noon–7 p.m. (closed Dec 24 & Dec 31, 2026)',
          '$15 adult; $8 students with ID',
          'Garage is $7 up to 4 hrs (first 30 min free), or walk from Museum District station',
        ],
        [
          'Holocaust Museum Houston',
          'Museum District (5401 Caroline St.)',
          'Free Thu 2 p.m.–5 p.m. (closed Mon)',
          '$22 adult',
          'Paid visitor lot onsite; accessible via Museum District station',
        ],
        [
          'Houston Museum of Natural Science (HMNS)',
          'Hermann Park',
          'Free permanent exhibits Tue 5 p.m.–8 p.m. (last entry 7:30 p.m.)',
          '$25 adult',
          'Avoid $30 public garage; use Red Line (Hermann Park/Rice U) or free Lot C / Lot A',
        ],
      ],
    },
  },
  {
    id: 'winter-spectacles',
    title: 'Low-Exertion Winter Spectacles and Twilight Magic',
    paragraphs: [
      'If you want something memorable that keeps walking to a minimum, winter brings free architectural light shows, conservatory music, and seasonal displays across the inner loop.',
      'At Rice University, James Turrell’s Twilight Epiphany Skyspace reopened on September 15, 2026 and remains one of Houston’s premier zero-cost dates. Located near University Boulevard and Stockton (campus entrances 8 and 18), the open-air pavilion seats guests on upper and lower benches for a 40-minute LED light sequence synchronized to sunrise or sunset. For the sunset show, the sequence starts 8 to 10 minutes before sunset; arrive 10 to 15 minutes early to claim a seat—no reservations are needed. Because the structure is open-air and runs rain or shine (barring lightning), dress warmly and leave food and beverages outside. Nearby West Lot 2 charges $1 per 20 minutes ($12 daily maximum), or you can arrive via the Hermann Park/Rice U Red Line stop. Pair the twilight show with the campus Moody Center for the Arts (free galleries open Tuesday–Saturday, 10 a.m. to 5 p.m.) or walk over to Rice’s Shepherd School of Music (Alice Pratt Brown Hall, 6100 Main St.). With Miller Outdoor Theatre listing no performances on its winter schedule, Shepherd School fills the cultural gap: it stages over 400 performances a season, and most student recitals, faculty recitals, and chamber music concerts are completely free with no ticket required (first-come, first-served seating), while ticketed Symphony and Chamber Orchestra concerts start at $57. Early 2027 highlights include free-entry student piano recitals on January 20 (5 p.m.) and January 21 (7:30 p.m.) in Duncan Recital Hall, the Shepherd School Chamber Players on February 4, a bel canto vocal showcase on February 7 (2 p.m.), and the Symphony Orchestra Family Concert on February 27 (11 a.m.).',
      'For a weatherproof architectural experience, reserve a 30-minute visit to the Buffalo Bayou Park Cistern (105-B Sabine St.), a former 87,500-square-foot subterranean reservoir. Through January 24, 2027, it features Rafael Lozano-Hemmer’s interactive installation Undercurrents, with tours running Wednesday through Sunday from 10 a.m. to 5:30 p.m. (last entry 5:15 p.m.; closed December 24, December 25, and January 1; reservations required, ages 9+ only). Pricing caveat: Standard general Cistern viewings and history tours are listed at $5 through Buffalo Bayou Partnership and Visit Houston (with a $2 discount for college students, military, youth, and seniors on select tours, and pricing varying by day of the week), while third-party booking platforms like Trip.com and Expedia list Undercurrents and history entries at $15. Always check buffalobayou.org directly before paying third-party rates. Limited free parking sits right outside at The Water Works lot (105-B Sabine St.) and along Sabine Street, with 140 overflow spaces on Allen Parkway between Sabine and Taft at $1 for three hours (9 a.m.–7 p.m.).',
      'On sunny winter afternoons, Hermann Park’s McGovern Centennial Gardens and neighboring Japanese Garden (1500 Hermann Dr.) offer flat, easy pathways, manicured gardens, and free entry daily from 9 a.m. until 5 p.m. in winter (last entry at Centennial Gardens is 4:45 p.m.; closed Christmas Day). Lot C beside Centennial Gardens and Lot A near the Sam Houston statue offer free 3-hour parking.',
      'When dusk arrives early in December, January, and February, Houston’s winter lights and Lunar New Year celebrations offer easy, low-exertion outings.',
    ],
    table: {
      headers: ['Seasonal Winter Highlight', '2026–2027 Dates & Hours', 'Cost', 'Effort & Crowd Strategy'],
      rows: [
        [
          'River Oaks Christmas Lights Loop',
          'Dec 1–31, 2026; dusk (~5:00–5:30 p.m.) to 10 p.m. weeknights / 11 p.m. weekends',
          'Free',
          'Fully seated car loop along River Oaks Blvd., Inwood Dr., Del Monte Dr., and Willowick Rd.; holiday guides recommend Mon–Thu at 6:00 p.m. or 8:45 p.m. to avoid 90-min Fri–Sun gridlock, plus 300+ free lighted trees 5 min west on Post Oak Blvd.',
        ],
        [
          'City Lights Downtown & Discovery Green (Chromatic Forest)',
          'City Lights: Nov 21–Dec 31, 2026; Chromatic Forest: Nov 13, 2026–Feb 7, 2027',
          'Free (12 Downtown villages mostly free; oak promenade free)',
          'Easy flat stroll at Discovery Green (1500 McKinney St.) beneath Moon Papas’ suspended sculptures; pair with POST Houston’s rooftop Winter Wonderlawn (401 Franklin St., through Jan 11, 2027), which is free daily before 5 p.m. ($10 ticketed after 5 p.m.)',
        ],
        [
          'Lights in the Heights',
          'Sat, Dec 12, 2026, 6–9 p.m. (neighborhood drivable rest of Dec)',
          'Free',
          'Annual Woodland Heights block stroll centered on Highland and Omar streets; drive on other December nights to stay seated',
        ],
        [
          'Houston Botanic Garden Radiant Nature',
          'Nov 20, 2026–Feb 21, 2027 (mostly Fri–Sun plus select Dec weeknights; 6–10 p.m., last entry 9 p.m.)',
          '$26.50 adults ($24.50 after 8:30 p.m.) + $12 parking',
          'Higher budget, so save for a special occasion; booking the 8:30 p.m. or later slot saves $2 per ticket and skips early family crowds',
        ],
        [
          'Lunar New Year 2027 Festivals',
          'Sat, Jan 30, 2027 (Asiatown & Alief) and Sun, Feb 14, 2027, 4–8 p.m. (Discovery Green)',
          'Free admission (free parking/shuttle at Chinese Community Center)',
          'Year of the Goat festivals featuring lion dances, markets, and Valentine’s Day glow-in-the-dark dragon dances at Discovery Green',
        ],
      ],
    },
  },
  {
    id: 'cafes-tea-boba',
    title: 'Cozy Cafes, Tea Houses, and Late-Night Boba',
    paragraphs: [
      'Houston’s coffee, tea, and Asian dessert scenes make it natural to spend two hours talking over warm drinks without feeling out of place for skipping alcohol. Several inner-loop coffeehouses also keep beer and wine on the menu, so those are noted below alongside completely alcohol-free tea and dessert alternatives.',
      'In Montrose, Agora (1712 Westheimer Rd.) is a two-story, art-filled Greek coffeehouse with velvet seating, a jukebox, Greek iced coffees, hot seasonal teas, and slices of pound cake or marble cream cake; Agora’s own website lists daily hours from 9 a.m. to 2 a.m. (note that it also serves beer and wine, though coffee and pastries anchor the room). Nearby, Siphon Coffee (701 W. Alabama St.) prepares coffee over glowing halogen burners alongside hot chocolate, matcha lattes, and scratch-made food; check your clock, as Siphon’s official site and BrewAtlas list hours of 7 a.m. to 7 p.m. Monday–Saturday and 7 a.m. to 5 p.m. Sunday (earlier than some older blogs claim). For a 100% alcohol-free space in nearby Upper Kirby, The Path of Tea (2340 W. Alabama St.) specializes in over 140 organic loose-leaf teas with a “sniff bar” and weekly tastings, open Monday–Saturday 10 a.m. to 8 p.m. and Sunday 11:30 a.m. to 7 p.m. Up in the Heights, Antidote Coffee (729 Studewood St.) pairs couch seating and vegan baked goods with its signature Cajeta latte made from goat’s milk dulce de leche, and Visit Houston notes a weekday 4–7 p.m. happy hour featuring a $1 double espresso (undated listing; note that map listings conflict on whether Antidote closes at 10 p.m. or midnight, and it also sells beer and wine).',
      'If you want zero bar atmosphere late at night—with transparent, budget-friendly menu prices—drive west to Asiatown along Bellaire Boulevard or stop by Montrose Collective. According to an August 2026 Houston on the Cheap guide, Cafe 101 (9889 Bellaire Blvd., Suite 101; open daily 11:30 a.m. to 2 a.m.) serves boba milk teas and crispy Taiwanese popcorn chicken at $5 to $15 per person, while Kung Fu Tea in the same plaza (Suite 222; open until 11 p.m. Sun–Thu and midnight Fri–Sat) runs $5 to $9 per person. For warm winter desserts, Popfancy Dessert Bar (9393 Bellaire Blvd., Suite A6; open until 10 p.m. Sun–Thu and 11 p.m. Fri–Sat) serves warm bubble waffles and fruit slushies at $7 to $15 per person, and Matcha Cafe Maiko serves hojicha lattes and matcha cones daily from noon to 8 p.m. Inside the loop, Van Leeuwen Ice Cream at Montrose Collective (888 Westheimer Rd., Suite 157; open daily 11 a.m. to midnight) runs $6 to $12 per person, and Voodoo Doughnut (Montrose and Washington Ave.) operates 24 hours.',
    ],
  },
  {
    id: 'comedy-cinema-games',
    title: 'Seated Comedy, Indie Cinema, Board Games, and Browsing',
    paragraphs: [
      'Seated entertainment and unhurried browsing give you plenty to talk about without standing in crowded bars or breaking a sweat.',
      'For live comedy with zero drink pressure, Station Theater (2000 Nance St., Suite A-100, in the Fifth Ward Cultural Arts District just north of Downtown) is unmatched on price. Every show is strictly BYOB with no drink minimum—you can bring sparkling water, soda, or a thermos of tea. Flagship shows like Friday Improv Implosion and Saturday’s Guilty Pleasures cost $15 (fees included), while Blast-Off Matinee (Saturdays at 6 p.m.) and Cheap Date Improv (most Fridays and Saturdays at 9 p.m.) are Pay-What-You-Want with a $2 minimum and $10 suggested price. Check stationtheater.com/shows before leaving, as early-evening showtimes occasionally shift. Parking is available in a gated lot behind the building off Semmes Street (a staff member opens the gate until 15 minutes past showtime), and the theater warns drivers on I-10 Eastbound to avoid the McKee Street exit, where freight trains can block access for 30 to 60 minutes.',
      'For tabletop gaming, note that the Heights’ Tea + Victory has permanently closed, leaving East End’s Coral Sword (1318 Telephone Rd.) as the go-to board game cafe. There is no hourly game fee—buy a Greenway coffee, matcha latte, pastry, or pizza and borrow from their shelf of gateway and strategy games. Recent 2026 cafe directories list hours of 7 a.m. to 10 p.m. Sunday–Thursday and 7 a.m. to 11 p.m. Friday–Saturday (Visit Houston lists midnight Mon–Sat and 10 a.m. Sunday opening; check their calendar or Discord to avoid crowded trading-card tournament blocks, and note beer is also available). Alternatively, Cidercade Houston charges a flat $12 day pass for unlimited play on hundreds of arcade games (18+ after 9 p.m., cashless; claw machines cost extra)—you do not need to buy cider to play, though the room carries a lively taproom atmosphere.',
      'Movie nights stay affordable at two local favorites. Historic River Oaks Theatre (2009 W. Gray St.) offers comfortable recliners for $15 general admission, dropping to $13 for matinees before 5 p.m. and for college students, military, teachers, medical staff, first responders, and seniors 65+ with ID. Buying at the box office avoids the $2.30 per-ticket online/app fee, and free parking sits directly across the street in the Barnes & Noble garage (2030 W. Gray St.) and The Driscoll garage (1958 W. Gray St.). On Tuesdays, Alamo Drafthouse runs BFD Tuesdays, pricing standard 2D non-event tickets at $5, $7, or $9 depending on location (excluding opening week of select films, special events, 3D, and Big Show formats).',
      'Finally, indie shops and open studios make effortless zero-cost afternoon dates. In Rice Village/West University, pair Brazos Bookstore (2421 Bissonnet St.; check their calendar for evening crafting or book-bedazzling workshops) with mystery specialist Murder By The Book (2342 Bissonnet St., open Mon–Sat 10 a.m.–6 p.m., Sun 11 a.m.–4 p.m., plus select author events and a Dec 15 evening holiday shopping night). In Woodland Heights, browse used stacks at Kaboom Books (3116 Houston Ave., daily noon–6 p.m. per its website). In Midtown, flip through 100,000+ vinyl records and Houston art prints at Sig’s Lagoon (3622 Main St., Suite E; Mon–Sat 10 a.m.–9 p.m., Sun noon–6 p.m., with rear lot parking next to the Continental Club), right next door to Double Trouble Caffeine & Cocktails for a Greenway espresso or coconut cream latte (closed Mondays; open Tue–Thu 3 p.m.–midnight, Fri–Sat 11 a.m.–1 a.m., Sun 11 a.m.–10 p.m. per current listings). Every Second Saturday of the month (December 12, 2026; January 9, 2027; February 13, 2027, which adds The Galentine’s Mercantile artisan market) from noon to 5 p.m., Sawyer Yards Open Studios (2101 Winter St. and neighboring warehouses) opens 400+ working artist studios across six converted buildings with free admission and free (though limited) campus parking; The Silos and Silver Street also host Third Saturday open studios (such as December 19).',
    ],
  },
  {
    id: 'itineraries',
    title: 'Three Ready-to-Run Winter Date Itineraries',
    paragraphs: [
      'These sample routes combine the exact schedules, free parking tips, and alcohol-optional venues above while showing realistic per-couple costs based on published prices.',
    ],
    itineraries: [
      {
        title: 'The Thursday Night Art & Ice Cream Crawl',
        cost: 'Published cost: $12–$24 total for two',
        steps: [
          '5:00 p.m. Park free at The Menil Collection lot (1515 W. Alabama St.) and explore the main building and Richmond Hall before their 7 p.m. close ($0).',
          '6:45 p.m. Walk or drive to CAMH (free street parking, open until 9 p.m. Thursdays) or MFAH (free Thursday permanent collections until 9 p.m.) ($0).',
          '8:15 p.m. Walk or drive down Westheimer to Van Leeuwen Ice Cream at Montrose Collective (open until midnight) for two scoops or waffle cones at $6 to $12 per person ($12–$24 total), or swap in Agora nearby if you prefer hot tea and Greek pound cake in a cozy lounge (menu prices vary and are not published online).',
        ],
      },
      {
        title: 'The Saturday Studios, Gardens & BYOB Comedy Night',
        cost: 'Published cost: $4–$20 total for two',
        steps: [
          '2:30 p.m. Browse Sawyer Yards Second Saturday Open Studios (free entry and free limited parking, noon–5 p.m.), or spend an hour at Brazos Bookstore and Murder By The Book on Bissonnet ($0).',
          '4:15 p.m. Stroll McGovern Centennial Gardens before the 5 p.m. winter close using free 3-hour Lot C parking ($0).',
          '6:00 p.m. or 9:00 p.m. Catch Blast-Off Matinee (6 p.m.) or Cheap Date Improv (9 p.m.) at Station Theater—bring your own canned sparkling waters or hot cider ($0 drink minimum) and pay $4 minimum to $20 suggested total for two Pay-What-You-Want tickets.',
        ],
      },
      {
        title: 'The Jan/Feb Twilight Recital & Asiatown Boba Night',
        cost: 'Published cost: $15–$24 total for two',
        steps: [
          '4:30 p.m. Park free at a METRO Park & Ride or ride the METRORail Red Line to Hermann Park/Rice U ($1.25 each way × 2 people × round trip = $5, or $6 for two $3 Day Passes).',
          '5:15 p.m. Take a bench inside James Turrell’s Twilight Epiphany Skyspace for the free 40-minute sunset light sequence ($0).',
          '6:30 p.m. Walk across campus to Alice Pratt Brown Hall for a free evening Shepherd School of Music student or chamber recital ($0), or head west to Bellaire Boulevard for two drinks at Kung Fu Tea ($5–$9 per person = $10–$18 total; open until 11 p.m. Sun–Thu and midnight Fri–Sat). Round-trip rail plus boba lands about $15–$23 for two; Day Passes plus boba about $16–$24.',
        ],
      },
    ],
  },
];

export function buildHoustonGuideJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${houstonGuideUrl}#page`,
        url: houstonGuideUrl,
        name: houstonGuideMeta.title,
        description: houstonGuideMeta.description,
        inLanguage: 'en',
        datePublished: houstonGuideMeta.published,
        dateModified: houstonGuideMeta.modified,
        isPartOf: {
          '@type': 'WebSite',
          name: 'JimWashkau.com',
          url: `${houstonGuideOrigin}/`,
        },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${houstonGuideOrigin}${houstonGuideHero}`,
          caption: houstonGuideHeroAlt,
        },
        about: {
          '@type': 'Place',
          name: 'Houston',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Houston',
            addressRegion: 'TX',
            addressCountry: 'US',
          },
        },
        author: { '@id': `${houstonGuideOrigin}/#jim-washkau` },
      },
      {
        '@type': 'Person',
        '@id': `${houstonGuideOrigin}/#jim-washkau`,
        name: 'Jim Washkau',
        url: `${houstonGuideOrigin}/`,
        sameAs: [
          'https://www.linkedin.com/in/jimwashkau/',
          'https://github.com/JimWas',
          'https://x.com/JimWashkau',
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${houstonGuideUrl}#faq`,
        url: houstonGuideUrl,
        mainEntity: houstonGuideFaqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
            author: { '@id': `${houstonGuideOrigin}/#jim-washkau` },
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${houstonGuideOrigin}/` },
          { '@type': 'ListItem', position: 2, name: 'Houston Locals Guide', item: houstonGuideUrl },
        ],
      },
    ],
  };
}

export function houstonGuideJsonLd() {
  return JSON.stringify(buildHoustonGuideJsonLd()).replaceAll('<', '\\u003c');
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
  return `<div class="overflow-x-auto border border-white/10">
      <table class="min-w-[720px] w-full border-collapse text-left text-sm">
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
                      `<td class="border-b border-white/10 px-4 py-4 ${index === 0 ? 'font-bold text-white' : ''}">${escapeHtml(cell)}</td>`,
                  )
                  .join('')}</tr>`,
            )
            .join('')}
        </tbody>
      </table>
    </div>`;
}

/** Crawlable HTML for bots and no-JS readers. React mounts the interactive page over the same root. */
export function renderHoustonGuidePage() {
  const toc = houstonGuideSections
    .map(
      (section) =>
        `<li><a href="#${escapeHtml(section.id)}" class="text-zinc-300 hover:text-brand">${escapeHtml(section.title)}</a></li>`,
    )
    .join('');

  const sections = houstonGuideSections
    .map((section) => {
      const paragraphs = section.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('\n      ');
      const bullets = section.bullets
        ? `<ul class="list-disc space-y-2 pl-6 marker:text-brand">${section.bullets
            .map((item) => `<li>${escapeHtml(item)}</li>`)
            .join('')}</ul>`
        : '';
      const table = section.table ? renderTable(section.table) : '';
      const itineraries = section.itineraries
        ? section.itineraries
            .map(
              (item) => `<div class="border-l-2 border-brand bg-brand/5 px-6 py-5">
          <h3 class="text-xl font-black normal-case tracking-[-0.03em] text-white">${escapeHtml(item.title)}</h3>
          <p class="mt-2 text-sm font-bold uppercase tracking-[0.16em] text-brand">${escapeHtml(item.cost)}</p>
          <ol class="mt-4 list-decimal space-y-3 pl-5 text-zinc-300">${item.steps
            .map((step) => `<li>${escapeHtml(step)}</li>`)
            .join('')}</ol>
        </div>`,
            )
            .join('\n        ')
        : '';

      return `<section id="${escapeHtml(section.id)}" class="scroll-mt-24 border-t border-white/10 pt-14">
      <h2 class="text-3xl font-black normal-case tracking-[-0.04em] text-white md:text-4xl">${escapeHtml(section.title)}</h2>
      <div class="mt-8 space-y-6 text-lg leading-relaxed text-zinc-300">
      ${paragraphs}
      ${bullets}
      ${table}
      ${itineraries ? `<div class="space-y-6">${itineraries}</div>` : ''}
      </div>
    </section>`;
    })
    .join('\n    ');

  const faqs = houstonGuideFaqs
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
  <header class="relative isolate min-h-[78vh] overflow-hidden border-b border-white/10">
    <img src="${houstonGuideHero}" alt="${escapeHtml(houstonGuideHeroAlt)}" class="absolute inset-0 h-full w-full object-cover" width="1024" height="576" />
    <div class="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.55)_0%,rgba(7,9,13,.42)_42%,rgba(7,9,13,.92)_100%)]"></div>
    <div class="relative z-10 mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-end px-6 pb-16 pt-28">
      <p class="text-xs font-black uppercase tracking-[0.32em] text-[#7eb6ff]">Houston Locals Guide</p>
      <h1 class="mt-5 max-w-4xl text-5xl font-black normal-case leading-[0.92] tracking-[-0.06em] text-white md:text-7xl">A Houston Local’s <span class="text-brand">Winter Date Guide</span></h1>
      <p class="mt-7 max-w-2xl text-lg leading-relaxed text-zinc-200">Budget-friendly, low-key, and alcohol-optional nights across Montrose, the Museum District, Rice, and Asiatown.</p>
    </div>
  </header>
  <main class="mx-auto max-w-3xl px-6 py-16 md:py-24">
    <div class="space-y-6 text-lg leading-relaxed text-zinc-300">
      ${houstonGuideIntro.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('\n      ')}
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
      <p>Hours, free windows, and seasonal dates change. Confirm details with venues before you go.</p>
      <p class="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-bold uppercase tracking-[0.16em]">
        <a href="/blog" class="text-zinc-300 hover:text-brand">Travel notes</a>
        <a href="/texas-car-registration-guide" class="text-zinc-300 hover:text-brand">Texas Car Registration Guide</a>
        <a href="/writing" class="text-zinc-300 hover:text-brand">Writing</a>
        <a href="/whats-new" class="text-zinc-300 hover:text-brand">What’s new</a>
      </p>
    </footer>
  </main>
</div>`;
}
