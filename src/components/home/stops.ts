/** The day on the home page. Every line comes from the app's store listing. */
export interface Stop {
  hour: number;
  slug: string;
  title: string;
  text: string;
  /** which two App Store screenshots to show, 1-based */
  shots: [number, number];
  /** other apps that belong to this hour */
  also: string[];
  note?: string;
}

export const STOPS: Stop[] = [
  {
    hour: 6 + 40 / 60, slug: 'tidehook-fishing-tides', title: 'Is it worth getting up for?',
    text: 'TideHook shows the tide, the bite times and which bait to bring. It still answers when you are standing on the rocks with no signal.',
    shots: [1, 4], also: ['gritvit'], note: 'Not for navigation.',
  },
  {
    hour: 8 + 15 / 60, slug: 'portugal-lifestyle-pro', title: 'Order breakfast in Portuguese',
    text: 'Learn European Portuguese Pro teaches the Portuguese of Portugal, from your first words to C2. For anyone moving here, 40 guides cover AIMA, NIF and visas.',
    shots: [1, 2], also: ['european-portuguese-quest', 'expats-in-portugal', 'portugal-lifestyle-learn-it', 'learn-spanish-with-lola'],
  },
  {
    hour: 10, slug: 'kids-science-explorer', title: 'Dig up a T. rex before lunch',
    text: 'Kids Science Explorer lets children aged 4 to 12 brush sand off bones, beat a heart and build a planet. No ads and no wifi needed.',
    shots: [1, 2], also: ['baby-growth-tracker-pro', 'baby-learning-games'],
  },
  {
    hour: 11 + 4 / 60, slug: 'fasting-and-walking', title: 'Your timer says lunch is at 2:23',
    text: 'Fasting and Walking keeps your fasting window and your steps on one screen, without an account.',
    shots: [1, 3], also: ['aquafasty-diet-plan'], note: 'Educational, not medical advice. Talk to a healthcare professional before fasting.',
  },
  {
    hour: 14.5, slug: 'docyscan', title: 'Paperwork, done before the coffee cools',
    text: 'DocyScan straightens a page, reads the words on it and finds it again when you type the shop or the amount. Your scans stay on your iPhone.',
    shots: [2, 3], also: ['megaconverter', 'voice-to-caption'],
  },
  {
    hour: 17, slug: 'dinkup', title: 'Know who is on court before you drive',
    text: 'DinkUp puts pickleball courts, check-ins and open games on one map, with the level and how many places are left.',
    shots: [2, 1], also: ['gritvit'],
  },
  {
    hour: 19.6, slug: 'cyclebuddy', title: 'One more ride while there is light',
    text: 'Cyclebuddy shows group rides near you with the pace and the start point. Join one and the group chat opens.',
    shots: [5, 1], also: ['tidehook-fishing-tides'],
  },
  {
    hour: 21.75, slug: 'star-seekers-4-scar-road', title: 'The sofa is yours now',
    text: 'Scar Road is one jeep, one road and 50 levels of trouble. The first 10 are free, one payment unlocks the rest, and there are no ads.',
    shots: [1, 3], also: ['brain-parkour-mini-games', 'star-seekers-3-hollowfall', 'star-seekers-2', 'star-seekers-shard-war', 'basketball-legends', 'soccer-legends', 'bible-test-your-faith', 'nuke-globe'],
  },
  {
    hour: 23.6, slug: 'aftermath-healing-companion', title: 'For the nights that feel longer',
    text: 'Aftermath stays with you after a breakup or a loss, with a small step each day and an SOS button for the worst minutes. No account needed.',
    shots: [8, 9], also: ['kintsugi-unbroken'], note: 'Educational support, not therapy or medical care.',
  },
];

export const START_HOUR = 6.2;

export const clock = (h: number) => {
  const m = Math.round(h * 60);
  return `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};
