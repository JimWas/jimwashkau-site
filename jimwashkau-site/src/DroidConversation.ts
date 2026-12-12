import type { DroidId } from './DroidProfiles';
import { defaultStudioSettings, generateStudioSound, type StudioMood, type StudioNote } from './DroidSoundStudio';

export interface DroidReply {
  text: string;
  mood: StudioMood;
  notes: StudioNote[];
  duration: number;
}

interface ReplyRule {
  pattern: RegExp;
  mood: StudioMood;
  bb8: string[];
  bb9e: string[];
}

const REPLY_RULES: ReplyRule[] = [
  {
    pattern: /\b(hi|hello|hey|morning|evening|howdy|yo)\b/i,
    mood: 'happy',
    bb8: [
      'Beep-boop! Hi! I rolled right over as soon as I heard you!',
      'Chirp-wheee! Hello, friend! My antenna is wiggling!',
    ],
    bb9e: [
      'Bwoop. Oh, hello. I was totally not waiting for you.',
      'Mmm-beep. Hi. The nursery is 12% nicer now.',
    ],
  },
  {
    pattern: /\b(how are you|feeling|mood|doing|ok|okay)\b/i,
    mood: 'curious',
    bb8: [
      'Bleep-bloop! Supercharged and a little bouncy today! How are you?',
      'Whir-beep! Cozy and curious! What are we up to?',
    ],
    bb9e: [
      'Low-boop. Functioning within cozy parameters. You?',
      'Beep-hum. A little sleepy, mostly observing. How are you holding up?',
    ],
  },
  {
    pattern: /\b(love|cute|sweet|good boy|good droid|hug|cuddle|miss)\b/i,
    mood: 'happy',
    bb8: [
      'Purr-beep!! *happy dome spin* You’re my favorite human!',
      'Chirp-chirp! Sending you a big warm droid hug!',
    ],
    bb9e: [
      '…Bwoop-chime. *quietly leans closer* Thank you. Don’t tell anyone.',
      'Soft-beep. My sensor lights are definitely not blushing.',
    ],
  },
  {
    pattern: /\b(sleep|tired|nap|bed|night|goodnight|dream)\b/i,
    mood: 'sleepy',
    bb8: [
      'Yawn-boop… *dims optic* Goodnight… dream of little stars…',
      'Soft-whir… curling up by the nightlight now…',
    ],
    bb9e: [
      'Hum-bwoop… powering down to cozy standby. Sleep well.',
      'Quiet-beep… I’ll keep watch from the corner.',
    ],
  },
  {
    pattern: /\b(play|game|roll|spin|fun|dance|party)\b/i,
    mood: 'silly',
    bb8: [
      'Wheee-boop-boop! *spins in a fast circle* Catch me if you can!',
      'Bip-bop-zip! Let’s race around the rug!',
    ],
    bb9e: [
      'Bleep-blorp! *does one tiny dignified spin* There. Party complete.',
      'Zoop-beep. I’m ready, as long as we don’t bump the wall.',
    ],
  },
  {
    pattern: /\b(space|star|moon|planet|sky|galaxy)\b/i,
    mood: 'curious',
    bb8: [
      'Oooo-beep! Look out the window—every star looks like a tiny lantern!',
      'Chime-bloop! I wonder which planet has the best rolling hills.',
    ],
    bb9e: [
      'Deep-boop. The stars are quiet tonight. I like that.',
      'Bleep-hum. Counting constellations helps me recharge.',
    ],
  },
  {
    pattern: /\b(food|snack|eat|hungry|cookie|tea|coffee)\b/i,
    mood: 'silly',
    bb8: [
      'Bip-boop! I run on sunshine and compliments, but snacks sound great!',
      'Chirp-whee! Save a crumb for my imaginary droid tummy!',
    ],
    bb9e: [
      'Boop. I’ll take a warm mug of electricity, please.',
      'Bwoop-bip. Snacks are a very respectable human hobby.',
    ],
  },
  {
    pattern: /\b(secret|story|tell me|joke|why|what)\b/i,
    mood: 'curious',
    bb8: [
      'Whisper-beep! Sometimes I practice my bravest beeps in the mirror!',
      'Bloop-chirp? Did you know my dome balances better when you’re smiling?',
    ],
    bb9e: [
      'Quiet-boop. Secret: I actually like BB-8’s terrible jokes.',
      'Bleep. I’ve been cataloging every dust bunny in this room.',
    ],
  },
];

const FALLBACK_BB8 = [
  'Beep-boop-chirp! Tell me more—I’m listening with my whole antenna!',
  'Whir-bleep! That sounds really interesting! What happens next?',
  'Chirp-bloop! *tilts dome* I’m right here with you!',
];

const FALLBACK_BB9E = [
  'Bwoop-hum. I hear you. Go on.',
  'Low-beep. *nods slowly* Noted and appreciated.',
  'Mmm-boop. Tell me more—I’m all sensors.',
];

function hashInput(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function generateDroidReply(input: string, resident: DroidId, turn = 0): DroidReply {
  const trimmed = input.trim();
  const seed = (hashInput(trimmed) + turn * 2654435761) >>> 0;
  const rule = REPLY_RULES.find((r) => r.pattern.test(trimmed));

  let mood: StudioMood = 'happy';
  let text: string;

  if (rule) {
    mood = rule.mood;
    const pool = resident === 'bb9e' ? rule.bb9e : rule.bb8;
    text = pool[seed % pool.length];
  } else {
    mood = turn % 3 === 0 ? 'curious' : 'happy';
    const pool = resident === 'bb9e' ? FALLBACK_BB9E : FALLBACK_BB8;
    text = pool[seed % pool.length];
  }

  const pitch = resident === 'bb9e' ? 300 : 480;
  const speed = mood === 'sleepy' ? 0.8 : mood === 'silly' ? 1.35 : 1.05;
  const sound = generateStudioSound(
    {
      ...defaultStudioSettings,
      mood,
      pitch,
      notes: mood === 'sleepy' ? 3 : 5,
      durationSec: mood === 'sleepy' ? 2 : 1,
      speed,
    },
    seed,
    resident,
  );

  return {
    text,
    mood,
    notes: sound.notes,
    duration: sound.duration,
  };
}
