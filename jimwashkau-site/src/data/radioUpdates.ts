export type RadioUpdate = {
  date: string;
  title: string;
  summary: string;
  tracksAdded?: string[];
  items: string[];
};

/** Station changelog for /radio — newest first. Update when songs are added or removed. */
export const radioUpdates: RadioUpdate[] = [
  {
    date: '2026-12-18',
    title: 'Stryker for President & Stryker Light',
    summary: 'Six new recordings join the shared station schedule.',
    tracksAdded: [
      'Stryker for President',
      'Stryker for President (2)',
      'Stryker for President (3)',
      'Stryker for President (5)',
      'Stryker Light',
      'Stryker Light (2)',
    ],
    items: [
      'Added 6 tracks to the rotation.',
      'The station now plays 117 tracks across about 8 hours 4 minutes.',
    ],
  },
  {
    date: '2026-10-16',
    title: 'Neon Rain joins the radio',
    summary: 'Thirty Neon Rain recordings join JimWashkau Radio.',
    items: [
      'Added 30 Neon Rain tracks to the shared station schedule.',
      'The station reached 111 tracks across about 7 hours 42 minutes.',
    ],
  },
  {
    date: '2026-10-16',
    title: 'Neon Drift joins the radio',
    summary: 'Thirty Neon Drift recordings join JimWashkau Radio.',
    items: [
      'Added 30 Neon Drift tracks to the shared station schedule.',
      'Removed 37 requested songs from rotation, leaving 81 tracks.',
    ],
  },
  {
    date: '2026-10-09',
    title: 'JimWashkau Radio goes live',
    summary: 'A synchronized station of original Jim Washkau music, around the clock.',
    items: [
      'Launched /radio with a looping playlist from a fixed UTC epoch.',
      'Expanded to 88 original recordings with upcoming tracks and volume controls.',
      'Audio hosted in a separate public GitHub repository.',
    ],
  },
];
