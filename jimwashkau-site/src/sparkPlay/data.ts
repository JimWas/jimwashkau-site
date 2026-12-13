export type PlayerIndex = 1 | 2;
export type GameKey = 'connect4' | 'tictactoe' | 'checkers' | 'nhie' | 'wyr' | 'ttal';

export interface GameMeta {
  key: GameKey;
  number: string;
  title: string;
  kicker: string;
  description: string;
  tags: string[];
}

export const GAMES: GameMeta[] = [
  {
    key: 'connect4',
    number: '01',
    title: 'Drop & Flirt',
    kicker: 'Connect Four',
    description: 'Four in a row takes the round. The loser reads the next date prompt out loud.',
    tags: ['COMPETITIVE', '5 MIN'],
  },
  {
    key: 'tictactoe',
    number: '02',
    title: 'Hearts vs Flames',
    kicker: 'Tic Tac Toe',
    description: 'A best-of-three grudge match. Fast, petty, and a perfect excuse to sit closer.',
    tags: ['QUICK', '3 MIN'],
  },
  {
    key: 'checkers',
    number: '03',
    title: 'Crown Your Match',
    kicker: 'Checkers',
    description: 'Classic checkers with forced captures. Absolutely no mercy on a first date.',
    tags: ['STRATEGY', '15 MIN'],
  },
  {
    key: 'nhie',
    number: '04',
    title: 'Confession Deck',
    kicker: 'Never Have I Ever',
    description: 'Vote in secret, reveal together, and find out where your stories overlap.',
    tags: ['GET TO KNOW', '10 MIN'],
  },
  {
    key: 'wyr',
    number: '05',
    title: 'Vibe Check',
    kicker: 'Would You Rather',
    description: 'Pick secretly. Reveal together. Every match adds to the chemistry score.',
    tags: ['QUIZ', '8 MIN'],
  },
  {
    key: 'ttal',
    number: '06',
    title: 'Bluff & Banter',
    kicker: 'Two Truths & a Lie',
    description: 'Three stories, one lie. Guess right and earn a follow-up question worth asking.',
    tags: ['STORYTELLING', '10 MIN'],
  },
];

export const ICEBREAKERS = [
  "What's a small thing someone does that instantly makes you feel safe?",
  "What's your go-to comfort meal after a long week?",
  'If we booked a weekend trip tomorrow, where are we going?',
  "What's a green flag you notice right away?",
  "What's something you're secretly competitive about?",
  "What's the last thing that made you laugh out loud?",
  "What's a hobby you'd love to learn together?",
  'What does your ideal Sunday look like?',
  "What's a song that always puts you in a good mood?",
  "What's something you've changed your mind about recently?",
  "What's the best date you've ever been on?",
  "What's a tiny risk you're glad you took?",
  "Who's your comfort celebrity?",
  "What's a food opinion you'll defend to the end?",
  "What's something you want more of this year?",
  "What's the most romantic thing you've seen in real life?",
];

export type NhieCategory = 'all' | 'sweet' | 'adventure' | 'flirty' | 'deep';

export interface NhieCard {
  cat: Exclude<NhieCategory, 'all'>;
  label: string;
  text: string;
}

export const NHIE_CATEGORIES: { key: NhieCategory; label: string }[] = [
  { key: 'all', label: 'All decks' },
  { key: 'sweet', label: 'Sweet' },
  { key: 'adventure', label: 'Adventure' },
  { key: 'flirty', label: 'Flirty' },
  { key: 'deep', label: 'Deep' },
];

export const NHIE_CARDS: NhieCard[] = [
  { cat: 'sweet', label: 'Sweet', text: '...made a playlist for someone before the first date.' },
  { cat: 'sweet', label: 'Sweet', text: '...rearranged my whole evening for a good conversation.' },
  { cat: 'sweet', label: 'Sweet', text: '...cried at a movie and blamed the onions.' },
  { cat: 'sweet', label: 'Sweet', text: '...kept a small souvenir from a first date.' },
  { cat: 'sweet', label: 'Sweet', text: '...learned a skill just to impress someone.' },
  { cat: 'sweet', label: 'Sweet', text: '...texted “I made it home” before they asked.' },
  { cat: 'adventure', label: 'Adventure', text: "...booked a flight with less than a week's notice." },
  { cat: 'adventure', label: 'Adventure', text: '...gone on a sunrise hike with someone I just met.' },
  { cat: 'adventure', label: 'Adventure', text: '...driven somewhere far just for the food.' },
  { cat: 'adventure', label: 'Adventure', text: '...camped under the stars.' },
  { cat: 'adventure', label: 'Adventure', text: '...taken a solo trip and loved it.' },
  { cat: 'adventure', label: 'Adventure', text: '...said yes to a plan with no details.' },
  { cat: 'flirty', label: 'Flirty', text: '...made the first move.' },
  { cat: 'flirty', label: 'Flirty', text: '...kissed on a first date.' },
  { cat: 'flirty', label: 'Flirty', text: '...danced in the rain with someone.' },
  { cat: 'flirty', label: 'Flirty', text: '...gone on a blind date.' },
  { cat: 'flirty', label: 'Flirty', text: '...sent a risky text and immediately put the phone down.' },
  { cat: 'flirty', label: 'Flirty', text: '...been caught checking someone out.' },
  { cat: 'deep', label: 'Deep', text: '...stayed up all night just talking.' },
  { cat: 'deep', label: 'Deep', text: '...moved somewhere without knowing anyone.' },
  { cat: 'deep', label: 'Deep', text: '...completely changed my mind about my “type.”' },
  { cat: 'deep', label: 'Deep', text: '...taken a big leap for a relationship.' },
  { cat: 'deep', label: 'Deep', text: '...kept a journal for more than a year.' },
  { cat: 'deep', label: 'Deep', text: '...apologized first after a fight.' },
];

export type WyrCategory = 'all' | 'everyday' | 'travel' | 'datenight' | 'random';

export interface WyrCard {
  cat: Exclude<WyrCategory, 'all'>;
  label: string;
  a: string;
  b: string;
}

export const WYR_CATEGORIES: { key: WyrCategory; label: string }[] = [
  { key: 'all', label: 'All dilemmas' },
  { key: 'everyday', label: 'Everyday' },
  { key: 'travel', label: 'Travel' },
  { key: 'datenight', label: 'Date night' },
  { key: 'random', label: 'Random' },
];

export const WYR_CARDS: WyrCard[] = [
  { cat: 'everyday', label: 'Everyday', a: 'Brunch at eleven', b: 'Coffee at seven, then a long walk' },
  { cat: 'everyday', label: 'Everyday', a: 'A dog', b: 'A cat' },
  { cat: 'everyday', label: 'Everyday', a: 'Texting throughout the day', b: 'One long call at night' },
  { cat: 'everyday', label: 'Everyday', a: 'A plan for every hour', b: 'Wing it and see' },
  { cat: 'travel', label: 'Travel', a: 'Window seat', b: 'Aisle seat' },
  { cat: 'travel', label: 'Travel', a: 'Beach vacation', b: 'Mountain cabin' },
  { cat: 'travel', label: 'Travel', a: 'Road trip with a great playlist', b: 'Direct flight, no layovers' },
  { cat: 'travel', label: 'Travel', a: 'Hotel with a view', b: 'Tiny cabin off-grid' },
  { cat: 'datenight', label: 'Date night', a: 'Cook dinner together', b: 'Order in and take over the couch' },
  { cat: 'datenight', label: 'Date night', a: 'Live music', b: 'Movie night' },
  { cat: 'datenight', label: 'Date night', a: 'Coffee date', b: 'Rooftop drinks' },
  { cat: 'datenight', label: 'Date night', a: 'Comedy show', b: 'Arcade bar' },
  { cat: 'random', label: 'Random', a: 'Only sing instead of speak', b: 'Only dance everywhere you walk' },
  { cat: 'random', label: 'Random', a: 'Free flights forever', b: 'Free dinners forever' },
  { cat: 'random', label: 'Random', a: 'Visit the past', b: 'Visit the future' },
  { cat: 'random', label: 'Random', a: 'Always ten minutes early', b: 'Always ten minutes late' },
];

export const TTAL_PLACEHOLDERS = [
  "I've broken a bone and finished the hike anyway.",
  'I once met a celebrity at an airport and said nothing.',
  "I can't whistle. Not even a little.",
];
