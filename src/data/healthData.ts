/**
 * PG Health Hub data (/health)
 *
 * This is the only file you need to edit to add or change an app in the
 * health hub. Add an object to `healthApps` and the hub card, the detail
 * page at /health/apps/{slug}, the sitemap entry and the cross links all
 * appear automatically.
 *
 * See HEALTH-HUB-GUIDE.md in the repo root for a filled in example.
 *
 * House style for this section: no dashes in any copy that a visitor reads.
 */

import { screenRev } from './catalog';

export interface HealthFeature {
  title: string;
  text: string;
}

export interface HealthScreenshot {
  src: string;
  alt: string;
}

export interface HealthApp {
  /** URL segment: /health/apps/{slug} */
  slug: string;
  /** Exact App Store name */
  name: string;
  /** Square icon (current App Store icon from public/icons) */
  icon: string;
  /** Max 60 characters */
  tagline: string;
  /** Headline for the problem first grid on the hub home */
  problemHeadline: string;
  /** One supporting line under the problem headline */
  problemSupport: string;
  /** 2 to 3 sentences written to the reader's pain, not a feature list */
  problemStatement: string;
  screenshots: HealthScreenshot[];
  features: HealthFeature[];
  appStoreUrl: string;
  playStoreUrl?: string;
  /** Slugs of other health apps to cross promote */
  relatedApps: string[];
  /** Slugs of guides in src/content/health/ */
  relatedArticles: string[];
  metaDescription: string;
}

export interface HealthArticle {
  slug: string;
  title: string;
  metaDescription: string;
  excerpt: string;
  publishedDate: string;
  updatedDate: string;
  readingMinutes: number;
  /** Health app slug this article should send readers to */
  primaryApp: string;
  relatedApps: string[];
  /** Markdown body. No H1: the page renders the title. */
  body: string;
}

/**
 * Health slugs map to the main app pages, so the hub always shows the same
 * current App Store screenshots and icon as /apps/<slug> (public/screens,
 * public/icons). Update those once and both sections follow.
 */
const PRODUCT: Record<string, { slug: string; label: string }> = {
  aftermath: { slug: 'aftermath-healing-companion', label: 'Aftermath' },
  'kintsugi-unbroken': { slug: 'kintsugi-unbroken', label: 'Kintsugi' },
  'fasting-and-walking': { slug: 'fasting-and-walking', label: 'Fasting and Walking' },
  aquafasty: { slug: 'aquafasty-diet-plan', label: 'Aquafasty' },
  gritvit: { slug: 'gritvit', label: 'Gritvit' },
  cyclebuddy: { slug: 'cyclebuddy', label: 'Cyclebuddy' },
};

const shots = (slug: string): HealthScreenshot[] =>
  [1, 2, 3, 4].map((n) => ({ src: `/screens/${PRODUCT[slug].slug}/${n}.webp${screenRev()}`, alt: `${PRODUCT[slug].label} app screenshot ${n}` }));

const icon = (slug: string) => `/icons/${PRODUCT[slug].slug}.webp`;

export const healthApps: HealthApp[] = [
  {
    slug: 'aftermath',
    name: 'Aftermath: Breakup & Grief',
    icon: icon('aftermath'),
    tagline: 'One small step a day, through the hard part',
    problemHeadline: 'Get through the first weeks after a loss',
    problemSupport: 'A breakup, a death, a job that ended, a friendship that fell apart.',
    problemStatement:
      'Right now something hurts and the days feel very long. Aftermath asks for one minute: you check in with how your heart feels, read something short written for exactly where you are, and take one small step you can actually manage. The whole app adapts to your situation, so the words meet you where you are instead of somewhere you are not yet.',
    screenshots: shots('aftermath'),
    features: [
      { title: 'A program shaped to your loss', text: 'Ten situations, from a breakup or a death to job loss or a friendship that ended. The program and the words adapt to yours.' },
      { title: 'One minute a day', text: 'Check in with how your heart feels, read a short passage for that exact feeling, then take one small step.' },
      { title: 'Something that grows while you heal', text: 'Your daily check ins grow a small plant. Miss a day and it droops, but it never dies, because healing is not linear.' },
      { title: 'A button for the 2 AM moments', text: 'When the hard hour arrives without warning, there is one tap that meets you there.' },
      { title: 'Programs from 30 to 90 days', text: 'Long enough to carry you through the worst of it, short enough to feel possible today.' },
    ],
    appStoreUrl: 'https://apps.apple.com/app/id6796052485',
    relatedApps: ['kintsugi-unbroken', 'fasting-and-walking'],
    relatedArticles: ['first-weeks-after-a-breakup'],
    metaDescription:
      'Aftermath is a gentle daily companion for a breakup, grief, job loss or rejection. One check in, one short reading, one small step a day. Free to download.',
  },
  {
    slug: 'kintsugi-unbroken',
    name: 'Quit Habits: Kintsugi Unbroken',
    icon: icon('kintsugi-unbroken'),
    tagline: 'The cracks are where the gold goes',
    problemHeadline: 'Quit something and watch what you rebuild',
    problemSupport: 'Alcohol, gambling, smoking, scrolling, or something you name yourself.',
    problemStatement:
      'Most quit apps give you a number that climbs, then a red screen when it falls to zero, so you delete the app and disappear. Unbroken does the opposite. You start with a vessel in pieces, and every clean day fuses one fragment back with a seam of gold. If you slip, it does not shatter. The gold already there stays, and your lifetime clean days and urges survived are never taken away from you.',
    screenshots: shots('kintsugi-unbroken'),
    features: [
      { title: 'A vessel that rebuilds in gold', text: 'Every clean day you log fuses one fragment back with a seam of liquid gold. Ninety days later it is whole and a new one begins.' },
      { title: 'A slip never shatters it', text: 'The gold already placed stays. The newest seam waits in bronze until your next check in turns it gold. Shame is designed out.' },
      { title: 'One app, any habit', text: 'It adapts to what you are leaving behind, and you can track more than one, because cross addiction is normal.' },
      { title: 'A panic button on every screen', text: 'One tap and the world goes quiet: paced breathing, your photo, the commitment you signed, and help built for your specific urge.' },
      { title: 'Numbers worth watching', text: 'Money recovered ticking up every second you stay out, urges survived, and which triggers actually hit hardest.' },
      { title: 'Private and offline', text: 'Your check ins, journal, photo and signature never leave your device. No account, no feed, no cloud.' },
    ],
    appStoreUrl: 'https://apps.apple.com/app/id6796292169',
    relatedApps: ['aftermath', 'fasting-and-walking'],
    relatedArticles: [],
    metaDescription:
      'Unbroken rebuilds a broken vessel in gold, one clean day at a time. For alcohol, gambling, smoking or scrolling. A slip never shatters it.',
  },
  {
    slug: 'fasting-and-walking',
    name: 'Fasting and Walking: Tracker',
    icon: icon('fasting-and-walking'),
    tagline: 'Fasting and daily steps in one place',
    problemHeadline: 'Move every day, even on the bad ones',
    problemSupport: 'Two habits that hold each other up, tracked together.',
    problemStatement:
      'Most people try to change everything at once and last about a week. Fasting and Walking keeps it to two habits that support each other: a clear eating window and a step goal you can actually hit today. Clean screens, no shouting, no plan you have to recover from.',
    screenshots: shots('fasting-and-walking'),
    features: [
      { title: 'A clear fasting timer', text: 'Start your window and see exactly where you are, without doing arithmetic in your head.' },
      { title: 'Daily step tracking', text: 'Your movement adds up in one view, so a slow day is still a day that counted.' },
      { title: 'Your trend, your goal line', text: 'Log your weight if you want to, and follow the trend against a goal line you set yourself.' },
      { title: 'Hydration alongside it', text: 'Water sits next to fasting and steps, because it is the part people forget first.' },
    ],
    appStoreUrl: 'https://apps.apple.com/app/id6755205850',
    relatedApps: ['aquafasty', 'cyclebuddy'],
    relatedArticles: ['start-walking-and-fasting-without-overdoing-it'],
    metaDescription:
      'Fasting and Walking tracks your eating window and your daily steps in one simple app, so two habits support each other. Free to download.',
  },
  {
    slug: 'aquafasty',
    name: 'Fasting & Diet: Aquafasty',
    icon: icon('aquafasty'),
    tagline: 'Get past day nine of any diet plan',
    problemHeadline: 'Drink more water and eat better',
    problemSupport: 'Seven plans, five small missions every morning.',
    problemStatement:
      'Diets do not really fail. People stop doing them, usually around day nine. Aquafasty is built for that day: you pick a plan, you get five small missions each morning, and you keep a streak that is worth protecting. Small enough to do when motivation has already left the building.',
    screenshots: shots('aquafasty'),
    features: [
      { title: 'Seven plans to choose from', text: 'Answer a few questions for a suggested plan, and change it whenever you like.' },
      { title: 'Five small missions a day', text: 'Every morning gives you a short list you can finish, not a lecture you have to survive.' },
      { title: 'Hydration front and centre', text: 'Water is tracked as a habit in its own right, because it makes everything else easier.' },
      { title: 'Streaks built to survive a bad day', text: 'Progress you can see, designed so one slip does not end the whole thing.' },
    ],
    appStoreUrl: 'https://apps.apple.com/app/id6746637395',
    relatedApps: ['fasting-and-walking', 'gritvit'],
    relatedArticles: ['start-walking-and-fasting-without-overdoing-it'],
    metaDescription:
      'Aquafasty gives you seven diet plans, five small daily missions and hydration tracking, built to get you past the day most plans die. Free to download.',
  },
  {
    slug: 'gritvit',
    name: 'Gritvit: Gym Workout Tracker',
    icon: icon('gritvit'),
    tagline: 'Log every set in one tap, and keep showing up',
    problemHeadline: 'Keep training after the first month',
    problemSupport: 'A gym workout tracker that makes the next session easy.',
    problemStatement:
      'Most gym plans fall apart in the small moments: what weight was it last time, what comes next, does a rest day ruin the streak. Gritvit answers those for you. Your last weights are already filled in, the next session is waiting on the home screen, and your streak counts weeks, so rest never breaks it.',
    screenshots: shots('gritvit'),
    features: [
      { title: 'One tap per set', text: 'Weight and reps from last time are already there, and the rest timer starts on its own.' },
      { title: '8 programs to follow', text: 'From Full Body and Dumbbells Only to Push/Pull/Legs, or build your own from 90+ exercises.' },
      { title: 'Meet people who train too', text: 'Optional, for adults. Log 4 workouts in 2 weeks and you can meet people who put the work in as well.' },
      { title: 'Your training log is private', text: 'Other members never see it, and it works without a signal.' },
    ],
    appStoreUrl: 'https://apps.apple.com/app/id6761624974',
    relatedApps: ['cyclebuddy', 'fasting-and-walking'],
    relatedArticles: [],
    metaDescription:
      'Gritvit is a gym workout tracker with 8 programs, one tap set logging and a streak that allows rest days. Educational fitness guidance, free to download.',
  },
  {
    slug: 'cyclebuddy',
    name: 'Cyclebuddy: Group Bike Rides',
    icon: icon('cyclebuddy'),
    tagline: 'Find riders, plan routes, never ride alone',
    problemHeadline: 'Ride with people instead of alone',
    problemSupport: 'Riders near you, at your pace, on your kind of route.',
    problemStatement:
      'Most cyclists ride solo, and usually not by choice. Finding someone at the right time, pace and route is genuinely hard. Cyclebuddy puts the local riding community in one place so you can find riders, plan routes and actually get out with people.',
    screenshots: shots('cyclebuddy'),
    features: [
      { title: 'Find riders near you', text: 'See who rides where you ride, and at a pace that matches yours.' },
      { title: 'Join group rides', text: 'Plans you can join instead of another solo weekend.' },
      { title: 'Plan your routes', text: 'Work out where you are going before you clip in.' },
      { title: 'Keep the crew together', text: 'Chat that holds the meet time, the route and the last minute changes.' },
    ],
    appStoreUrl: 'https://apps.apple.com/app/id6762289803',
    relatedApps: ['gritvit', 'fasting-and-walking'],
    relatedArticles: [],
    metaDescription:
      'Cyclebuddy helps you find riders near you, plan routes and join group rides, so you never have to ride alone. Free to download.',
  },

];

export const getHealthApp = (slug?: string): HealthApp | undefined =>
  healthApps.find((a) => a.slug === slug);

/** Support notice shown on every page in this section. */
export const SUPPORT_NOTICE =
  'These apps are support tools, not medical care. If you are struggling, please speak to a doctor or a qualified professional.';

/**
 * Helpline directory linked from the support notice.
 * Pedro: swap this for your preferred national or regional directory.
 * findahelpline.com covers most countries and is kept up to date.
 */
export const SUPPORT_LINK = {
  href: 'https://findahelpline.com/',
  label: 'Find a helpline in your country',
};
