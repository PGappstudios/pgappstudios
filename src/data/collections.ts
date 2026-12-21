/**
 * "Apps for ..." pages (/apps-for/<slug>): one page per shelf, written to help
 * someone choose. The wellbeing shelf already has its own home at /health, so
 * it is deliberately not repeated here.
 *
 * Every fact in `picks` comes from the app's current App Store listing.
 */
import type { GroupId } from './catalog';

export interface Pick {
  slug: string;
  /** "Pick this if ..." */
  best: string;
  cost: string;
  offline: string;
}

export interface Collection {
  slug: string;
  group: GroupId;
  label: string;
  metaTitle: string;
  metaDescription: string;
  /** *asterisks* mark the accent words */
  h1: string;
  lead: string;
  sections: { h: string; p: string[] }[];
  picks: Pick[];
  faqs: { q: string; a: string }[];
  /** blog slugs */
  reading: string[];
}

export const collections: Collection[] = [
  {
    slug: 'learning-portuguese-and-spanish',
    group: 'language',
    label: 'Language apps',
    metaTitle: 'European Portuguese Apps: Which One Should You Pick?',
    metaDescription: 'Four apps for the Portuguese of Portugal and one for the Spanish of Spain, compared: full lessons, daily habit, word games or a 3D story. Pick yours.',
    h1: 'Learn the Portuguese of Portugal, *and the Spanish of Spain*',
    lead: 'Most language apps teach Brazilian Portuguese and Latin American Spanish. Ours teach the accents you will hear in Lisbon, Faro, Madrid and Málaga. There are five, and each one learns differently.',
    sections: [
      {
        h: 'Which European Portuguese app is right for you?',
        p: [
          'Start with how you like to learn. If you want a full course and help with moving, choose Learn European Portuguese Pro: lessons run from A1 to C2, and 40 guides cover AIMA, NIF and visas. If you want one short lesson a day and nothing to plan, Learn Portuguese: Portugal gives you 365 of them.',
          'If you lose interest in lessons, play instead. European Portuguese Quest is five quick word games a day. Expats In Portugal drops you into a 3D town where you learn by talking to people, and you pay once instead of subscribing.',
        ],
      },
      {
        h: 'Why the country matters',
        p: [
          'European and Brazilian Portuguese share a grammar, but the sound is very different. In Portugal, unstressed vowels almost disappear, so words you know on paper can be hard to hear. The everyday vocabulary changes too: a bus is an autocarro in Portugal and an ônibus in Brazil, and breakfast is pequeno-almoço, not café da manhã.',
          'If you are moving to Portugal, learn the version your neighbours speak from day one. The same goes for Spain, where vosotros and the th sound are part of normal speech.',
        ],
      },
    ],
    picks: [
      { slug: 'portugal-lifestyle-pro', best: 'You want a full course, and you are moving to Portugal or already live there', cost: '7 day trial, then a subscription', offline: 'iPhone and Android' },
      { slug: 'portugal-lifestyle-learn-it', best: 'You want one short lesson a day, up to A2', cost: 'Subscription or one time purchase', offline: 'Works offline' },
      { slug: 'european-portuguese-quest', best: 'You have five minutes and like word games', cost: 'Subscription or lifetime purchase', offline: 'Works offline after setup' },
      { slug: 'expats-in-portugal', best: 'You learn best from a story', cost: '4 chapters free, then pay once', offline: 'Works offline' },
      { slug: 'learn-spanish-with-lola', best: 'You are heading to Spain', cost: 'Weekly or yearly subscription', offline: 'Lessons and games work offline' },
    ],
    faqs: [
      { q: 'What is the best app to learn European Portuguese?', a: 'It depends on how you learn. For a full course from A1 to C2 with help on moving to Portugal, choose Learn European Portuguese Pro. For a quick daily game, choose European Portuguese Quest. For a story you play through, choose Expats In Portugal.' },
      { q: 'Does Duolingo teach European Portuguese?', a: 'Duolingo offers a Portuguese course, and it teaches the Brazilian version. For Portugal you need a course taught in the European accent.' },
      { q: 'What level of Portuguese do I need for citizenship?', a: 'Portuguese citizenship asks for A2, usually shown with the CIPLE exam. The 2026 nationality law added other requirements too, so check the current rules before you apply.' },
      { q: 'Can I use two of these apps together?', a: 'Yes. A common pair is Learn European Portuguese Pro for lessons and European Portuguese Quest for five minutes of practice a day.' },
    ],
    reading: ['does-duolingo-teach-european-portuguese', 'european-vs-brazilian-portuguese-differences', 'spain-spanish-vs-latin-american-spanish'],
  },
  {
    slug: 'babies-and-kids',
    group: 'family',
    label: 'Baby and kids apps',
    metaTitle: 'Baby and Kids Apps by Age: Newborn to 12 Years',
    metaDescription: 'Three apps for families, by age: a WHO growth chart and vaccine tracker for babies, learning games for toddlers and science for kids 4 to 12. No tracking.',
    h1: 'Apps for babies and kids, *by age*',
    lead: 'Three apps that follow a child from pregnancy to age 12. No tracking and no account in any of them, and no ads in the two apps made for children.',
    sections: [
      {
        h: 'Pregnancy to 5 years: growth, vaccines and the 3 a.m. questions',
        p: [
          'Baby Growth Tracker Pro is for the parent, not the child. Type in a weight and see the percentile on the WHO growth standards, the same curves many clinics use. Pick the vaccine schedule for Portugal, the UK, the US or the WHO template, and every dose appears with its date.',
          'It is educational and not medical advice. Decisions about your baby belong with your own clinician.',
        ],
      },
      {
        h: 'Ages 1 to 4: first words, colours and counting',
        p: [
          'Baby Games has 17 short learning games led by Bo, a bear who talks your child through each one. One year olds get peekaboo, surprise eggs and tap and hear. Two year olds match, sort and name animals. Three and four year olds trace letters, count to 10 and learn the clock.',
          'Bo picks 3 to 5 games a day and ends with a sticker, which makes it easier to stop.',
        ],
      },
      {
        h: 'Ages 4 to 12: real science, learned by touch',
        p: [
          'Kids Science Explorer has 18 worlds. Children brush sand off a T. rex, pump a beating heart, make a volcano erupt and build a planet. Three levels, for ages 4 to 6, 7 to 9 and 10 to 12, keep it at the right depth, and 15 experiments move the learning to your kitchen table.',
        ],
      },
    ],
    picks: [
      { slug: 'baby-growth-tracker-pro', best: 'Pregnancy to age 5, for parents', cost: 'Free to download, Plus subscription for more charts', offline: 'Data stays on your phone' },
      { slug: 'baby-learning-games', best: 'Toddlers aged 1 to 4', cost: 'Subscription', offline: 'Games work offline' },
      { slug: 'kids-science-explorer', best: 'Curious kids aged 4 to 12', cost: 'Subscription or lifetime purchase', offline: 'Works offline' },
    ],
    faqs: [
      { q: 'What are good learning games for a 1 year old?', a: 'At one, choose cause and effect: a tap that makes a sound, peekaboo or popping balloons, with big targets and no reading. Baby Games has a level for ages 1 to 2 built around those.' },
      { q: 'Is there a science app for kids who cannot read yet?', a: 'Yes. Kids Science Explorer works by touch, so a 4 year old can dig up a dinosaur or build a planet without reading.' },
      { q: 'Which app shows WHO growth percentiles?', a: 'Baby Growth Tracker Pro uses the WHO Child Growth Standards for weight, length and head circumference from birth to five years, with corrected age for babies born early. It is educational, not medical advice.' },
      { q: 'Are these apps safe for children?', a: 'The two kids apps have no ads, no chat and no account, and purchases sit behind a grown up check.' },
    ],
    reading: ['best-educational-games-toddlers-1-4', 'baby-growth-percentiles-explained', 'easy-science-experiments-for-kids-at-home'],
  },
  {
    slug: 'sport-and-outdoors',
    group: 'sport',
    label: 'Sport and outdoor apps',
    metaTitle: 'Pickleball, Cycling, Fishing and Gym Apps for iPhone',
    metaDescription: 'Find a pickleball game, a cycling buddy or the best tide for fishing, and log every gym session. Four iPhone apps for people who would rather be outside.',
    h1: 'Apps for people who would rather *be outside*',
    lead: 'Find someone to play with, someone to ride with, the right tide or the next set. Four apps, one for each reason to leave the house.',
    sections: [
      {
        h: 'Find people to play and ride with',
        p: [
          'The hard part of pickleball and cycling is often the other people. DinkUp puts courts, live check ins and open games on one map, so you can see who is playing before you drive there. Cyclebuddy does the same for bike rides: you see the pace, the start point and how many places are left, then join the group chat.',
          'The core of both apps is free: finding courts or rides, joining and messaging.',
        ],
      },
      {
        h: 'Know when to go',
        p: [
          'TideHook works out tide times, bite windows and the right bait on your phone, so it still answers when you are standing on a rock with no signal. It covers 3,996 tide stations, 1,339 fishing spots and 85 species. Stations are densest in the USA and the UK, and the app tells you how far away yours is. It is not for navigation.',
        ],
      },
      {
        h: 'Keep training when the weather turns',
        p: [
          'Gritvit is a gym workout tracker with 8 programs. Every set starts filled in with what you lifted last time, and your streak counts weeks instead of days, so rest never breaks it.',
        ],
      },
    ],
    picks: [
      { slug: 'dinkup', best: 'You want a pickleball game near you', cost: 'Core free, Pro for organisers', offline: 'Needs a connection' },
      { slug: 'cyclebuddy', best: 'You want people to ride with', cost: 'Core free, yearly Pro', offline: 'iPhone and Apple Watch' },
      { slug: 'tidehook-fishing-tides', best: 'You fish from the shore, a kayak or a boat', cost: 'Subscription or lifetime unlock', offline: 'Works offline, except map tiles' },
      { slug: 'gritvit', best: 'You lift and want to see progress', cost: 'Training is free', offline: 'Logging works offline' },
    ],
    faqs: [
      { q: 'How do I find pickleball players near me?', a: 'Open the DinkUp map. It shows nearby courts, who has checked in and open games with their skill level and free spots.' },
      { q: 'Is there an app to find a cycling buddy?', a: 'Yes. Cyclebuddy lists group rides near you by type and pace, and each ride has its own group chat.' },
      { q: 'Which fishing app shows tides without signal?', a: 'TideHook works out tides, sun, moon and bite times on the phone itself. Only the map tiles need a connection.' },
      { q: 'Do these apps cost money?', a: 'DinkUp, Cyclebuddy and the training side of Gritvit are free to use, with optional Pro plans. TideHook needs a subscription or a lifetime unlock.' },
    ],
    reading: ['best-tide-for-fishing-tide-chart-guide', 'how-to-find-pickleball-players-near-you', 'find-group-ride-new-cyclist'],
  },
  {
    slug: 'offline-games-no-ads',
    group: 'games',
    label: 'Offline games',
    metaTitle: 'Offline iPhone Games, Most With No Ads at All',
    metaDescription: 'iPhone games you can play on a plane: brain puzzles, four space shooters, sports trivia and a Bible quiz. What each one costs and which have no ads at all.',
    h1: 'Offline iPhone games, *most with no ads at all*',
    lead: 'Games for flights, trains and waiting rooms. Here is what each one is, what it costs and what works without a signal.',
    sections: [
      {
        h: 'Best for five spare minutes',
        p: [
          'Brain Parkour packs 15 small games into one app: colour sort, chess, pinball, snake, memory, maze and more. Most levels take one to three minutes. You get five free plays a day, and there are no ads.',
        ],
      },
      {
        h: 'Best for a long flight',
        p: [
          'The Star Seekers games tell one story in four parts, and each plays differently. Shard War has you building a fleet of wingmen. Star Seekers 2 is a classic top down shooter with 100 bosses. Hollowfall puts you on foot with twin sticks. Scar Road hands you a jeep and one long road.',
          'All four share the same rules. The first levels are free, one purchase unlocks the rest, and there are no ads and no energy timers. Star Seekers 2, Hollowfall and Scar Road all say it plainly: no internet needed. You can start with any of them.',
        ],
      },
      {
        h: 'Best for quiz fans',
        p: [
          'Basketball Legends and Soccer Legends ask you to name a player from three clues before the clock runs out, then test you on finals, records and history. Bible Quiz & Daily Verse is calmer: read a verse, then say who said it.',
        ],
      },
    ],
    picks: [
      { slug: 'brain-parkour-mini-games', best: 'You want variety in short bursts', cost: '5 free plays a day, Plus for unlimited', offline: 'Offline, no ads' },
      { slug: 'star-seekers-shard-war', best: 'You like building a fleet with one thumb', cost: 'Act 1 free, then pay once', offline: 'No ads' },
      { slug: 'star-seekers-2', best: 'You grew up on arcade shooters', cost: '20 levels free, then pay once', offline: 'Offline, no ads' },
      { slug: 'star-seekers-3-hollowfall', best: 'You prefer twin stick action on foot', cost: '20 levels free, then pay once', offline: 'Offline, no ads' },
      { slug: 'star-seekers-4-scar-road', best: 'You want to drive and blow things up', cost: '10 levels free, then pay once', offline: 'Offline, no ads' },
      { slug: 'basketball-legends', best: 'You argue about basketball', cost: 'Free with daily coins', offline: 'Quiz plays offline' },
      { slug: 'soccer-legends', best: 'You know your World Cups', cost: 'Free with daily coins', offline: 'Eight languages' },
      { slug: 'bible-test-your-faith', best: 'You want a verse a day and a gentle quiz', cost: 'Verse free, games by subscription', offline: 'Offline, no ad banners' },
    ],
    faqs: [
      { q: 'Which iPhone games work on a plane?', a: 'Brain Parkour, Star Seekers 2, Hollowfall and Scar Road all play without internet, and so does the Basketball Legends quiz. Only leaderboards need a connection.' },
      { q: 'Are there games with no ads and no energy timers?', a: 'Yes. All four Star Seekers games have no ads and no energy timers, and Brain Parkour has no ads.' },
      { q: 'In which order should I play Star Seekers?', a: 'The story runs Shard War, Star Seekers 2, Hollowfall, then Scar Road. Each one stands on its own, so you can start anywhere.' },
      { q: 'Do you have a game I can play in the browser?', a: 'Nuke Globe runs in any browser: a 3D globe where you see the blast radius of real warheads on 580 cities.' },
    ],
    reading: ['how-to-get-better-at-space-shooter-games', 'basketball-trivia-questions-with-answers', 'football-trivia-questions-quiz'],
  },
  {
    slug: 'everyday-tools',
    group: 'tools',
    label: 'Everyday tools',
    metaTitle: 'iPhone Tools: PDF Scanner, Unit Converter, AI Captions',
    metaDescription: 'Three small iPhone tools: scan paper into searchable PDFs, convert any unit or currency offline, and turn your voice into captions and emails.',
    h1: 'Small iPhone tools that *do one job well*',
    lead: 'Scan it, convert it or say it. Three apps for the small tasks that interrupt a working day.',
    sections: [
      {
        h: 'Turn paper into something you can search',
        p: [
          'DocyScan finds the edges of a page, straightens it and reads the words, so you can find a receipt later by typing the shop or the amount. Scans and their text stay on your iPhone, and there is no account.',
        ],
      },
      {
        h: 'Convert anything, even without signal',
        p: [
          'Mega Converter covers 36 categories and 198 units, plus the things most converters miss: AWG wire sizes, SMPTE timecode, cups to grams by ingredient and time zones by city. Exchange rates update online and stay on your phone, with their age shown.',
        ],
      },
      {
        h: 'Say it once, post it anywhere',
        p: [
          'Voice to Caption turns ten seconds of talking into a caption with hashtags, a message or an email, in 40 languages. It is the one app here that needs the internet: your recording goes through our server to OpenAI to do the writing, and we do not keep the audio.',
        ],
      },
    ],
    picks: [
      { slug: 'docyscan', best: 'You deal with receipts, contracts or letters', cost: 'Subscription or one time purchase', offline: 'Works offline' },
      { slug: 'megaconverter', best: 'You convert units for work', cost: 'Free to browse, Pro to convert', offline: 'Works offline' },
      { slug: 'voice-to-caption', best: 'You post often and hate typing', cost: 'Weekly or yearly subscription', offline: 'Needs a connection' },
    ],
    faqs: [
      { q: 'What is the best way to scan documents on an iPhone?', a: 'For a page now and then, the scanner inside Notes or Files is enough. If you scan often and want to search every document by its words, use a scanner app with OCR such as DocyScan.' },
      { q: 'Is there a unit converter that works offline?', a: 'Yes. Mega Converter works without a signal, and saves the latest currency rates so you can still use them.' },
      { q: 'Can an app write captions from my voice?', a: 'Yes. Voice to Caption writes captions with hashtags, messages and emails from a short recording, shaped for 18 destinations.' },
    ],
    reading: ['best-way-to-scan-documents-iphone', 'cups-to-grams-baking-conversion-chart', 'voice-to-caption-ai-writer-ios'],
  },
];

export const getCollection = (slug?: string) => collections.find((c) => c.slug === slug);

/** Where a shelf lives: its own page, or the health hub for wellbeing. */
export const shelfPath = (group: GroupId) => {
  const c = collections.find((x) => x.group === group);
  return c ? `/apps-for/${c.slug}` : '/health';
};
