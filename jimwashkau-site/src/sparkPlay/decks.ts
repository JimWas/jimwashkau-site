export type DeckMode = 'ask' | 'say' | 'notice';
export type DeckAccent = 'rose' | 'brand' | 'amber' | 'emerald' | 'cyan' | 'orange';

export interface DateCard {
  prompt: string;
  options?: [string, string];
  note?: string;
  followUps: string[];
}

export interface Deck {
  id: string;
  number: string;
  title: string;
  kicker: string;
  description: string;
  tags: string[];
  accent: DeckAccent;
  mode: DeckMode;
  cards: DateCard[];
}

const whyThatOne = ["Why that one?", "What's the last time you picked it?"];

function choice(prompt: string, a: string, b: string, followUps = whyThatOne): DateCard {
  return { prompt, options: [a, b], followUps };
}

function ask(prompt: string, followUps: string[], note?: string): DateCard {
  return { prompt, followUps, note };
}

function nhie(text: string): DateCard {
  return {
    prompt: `Never have I ever ${text}`,
    note: 'If she has, ask for the story. If she has not, ask whether she would try it.',
    followUps: ['Tell me the story.', 'Would you do it again?'],
  };
}

export const DECKS: Deck[] = [
  {
    id: 'openers',
    number: '01',
    title: 'Openers',
    kicker: 'First five minutes',
    description: 'Low-pressure questions that get a real answer, not a job interview.',
    tags: ['WARM-UP', '12 PROMPTS'],
    accent: 'rose',
    mode: 'ask',
    cards: [
      ask("What's been the best part of your week so far?", [
        'What made it good?',
        'Was it planned or spontaneous?',
      ]),
      ask('How do you usually spend a free Sunday?', [
        'What makes a Sunday feel wasted?',
        "What's your ideal version?",
      ]),
      ask("What's something you're looking forward to this month?", [
        "What's the plan?",
        'Are you a planner or a wing-it person?',
      ]),
      ask("What's a small thing that always improves your day?", [
        'When did you last notice it?',
        'Is that a new thing or always been true?',
      ]),
      ask("What's the last thing that made you laugh out loud?", [
        'What happened next?',
        'What kind of humor gets you every time?',
      ]),
      ask("What's a place in this city you'd take someone who's never been?", [
        'What do you order there?',
        'Is it a hidden spot or a classic?',
      ]),
      ask("What's a hobby you've picked up recently?", [
        'What got you into it?',
        "What's the learning curve been like?",
      ]),
      ask("What's something you could talk about for an hour?", [
        'Give me the short version.',
        'How did you get into it?',
      ]),
      ask('Are you more of a planner or a last-minute person?', [
        "What's the best thing you've done last-minute?",
        "What's the plan you're proudest of?",
      ]),
      ask("What's your go-to order when you want to feel like yourself?", [
        'Where from?',
        'Is there a story behind it?',
      ]),
      ask("What's your version of a perfect first date?", [
        'What makes it work?',
        "What's the worst first-date idea you've heard?",
      ]),
      ask("What's something you're curious about right now?", [
        'What sparked it?',
        "What's stopping you from trying it?",
      ]),
    ],
  },
  {
    id: 'this-or-that',
    number: '02',
    title: 'This or That',
    kicker: 'Rapid fire',
    description: 'Fast preferences, easy follow-ups. Good for the first drink.',
    tags: ['PLAYFUL', '14 PROMPTS'],
    accent: 'brand',
    mode: 'ask',
    cards: [
      choice('Coffee or tea?', 'Coffee', 'Tea', ['How do you take it?', "What's your usual order?"]),
      choice('Morning person or night person?', 'Morning', 'Night', [
        "What's your best hour?",
        "What's the first thing you do when you wake up?",
      ]),
      choice('Texting or phone calls?', 'Texting', 'Phone calls', whyThatOne),
      choice('Beach or mountains?', 'Beach', 'Mountains', [
        'What do you do there?',
        'Which one is closer to your childhood?',
      ]),
      choice('Dogs or cats?', 'Dogs', 'Cats', [
        "What's your pet history?",
        "What's the best pet name you've heard?",
      ]),
      choice('Plan it or wing it?', 'Plan it', 'Wing it', [
        "What's the best trip you've taken?",
        "What's the plan you're weirdly proud of?",
      ]),
      choice('Sweet breakfast or savory breakfast?', 'Sweet', 'Savory', [
        "What's your go-to?",
        "What's the most overrated breakfast food?",
      ]),
      choice('City or countryside?', 'City', 'Countryside', [
        'Could you live there?',
        'What would you miss?',
      ]),
      choice('Movie theater or couch?', 'Movie theater', 'Couch', [
        "What's the last movie that got you?",
        "What's your comfort watch?",
      ]),
      choice('Books or podcasts?', 'Books', 'Podcasts', [
        "What's on your list right now?",
        "What's one you've recommended to everyone?",
      ]),
      choice('Cook or order in?', 'Cook', 'Order in', [
        "What's your signature dish?",
        "What's the meal you'd never cook?",
      ]),
      choice('Window seat or aisle seat?', 'Window', 'Aisle', [
        'What does your flight ritual look like?',
        "What's the longest flight you've taken?",
      ]),
      choice('Big group or small group?', 'Big group', 'Small group', [
        "What's your ideal night out?",
        "What's the last great dinner party you went to?",
      ]),
      choice('Early to the party or fashionably late?', 'Early', 'Fashionably late', [
        'What time do you actually show up?',
        'Does it depend on the party?',
      ]),
    ],
  },
  {
    id: 'would-you-rather',
    number: '03',
    title: 'Would You Rather',
    kicker: 'Playful dilemmas',
    description: 'Silly trade-offs that reveal how she thinks and what she values.',
    tags: ['PLAYFUL', '14 PROMPTS'],
    accent: 'amber',
    mode: 'ask',
    cards: [
      choice(
        'Would you rather have unlimited travel or unlimited free dinners?',
        'Unlimited travel',
        'Free dinners forever',
      ),
      choice(
        'Would you rather live somewhere warm or somewhere with four seasons?',
        'Somewhere warm',
        'Four seasons',
      ),
      choice(
        'Would you rather never wait in line again or never sit in traffic again?',
        'Never wait in line',
        'Never sit in traffic',
      ),
      choice(
        'Would you rather know your future or change one thing from your past?',
        'Know your future',
        'Change your past',
      ),
      choice(
        'Would you rather only listen to music or only watch movies?',
        'Only music',
        'Only movies',
      ),
      choice(
        'Would you rather always be ten minutes early or ten minutes late?',
        'Ten minutes early',
        'Ten minutes late',
      ),
      choice(
        'Would you rather have a perfect memory or perfect intuition?',
        'Perfect memory',
        'Perfect intuition',
      ),
      choice(
        'Would you rather have a tiny city apartment or a house an hour outside town?',
        'Tiny city apartment',
        'House outside town',
      ),
      choice(
        'Would you rather read every book or speak every language?',
        'Read every book',
        'Speak every language',
      ),
      choice(
        'Would you rather have one epic adventure or ten quiet weekends?',
        'One epic adventure',
        'Ten quiet weekends',
      ),
      choice('Would you rather always cook or always clean?', 'Always cook', 'Always clean'),
      choice(
        'Would you rather live without coffee or live without dessert?',
        'Live without coffee',
        'Live without dessert',
      ),
      choice('Would you rather meet your hero or become your hero?', 'Meet your hero', 'Become your hero'),
      choice(
        'Would you rather have a dog that lives forever or a cat that talks?',
        'Dog that lives forever',
        'Cat that talks',
      ),
    ],
  },
  {
    id: 'never-have-i-ever',
    number: '04',
    title: 'Never Have I Ever',
    kicker: 'Story bait',
    description: 'Not a drinking game. A one-question excuse to hear the good story.',
    tags: ['STORIES', '16 PROMPTS'],
    accent: 'emerald',
    mode: 'ask',
    cards: [
      nhie('...traveled somewhere alone.'),
      nhie('...missed a flight or a train.'),
      nhie('...sent a text to the wrong person.'),
      nhie('...cried at a movie in the theater.'),
      nhie('...quit something and felt relieved.'),
      nhie('...met someone famous.'),
      nhie('...done karaoke in front of strangers.'),
      nhie('...danced in the rain.'),
      nhie("...taken a trip with less than a week's notice."),
      nhie('...broken a bone.'),
      nhie('...spent an entire day in bed.'),
      nhie("...tried a food you swore you'd hate."),
      nhie('...had a crush on a fictional character.'),
      nhie('...gone on a blind date.'),
      nhie('...laughed until you cried.'),
      nhie('...stayed up all night talking to someone.'),
    ],
  },
  {
    id: 'two-truths',
    number: '05',
    title: 'Two Truths',
    kicker: 'Ask her to play',
    description: 'She gives two truths and a lie. You guess, then explain your reasoning.',
    tags: ['GAME', '8 THEMES'],
    accent: 'cyan',
    mode: 'ask',
    cards: [
      ask(
        'Ask her for two truths and a lie about her childhood.',
        ['Which one did I get wrong?', "What's the story behind the lie?"],
        'Let her finish all three before you guess. Say your reasoning out loud before she reveals it.',
      ),
      ask(
        'Ask her for two truths and a lie about her travels.',
        ['Which one did I get wrong?', 'Where would you go back to tomorrow?'],
        'Let her finish all three before you guess. Say your reasoning out loud before she reveals it.',
      ),
      ask(
        'Ask her for two truths and a lie about jobs she has had.',
        ['Which one did I get wrong?', "What's the job you'd never do again?"],
        'Let her finish all three before you guess. Say your reasoning out loud before she reveals it.',
      ),
      ask(
        'Ask her for two truths and a lie about her family.',
        ['Which one did I get wrong?', "What's the story behind that one?"],
        'Let her finish all three before you guess. Say your reasoning out loud before she reveals it.',
      ),
      ask(
        'Ask her for two truths and a lie about her hidden talents.',
        ['Which one did I get wrong?', 'Show me the talent later?'],
        'Let her finish all three before you guess. Say your reasoning out loud before she reveals it.',
      ),
      ask(
        'Ask her for two truths and a lie about food.',
        ['Which one did I get wrong?', "What's the meal you'd cook for someone?"],
        'Let her finish all three before you guess. Say your reasoning out loud before she reveals it.',
      ),
      ask(
        'Ask her for two truths and a lie about music.',
        ['Which one did I get wrong?', "What's the first concert you ever went to?"],
        'Let her finish all three before you guess. Say your reasoning out loud before she reveals it.',
      ),
      ask(
        'Ask her for two truths and a lie about first dates.',
        ['Which one did I get wrong?', "What's the best first date you've had?"],
        'Let her finish all three before you guess. Say your reasoning out loud before she reveals it.',
      ),
    ],
  },
  {
    id: 'deep-end',
    number: '06',
    title: 'The Deep End',
    kicker: 'Second half of the night',
    description: 'Deeper questions for when the small talk has done its job.',
    tags: ['DEPTH', '20 PROMPTS'],
    accent: 'orange',
    mode: 'ask',
    cards: [
      ask('What does a good life look like to you right now?', [
        "What's one piece of that you already have?",
        'What would need to change?',
      ]),
      ask("What's something you've changed your mind about this year?", [
        'What changed it?',
        'Do you miss the old view?',
      ]),
      ask("Who's someone who shaped how you see relationships?", [
        'What did they teach you?',
        'Do you still agree with them?',
      ]),
      ask('What do you wish people understood about you faster?', [
        'What makes it hard to show?',
        'Who gets it right away?',
      ]),
      ask("What's a fear you've outgrown?", [
        'What helped?',
        "What's a fear you're still working on?",
      ]),
      ask('When do you feel most like yourself?', [
        'Where are you when that happens?',
        "Who's usually there?",
      ]),
      ask("What's something you're proud of that wouldn't show up on a resume?", [
        'How long did it take?',
        'Did anyone notice?',
      ]),
      ask('What makes you feel cared for?', [
        "What's a small version of that?",
        'Do you find it easy to ask for?',
      ]),
      ask("What's something you're still figuring out?", [
        'What would help?',
        'Is it exciting or annoying?',
      ]),
      ask('What does your support system look like?', [
        "Who's the person you call first?",
        'How did you build it?',
      ]),
      ask("What's a belief about love you've held onto?", [
        'Where did it come from?',
        'Has it served you well?',
      ]),
      ask("What's a risk you're glad you took?", [
        'What were you afraid of?',
        'Would you do it again?',
      ]),
      ask("What do you do when you're overwhelmed?", [
        'What actually helps?',
        "What doesn't?",
      ]),
      ask("What's a compliment you've never forgotten?", [
        'Who said it?',
        'Why did it land?',
      ]),
      ask("What's something you want more of in your life?", [
        "What's the smallest step?",
        "What's getting in the way?",
      ]),
      ask('How do you know when you trust someone?', [
        'Is it instant or built?',
        'Has it ever been wrong?',
      ]),
      ask("What's a small ritual that keeps you grounded?", [
        'When did it start?',
        'What happens if you skip it?',
      ]),
      ask('What would you want a partner to know about you early on?', [
        "What's the best way to learn it?",
        "What's a misconception people have?",
      ]),
      ask("What's something you've made peace with?", [
        'How long did it take?',
        'What helped?',
      ]),
      ask('What kind of connection are you looking for right now?', [
        'What does that look like day to day?',
        "What's a dealbreaker for you?",
      ], 'Ask this only if the date is going well and you actually want the answer.'),
    ],
  },
  {
    id: 'green-flags',
    number: '07',
    title: 'Green Flags',
    kicker: 'What to notice',
    description: 'Small signals worth paying attention to. Patterns, not perfection.',
    tags: ['REFERENCE', '12 SIGNS'],
    accent: 'brand',
    mode: 'notice',
    cards: [
      {
        prompt: 'She asks a follow-up about something you said.',
        note: 'Curiosity beats charm. Go deeper instead of changing the subject.',
        followUps: ['Name it: “I liked that you asked about that.”', 'Return the curiosity.'],
      },
      {
        prompt: 'She disagrees without making it weird.',
        note: "Comfort with friction is a skill. You don't need to agree to connect.",
        followUps: ['Ask what shaped her view.', 'Share yours without defending it.'],
      },
      {
        prompt: 'She names what she wants.',
        note: 'Directness saves everyone time. Reward it with a clear answer.',
        followUps: ['Say what you want too.', "Don't make her guess."],
      },
      {
        prompt: "She's kind to staff.",
        note: "How someone treats people who can't help them is a strong signal.",
        followUps: ['Notice it quietly.', 'Match the energy.'],
      },
      {
        prompt: 'She laughs at herself.',
        note: 'Self-awareness without self-deprecation is a good sign.',
        followUps: ['Laugh with her, not at her.', 'Share a small embarrassing story of your own.'],
      },
      {
        prompt: "She has a life she's excited about.",
        note: 'Friends, hobbies, plans. You want someone with a full life, not a vacancy.',
        followUps: ['Ask about the thing she lit up about.', 'Remember it for next time.'],
      },
      {
        prompt: 'She respects a small no.',
        note: 'You suggested something and she passed. Did she do it cleanly? Did you?',
        followUps: ['Let it go without a pitch.', 'Offer an alternative once, then move on.'],
      },
      {
        prompt: 'She checks in on your comfort.',
        note: 'Temperature, pace, how the night is going. Small attentions count.',
        followUps: ['Answer honestly.', 'Check in on hers too.'],
      },
      {
        prompt: 'She remembers a detail from earlier.',
        note: 'Not a test. Just a nice thing to notice and name.',
        followUps: ['“You remembered that.”', 'Bring it back later in the night.'],
      },
      {
        prompt: "She's curious about your interests.",
        note: "You don't need shared hobbies. You need shared interest in each other.",
        followUps: ['Give her the accessible version.', 'Ask what she would try once.'],
      },
      {
        prompt: 'She says “I don’t know” when she means it.',
        note: 'Honesty over performance. Give her room to think.',
        followUps: ['Wait a beat.', 'Offer your own uncertain answer.'],
      },
      {
        prompt: 'She makes the next plan easier.',
        note: "A clear “I'd like to see you again” or a clean “not for me” is a gift.",
        followUps: ["Match that clarity.", "Don't make her carry the follow-up alone."],
      },
    ],
  },
  {
    id: 'silence-savers',
    number: '08',
    title: 'Silence Savers',
    kicker: 'When the conversation dips',
    description: 'Lines that reset the room without making it a big deal.',
    tags: ['RECOVERY', '10 LINES'],
    accent: 'rose',
    mode: 'say',
    cards: [
      {
        prompt: 'Okay, random question: what’s your most controversial food opinion?',
        note: 'Use it when the conversation dips, not when it is already working.',
        followUps: ['Defend your own bad take.', 'Ask what food she would never give up.'],
      },
      {
        prompt: 'I’m having a good time. What’s been your favorite part so far?',
        note: 'A reset that also says something true. Use it once.',
        followUps: ['Share your favorite part.', 'Ask what she wants the rest of the night to look like.'],
      },
      {
        prompt: 'If we had to leave right now and go anywhere, where would we go?',
        note: 'Hypothetical plans are low-stakes and reveal a lot.',
        followUps: ['What’s the first thing you’d do there?', 'Would it be a weekend or a week?'],
      },
      {
        prompt: 'What’s something you could teach me in five minutes?',
        note: 'Lets her be the expert for a minute.',
        followUps: ['Teach me the most important part.', 'What’s the hardest thing about it?'],
      },
      {
        prompt: 'What’s the last thing that made you stop scrolling?',
        note: 'A modern question that usually gets a specific answer.',
        followUps: ['What happened next?', 'Did you send it to anyone?'],
      },
      {
        prompt: 'What’s a small thing you’re weirdly good at?',
        note: 'Silly, specific, and easy to answer.',
        followUps: ['Show me later?', 'How did you discover that?'],
      },
      {
        prompt: 'Tell me about the best meal you’ve had recently.',
        note: 'Food stories are reliable and usually come with a plan.',
        followUps: ['Where was it?', 'Would you go back tomorrow?'],
      },
      {
        prompt: 'What’s a place you’ve been that surprised you?',
        note: 'Good for a travel thread without asking “where have you traveled?”',
        followUps: ['What surprised you most?', 'Would you live there?'],
      },
      {
        prompt: 'Who in your life gives the best advice?',
        note: 'A softer way to learn about her people.',
        followUps: ['What’s the best thing they ever told you?', 'Do you take it?'],
      },
      {
        prompt: 'What’s something you’re looking forward to this week?',
        note: 'Ends the lull with momentum instead of another interview question.',
        followUps: ['What’s the plan?', 'What would make it better?'],
      },
    ],
  },
];

export const TOTAL_PROMPTS = DECKS.reduce((total, deck) => total + deck.cards.length, 0);

export const DATE_IDEAS = [
  {
    label: 'Low-key',
    title: 'Bookstore + coffee',
    body: 'Browse separately for ten minutes, pick one book for the other, then talk about the choice.',
  },
  {
    label: 'Active',
    title: 'Mini golf or an arcade bar',
    body: 'Enough movement to fill silences, enough downtime to actually talk between rounds.',
  },
  {
    label: 'Big swing',
    title: 'A day trip with one fixed plan',
    body: 'One anchor reservation, then leave room for a walk, a snack, and changing your mind.',
  },
];
