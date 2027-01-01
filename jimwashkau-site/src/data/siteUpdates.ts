export type SiteUpdate = {
  date: string;
  title: string;
  category: string;
  summary: string;
  href?: string;
  items: string[];
};

export const siteUpdates: SiteUpdate[] = [
  {
    date: '2026-12-31',
    title: 'New Year countdown',
    category: 'Site',
    summary:
      'A New Year page follows midnight around the world, featuring the next city or tied group of cities until 2027 arrives everywhere.',
    href: '/new-year',
    items: [
      'Open /new-year, or the aliases /nye, /newyear, and /2027.',
      'The hero features the next midnight. Cities that share that midnight are listed with the lead city.',
      'After a wave hits midnight, that group stays on the hero briefly, then the next wave is featured.',
      'The clock syncs to the site time service, with a device-clock fallback that says so.',
      'After the last midnight, the page stays as a world clock and counts down to 1 January 2028.',
    ],
  },
  {
    date: '2026-12-30',
    title: 'Suno MP3 Downloader 1.2',
    category: 'Tools',
    summary:
      'Track search comes to the Suno MP3 Downloader popup. Find any detected song by title, artist, or style as you type.',
    href: '/suno-mp3',
    items: [
      'Search the popup by title, artist, or style tag; multiple words match in any order.',
      'Case- and accent-insensitive filtering with a no-results state, plus “/” to focus and Escape to clear.',
      'The site download is now v1.2.0 for Chrome 116+.',
    ],
  },
  {
    date: '2026-12-30',
    title: 'FlagView city flags',
    category: 'Tools',
    summary:
      'FlagView now includes 109 city flags, bringing the comparison tool to 409 flags.',
    href: '/flagview',
    items: [
      'Use All flags, Countries, States, or Cities to narrow the selector, then search or use the region and city-group filters. City search also matches codes such as USHOU.',
      'City labels include the state or country, such as Houston, Texas, Washington, D.C., and London, United Kingdom.',
      'City flags use self-hosted SVGs. Country and state flags still load from FlagCDN.',
      'Open City flag credits in the selector for CC BY and CC BY-SA city files.',
    ],
  },
  {
    date: '2026-12-29',
    title: 'SnapMark image zoom',
    category: 'Tools',
    summary:
      'SnapMark can zoom a screenshot up to 1600% of the fitted view so fine detail is easier to inspect, and markup tools still work while zoomed.',
    href: '/markup',
    items: [
      'Use the zoom controls, mouse wheel, pinch, or + and − to enlarge or shrink the image.',
      'Click the zoom percentage or press 0 to fit the image in the window again.',
      'Pan a zoomed image by scrolling, holding Space and dragging, middle-dragging, or dragging with two fingers.',
      'Pen, highlighter, shapes, text, and eraser still draw on the zoomed image.',
    ],
  },
  {
    date: '2026-12-28',
    title: 'FlagView Focus keeps CH 01 large',
    category: 'Tools',
    summary:
      'In FlagView 1+3 Focus and 1+5 Focus, CH 01 stays the large flag when another channel is selected.',
    href: '/flagview',
    items: [
      'CH 01 remains the large pane in both Focus layouts.',
      'Clicking a side flag selects that channel for zoom and the inspector without moving it into the large pane.',
      'Changing the flag on a side channel leaves the CH 01 flag unchanged.',
    ],
  },
  {
    date: '2026-12-28',
    title: 'FlagView six-flag MultiView',
    category: 'Tools',
    summary:
      'FlagView MultiView now compares up to six flags at once, including a 1+5 focus layout.',
    href: '/flagview',
    items: [
      'Open six channels (CH 01–06) and load a different flag on each one.',
      'Use 1+5 Focus to keep one large flag beside five smaller comparisons.',
      'The 3x2 Six view is the default, and 2x2 Quad, 1+3 Focus, Side-by-Side, and 1x1 Full still work.',
    ],
  },
  {
    date: '2026-12-27',
    title: 'FlagView U.S. state flags',
    category: 'Tools',
    summary:
      'FlagView now includes all 50 U.S. state flags alongside the existing countries and territories.',
    href: '/flagview',
    items: [
      'Browse the 50 state flags from the U.S. States filter, search, or the full flag list.',
      'Open any state flag in the same six-channel comparison view used for existing flags.',
      'State artwork is the public-domain FlagCDN vector SVG set, based on Wikimedia Commons.',
    ],
  },
  {
    date: '2026-12-25',
    title: 'Rewind Revival tape digitizing',
    category: 'Services',
    summary:
      'A public landing page for Rewind Revival, Jim Washkau’s VHS and home-video digitizing service, with packages, a starting-price calculator, and a quote request.',
    href: '/rewind-revival',
    items: [
      'Published at /rewind-revival, with /rewind serving the same page.',
      'Lists Essential, Restored, and Story Edit starting prices at $29, $79, and $129 per tape.',
      'Explains the four-step process, tape-care promises, and how to request a quote by email.',
    ],
  },
  {
    date: '2026-12-24',
    title: 'Tools in the main menu',
    category: 'Site System',
    summary:
      'SnapMark, FlagView, PDF Instant Signature, Suno MP3, Spark & Play, and Rapid Morse are now linked from the homepage top menu on desktop and phones.',
    href: '/',
    items: [
      'Added a compact Tools menu on desktop so every on-site tool is reachable without scrolling the changelog.',
      'Added a phone menu that lists the existing homepage links plus each tool.',
      'Kept MarsRelay and Love Signal in the main menu, where they already lived.',
    ],
  },
  {
    date: '2026-12-24',
    title: 'Christmas Day picnic guide',
    category: 'Guides',
    summary:
      'A Houston Christmas Day picnic post with skyline lawns, published park hours, holiday notes, photographs, and a map of seven spots.',
    href: '/blog/houston-christmas-picnic-skyline',
    items: [
      'Published at /blog/houston-christmas-picnic-skyline and linked from travel notes.',
      'Covers Buffalo Bayou Park, Eleanor Tinsley Park, Nau Family Pavilion, The Mount, Hogg Park, Skylawn, and the PNC Roof Garden.',
      'Flags Christmas Day closures and rules checked against official park, city, POST, and MFAH pages.',
    ],
  },
  {
    date: '2026-12-23',
    title: 'Eighteen new radio tracks',
    category: 'Music',
    summary:
      'Eighteen full-length recordings join JimWashkau Radio, including A Little Candle, Hearts on Fire, My Hut Just Gone, and Stryker Christmas.',
    href: '/radio',
    items: [
      'Added 18 full-length songs to the shared station schedule.',
      'The station now plays 135 tracks across about 9 hours 16 minutes.',
    ],
  },
  {
    date: '2026-12-22',
    title: 'SnapMark screenshot annotator',
    category: 'Tools',
    summary: 'A fast browser annotator for screenshots: paste or drop an image, mark it up, then copy or download the PNG.',
    href: '/markup',
    items: [
      'Published at /markup, with /MarkUp serving the same tool.',
      'Paste, drag and drop, or upload a screenshot, or start from a blank canvas.',
      'Pen, highlighter, arrow, rectangle, ellipse, text, and eraser tools with undo and redo.',
      'Copy the annotated PNG to the clipboard or download it. Images stay in the browser.',
    ],
  },
  {
    date: '2026-12-21',
    title: 'Texas Car Registration Guide',
    category: 'Guides',
    summary:
      'A new public guide for Texas vehicle registration, renewal, and replacement windshield stickers, with Harris County Houston tax office locations.',
    href: '/texas-car-registration-guide',
    items: [
      'Published at /texas-car-registration-guide with SEO alias /guides/texas-car-registration.',
      'Covers the 30-day new-resident deadline, insurance, emissions counties, fees, and renewal.',
      'Includes TxDMV replacement-sticker steps, Form VTR-60, the $6.50 fee, and Houston offices at Chimney Rock and Griggs.',
    ],
  },
  {
    date: '2026-12-18',
    title: 'Stryker tracks & radio station log',
    category: 'Music',
    summary:
      'Six Stryker recordings join JimWashkau Radio, and /radio now keeps a public station update log.',
    href: '/radio',
    items: [
      'Added Stryker for President (four cuts) and Stryker Light (two cuts) to the shared schedule.',
      'The station now plays 117 tracks across about 8 hours 4 minutes.',
      'Added a Station log section on /radio that lists songs added over time.',
    ],
  },
  {
    date: '2026-12-16',
    title: 'Suno MP3 Downloader',
    category: 'Tools',
    summary:
      'A private Chrome extension that finds Suno tracks, decrypts the stream in your browser, and saves tagged MP3s with cover art and lyrics.',
    href: '/suno-mp3',
    items: [
      'Finds tracks from Create, Library, and song pages—including My Songs rows before they are played.',
      'Decrypts playback rights locally and converts to a tagged 192 kbps MP3 with cover art and lyrics.',
      'Labels preview-only rows so a 60-second clip never looks like the full song.',
      'Free ZIP download for Chrome 116+; no account or cloud converter.',
    ],
  },
  {
    date: '2026-12-16',
    title: 'PDF Instant Signature Tool',
    category: 'Tools',
    summary: 'Type a cursive signature and sign any PDF in your browser. Instant, private, client-side.',
    href: '/pdf-signature',
    items: [
      'Upload a PDF, click anywhere to place a cursive signature, and download the signed file.',
      'Six handwriting fonts, size controls, four ink colors, zoom, and page navigation.',
      'Try the bundled sample agreement, then export a signed copy.',
      '100% client-side — PDFs never leave your browser.',
    ],
  },
  {
    date: '2026-12-15',
    title: 'ASCAS BB-8 pack & build guide',
    category: 'Interactive',
    summary: 'Expanded /bb8-resources with ASCAS BB-8 voices and a saved Instructables life-size build guide.',
    href: '/bb8-resources',
    items: [
      'Added ASCAS BB-8 Voices: 16 MP3 clips with browser previews and a downloadable zip.',
      'Added ASCAS’s DIY life-size phone-controlled BB-8 Instructables PDF for future reference.',
      'Library now covers 156 clips across three packs, plus a Build Guides section.',
    ],
  },
  {
    date: '2026-12-13',
    title: 'FlagView multiview tool',
    category: 'Tools',
    summary: 'A six-channel flag comparison workspace with synchronized zoom, pan, and vexillology specs.',
    href: '/flagview',
    items: [
      'Compare up to six countries, territories, or U.S. states at once in crisp vector SVG.',
      'Synchronize zoom and pan to inspect coats of arms, cantons, and proportions.',
      'Switch between 3x2 six, 2x2, 1+5 focus, 1+3 focus, side-by-side, and 1x1 layouts.',
      'Browse 300 flags with search, region filters, and famous confusable matchups.',
    ],
  },
  {
    date: '2026-12-13',
    title: 'BB-8 & BB-9E Resources',
    category: 'Interactive',
    summary: 'A shareable resource vault for BB-8 and BB-9E with downloadable audio packs and browser previews.',
    href: '/bb8-resources',
    items: [
      'Published BB-8, BB-9E, and generated droid sounds across downloadable packs.',
      'Added Jen’s BB-9E SFX v001: 33 unique sounds in both 16-bit and 32-bit float WAV formats.',
      'Added browser previews with pack, droid, type, and filename filters plus a full audio player.',
      'Bundled original WAV sets into downloadable ZIPs and built the page to grow further.',
    ],
  },
  {
    date: '2026-12-13',
    title: 'Spark & Play date book',
    category: 'Interactive',
    summary: 'A pocket field guide for dating women, with eight decks of prompts, games, and guided follow-ups.',
    href: '/spark-play',
    items: [
      'Openers, This or That, Would You Rather, Never Have I Ever, Two Truths, The Deep End, Green Flags, and Silence Savers.',
      'Every prompt includes follow-up questions so the conversation keeps moving.',
      'Search all 106 prompts, save favorites, and read any card full-screen on a phone.',
      'One person, one phone, no accounts, and no pass-and-play.',
    ],
  },
  {
    date: '2026-12-10',
    title: 'Houston Locals Guide',
    category: 'Guides',
    summary: 'A new public Houston Locals Guide with a budget winter date playbook for free museums, transit, cafes, comedy, and ready-to-run itineraries.',
    href: '/houston-locals-guide',
    items: [
      'Published at /houston-locals-guide with SEO alias /guides/houston-winter-dates.',
      'Includes free museum windows, METRORail parking tips, alcohol-optional venues, and three under-$25 itineraries.',
      'Linked from What’s New, the homepage changelog strip, and travel notes.',
    ],
  },
  {
    date: '2026-12-09',
    title: 'Questions and writing samples',
    category: 'Writing',
    summary: 'A new page of questions Jim has been asked, answered in his own words from his time at Swets.',
    href: '/writing',
    items: [
      'Published answers on building an online community, a government email campaign, and staying current on sales and design.',
      'Linked the page from the site navigation, footer, and this changelog.',
    ],
  },
  {
    date: '2026-10-16',
    title: 'Neon Rain joins the radio',
    category: 'Music',
    summary: 'Thirty Neon Rain recordings join JimWashkau Radio.',
    href: '/radio',
    items: [
      'Added 30 Neon Rain tracks to the shared station schedule.',
      'The station now plays 111 tracks across about 7 hours 42 minutes.',
    ],
  },
  {
    date: '2026-10-16',
    title: 'Neon Drift joins the radio',
    category: 'Music',
    summary: 'Thirty Neon Drift recordings join JimWashkau Radio.',
    href: '/radio',
    items: [
      'Added 30 Neon Drift tracks to the shared station schedule.',
      'Removed 37 requested songs from rotation, leaving 81 tracks.',
    ],
  },
  {
    date: '2026-10-10',
    title: 'Little Droid: BB-8 Nursery',
    category: 'Interactive',
    summary: 'A cozy corner of the galaxy with a little orange droid to keep you company.',
    href: '/bb8',
    items: [
      'An animated nursery with naps, playtime, and realistic simulated recharging.',
      'An evolving lullaby, spontaneous droid sounds, and random greetings.',
      'Choose cuddly friends, enjoy family photos, and chat in the dream terminal.',
      'Theatre mode, night vision, fullscreen, and downloadable nursery snapshots.',
    ],
  },
  {
    date: '2026-10-09',
    title: 'JimWashkau Radio',
    category: 'Music',
    summary: 'A station playing original Jim Washkau music around the clock.',
    href: '/radio',
    items: [
      'Tune into the same scheduled track as other listeners.',
      '111 original recordings with upcoming songs and volume controls.',
      'Audio hosted in a separate public GitHub repository.',
      'Featured on the homepage with a direct link to tune in.',
    ],
  },
  {
    date: '2026-08-29',
    title: 'WoWPolitics landing page',
    category: 'Game Server',
    summary: "Added a public landing page for the AzerothCore 3.3.5a WoWPolitics realm inside Goldshire's Lion's Pride Inn.",
    href: '/wow-politics',
    items: [
      'Built a screenshot driven page for the AI playerbot political debate server.',
      'Added WotLK 3.3.5a client setup instructions with the WoWPolitics realmlist.',
      'Linked the GitHub source and TheraWoW client download page for players.',
    ],
  },
  {
    date: '2026-08-20',
    title: 'TravelVid Recorder spotlight',
    category: 'Product',
    summary: 'Upgraded the TravelVid Recorder landing page and added a top homepage spotlight for the strongest iPhone app.',
    href: '/travelvid',
    items: [
      'Refreshed the TravelVid page with current App Store positioning, version 3.4 details, and stronger product copy.',
      'Added a homepage hero near the top for Cover Mode, segmented recording, GPS routes, readiness checks, and recovery tools.',
      'Updated the iOS Apps portfolio card to route through the local TravelVid page.',
    ],
  },
  {
    date: '2026-08-20',
    title: 'Swift PDF Editor landing page',
    category: 'Product',
    summary: 'Added a dedicated landing page and homepage promo for the Swift PDF Editor iOS app.',
    href: '/SwiftPDFEditor',
    items: [
      'Built a polished product page for editing, signing, scanning, compressing, converting, and protecting PDFs.',
      'Added a homepage promo hero below the existing app spotlights so it does not sit above the fold.',
      'Updated the iOS Apps portfolio with a Swift PDF Editor card and route.',
    ],
  },
  {
    date: '2026-08-01',
    title: 'Lingo Echo landing page',
    category: 'Product',
    summary: 'Added a dedicated App Store landing page for the Lingo Echo iOS travel phrase soundboard.',
    href: '/LingoEcho',
    items: [
      'Built a custom product page with an interactive style iPhone phrasebook mockup.',
      'Added a homepage promo hero beneath the JimWas Recorder jailbreak tweak feature.',
      'Highlighted voice recording, quick phrases, pronunciation help, offline friendly phrase data, and language packs.',
      'Updated the iOS Apps portfolio card to route to the new Lingo Echo page.',
    ],
  },
  {
    date: '2026-07-30',
    title: 'JW iOS MCP research page',
    category: 'Research',
    summary: 'Added a technical research page for an autonomous iOS MCP AI Agent server architecture.',
    href: '/jw-ios-mcp',
    items: [
      'Mapped the daemon, SpringBoard bridge, and Unix socket responsibilities.',
      'Documented the Streamable HTTP, JSON RPC, and tool catalog design.',
      'Captured perception, gesture, filesystem, lifecycle, and hardening notes.',
    ],
  },
  {
    date: '2026-07-30',
    title: "What's New tracker",
    category: 'Site System',
    summary: 'Added a dedicated changelog page plus a homepage highlight section for new pages, features, and deployments.',
    href: '/whats-new',
    items: [
      'Created a central update feed for site changes.',
      'Added a homepage preview above Mission Logs.',
      'Made recent feature launches easier to discover.',
    ],
  },
  {
    date: '2026-07-29',
    title: 'iPhone jailbreak get started map',
    category: 'Guide',
    summary: 'Added an iPhone model selector based on the MIT licensed iOS Guide and AppleDB compatibility data.',
    href: '/iphone-jailbreak-wizard',
    items: [
      'Extracted iPhone model groups, iOS version ranges, and recommendation links.',
      'Added model search and source attribution.',
      'Linked users back to the upstream guide for current instructions.',
    ],
  },
  {
    date: '2026-07-29',
    title: 'JimWas Recorder feature page',
    category: 'Product',
    summary: 'Added a product page and homepage hero for the iOS 16 Dopamine background recorder project.',
    href: '/jimwas-recorder',
    items: [
      'Featured video, audio, and photo capture modes.',
      'Highlighted watchdog recovery, haptics, and crash safe segments.',
      'Added a direct install/contact path.',
    ],
  },
  {
    date: '2026-05-13',
    title: 'Space drinks explainer',
    category: 'Article',
    summary: 'Added a standalone page explaining what astronauts drink in space and how microgravity changes the rules.',
    href: '/space-drinks',
    items: [
      'Covered recycled water, drink pouches, coffee, tea, juice, and carbonation limits.',
      'Matched the site mission control visual language.',
      'Added a direct route from the homepage navigation.',
    ],
  },
  {
    date: '2026-05-07',
    title: 'Love Signal moved to its own page',
    category: 'Interactive',
    summary: 'Moved the Mars Matrix ASMR widget off the homepage and onto a dedicated Love Signal route.',
    href: '/love-signal',
    items: [
      'Preserved the matrix rain canvas experience.',
      'Kept the homepage lighter and easier to scan.',
      'Updated the Transmit link to route back to contact.',
    ],
  },
  {
    date: '2026-05-07',
    title: 'Mission recorder stop fix',
    category: 'Tooling',
    summary: 'Updated the local voice to log recorder so pressing Return stops recording reliably.',
    items: [
      'Replaced blocking input with direct terminal key handling.',
      'Restored terminal settings after recording.',
      'Kept Ctrl+C interruption behavior intact.',
    ],
  },
  {
    date: '2026-05-07',
    title: 'Live app ads.txt verified',
    category: 'Monetization',
    summary: 'Confirmed the AdMob app ads.txt file is present locally and served from the live root website.',
    href: '/app-ads.txt',
    items: [
      'Verified the Google publisher line.',
      'Confirmed the live www route returns 200 OK.',
      'Checked the non www redirect path.',
    ],
  },
];
