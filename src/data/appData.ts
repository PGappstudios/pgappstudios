export interface AppFeature {
  title: string;
  text: string;
  /** Index into the app's screens to show beside this feature. */
  shot?: number;
}

export interface AppFAQ {
  q: string;
  a: string;
}

export interface App {
  id: number;
  title: string;
  description: string;
  image: string;
  platforms: string[];
  category: 'ios' | 'web' | 'both';
  url: string;
  androidUrl?: string;
  /** Marketing site for the app, shown as a secondary link on its page. */
  websiteUrl?: string;
  initials?: string;
  initialsColor?: string;
  // SEO landing-page fields (a page is generated for any app with a slug)
  slug?: string;
  appCategory?: string;      // schema.org applicationCategory + human label
  tagline?: string;
  metaDescription?: string;
  longDescription?: string[];
  features?: AppFeature[];
  faqs?: AppFAQ[];
  keywords?: string;
  metaTitle?: string;        // SERP title override when title+tagline runs long
  // Real App Store rating (via iTunes lookup API) — update when it changes.
  rating?: { value: number; count: number; source: string };
}

export const allApps: App[] = [
  {
    id: 52,
    title: "Brain Parkour: Mini Games",
    description: "15 quick brain and arcade games in one pocket arcade: colour sort, chess, pinball, snake, memory, maze and more. Levels, three stars and Game Center leaderboards. No ads, plays offline.",
    image: "/brainparkourlogo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6834763820",
    slug: "brain-parkour-mini-games",
    appCategory: "GameApplication",
    tagline: "15 brain games in one pocket arcade.",
    metaTitle: "Brain Parkour: 15 Mini Brain Games for iPhone",
    metaDescription: "15 quick puzzle and arcade games in one app: colour sort, chess, pinball, snake, memory, maze and more. Levels, stars, leaderboards. No ads, plays offline.",
    longDescription: [
      "Brain Parkour is a pocket arcade of 15 quick brain and arcade games. Pick one, play for five minutes, and come back later to beat your best. It is made for the spare moments in a day: a coffee break, a bus ride, the wait before a meeting.",
      "The games cover a bit of everything. Colour Sort, Connect, Lights, Slide and Numbers are calm logic puzzles. Pairs and Echo train your memory. Code, Sweep, Maze and Fleet are about thinking a few steps ahead. Chess and Four let you beat the computer, from beginner to tough. Pinball and Snake are pure arcade, with flippers, bumpers, bonus lanes and a rival snake to race.",
      "Every game has levels that get harder as you go and three stars to earn on each one, so there is always a better score to chase. Points are fair across games, because every game pays the same for your time, and they all count toward your total on the Game Center leaderboards. There are leaderboards for each game and for the whole arcade, plus 80 achievements to collect.",
      "Brain Parkour is free to download with five free plays a day across all games. Brain Parkour Plus lets you play as much as you like. There are no ads and no account, it plays offline, and music, sound and vibration can each be switched off."
    ],
    features: [
      { title: "15 games in one app", text: "Colour Sort, Connect, Lights, Slide, Pairs, Code, Numbers, Sweep, Echo, Maze, Fleet, Chess, Pinball, Four and Snake.", shot: 1 },
      { title: "Calm logic puzzles", text: "Pour colours until every bottle holds one, switch off every light, put the tiles back in order.", shot: 2 },
      { title: "Real arcade action", text: "Pinball with flippers, bumpers, bonus lanes and a shake button, and a glowing snake that races a rival.", shot: 3 },
      { title: "Beat the computer", text: "Chess and Four with levels from beginner to tough, plus Fleet to find and sink the hidden ships.", shot: 5 },
      { title: "Three stars on every level", text: "Short levels that get harder as you go, with fair points that climb the Game Center leaderboards.", shot: 7 },
      { title: "80 achievements", text: "Collect them across every game. No ads, no account and it plays offline.", shot: 9 }
    ],
    faqs: [
      { q: "Is Brain Parkour free?", a: "It is free to download and you get five free plays a day, shared across all 15 games. Brain Parkour Plus lets you play as much as you like. There are no ads." },
      { q: "Does it need an internet connection?", a: "No. Every game plays offline, so it works on a plane, a train or anywhere with no signal." },
      { q: "Which games are included?", a: "Colour Sort, Connect, Lights, Slide, Pairs, Code, Numbers, Sweep, Echo, Maze, Fleet, Chess, Pinball, Four and Snake." },
      { q: "How long does a game take?", a: "Most levels take one to three minutes, so you can play a couple in a short break." },
      { q: "Does it have leaderboards?", a: "Yes. Every game has its own Game Center leaderboard, and there is one for your total score across the whole arcade, plus 80 achievements." }
    ],
    keywords: "brain games app, mini games collection, puzzle games offline, colour sort puzzle, offline chess iphone, pinball game iphone, snake game, memory game, brain training games no ads, brain parkour"
  },
  // iOS Apps (A–Z)
  {
    id: 35,
    title: "Aftermath: Healing Companion",
    description: "The companion that gets you through a breakup, job loss, grief or rejection — one small step a day. Daily check-ins, gentle readings, and a little plant that grows as you heal.",
    image: "/aftermath-logo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6796052485",
    slug: "aftermath-healing-companion",
    appCategory: "HealthApplication",
    tagline: "One small step a day, through the hard part",
    metaTitle: "Aftermath — Healing Companion for Breakups, Grief & Loss",
    metaDescription: "Get through a breakup, job loss or grief one small step a day: daily check-ins, gentle readings and a plant that grows as you heal. Free to download.",
    longDescription: [
      "Right now, something hurts. A breakup. A job that ended. Someone you lost. A door that closed. Aftermath is the companion that gets you through it — one small step a day.",
      "Pick your situation — breakup or divorce, job loss, the death of a loved one, rejection, or a friendship that fell apart — and the whole app adapts: your program (30–90 days), the words you read, even the colors. Each day takes about a minute: check in with how your heart feels — storm, rain, clouds, clearing or sun — read a short daily passage written for exactly where you are, and take one tiny, doable step. Have a hard day? The app notices, and meets you there.",
      "While you heal, your daily check-ins grow a small plant that sways, leafs and finally blooms. Miss a day and it droops — but it never dies, because healing isn't linear and your streak knows it. And for the 2 AM moments, there's the \"I'm struggling\" button."
    ],
    features: [
      { title: "A program shaped to your loss", text: "Breakup, job loss, grief, rejection or a lost friendship — the 30–90 day program, words and colors adapt to your situation." },
      { title: "One minute a day", text: "A weather check-in for your heart, a short reading for exactly where you are, and one tiny doable step." },
      { title: "A plant that grows as you heal", text: "Daily check-ins grow it from sprout to bloom. Miss a day and it droops — it never dies." },
      { title: "The \"I'm struggling\" button", text: "For the 2 AM moments — immediate comfort when the hard day arrives without warning." }
    ],
    faqs: [
      { q: "Is Aftermath free?", a: "Yes, it's free to download on the App Store." },
      { q: "What situations does it support?", a: "Breakup or divorce, job loss, the death of a loved one, rejection, and friendships that ended — the whole program adapts to what you're going through." },
      { q: "How much time does it take each day?", a: "About one minute: a quick check-in, a short reading and one small step. Gentle by design." },
      { q: "Is Aftermath a replacement for therapy?", a: "No. Aftermath is a supportive daily companion, not professional care. If you're struggling deeply, please also reach out to a mental-health professional or a support line." }
    ],
    keywords: "breakup recovery app, healing app, grief support app, get over a breakup, heartbreak app, job loss support, daily healing companion"
  },
  {
    id: 10,
    title: "Diet & Fasting: Aquafasty",
    description: "Turn your diet into a game you want to keep playing. Pick one of seven eating plans, finish small missions every day, log water with one tap and protect your streak.",
    image: "/drinklogo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6746637395",
    websiteUrl: "https://www.aquafasty.com/",
    slug: "aquafasty-diet-plan",
    metaTitle: "Aquafasty: Diet, Fasting & Water Tracker App for iPhone",
    appCategory: "HealthApplication",
    tagline: "Turn your diet into a game",
    metaDescription: "Pick one of seven eating plans, finish small daily missions, log water and run a fasting timer. Streaks, XP and 60+ badges. Educational, not medical advice.",
    longDescription: [
      "Aquafasty turns a diet into a game you want to keep playing. You pick one of seven eating plans, finish small missions every day and protect your streak. It is educational information, not medical advice, and no weight loss result is promised.",
      "The seven plans are Intermittent Fasting, Mediterranean, DASH, Volumetrics, Whole Food Plant Based, Alternate Day Fasting and a fasting mimicking diet. Answer a few questions for a suggested plan, and change it whenever you like. Every plan has a guide inside the app: what to eat more of, what to go easy on, a sample day, common mistakes and what research suggests, with named sources.",
      "Your day is a short list. Check off the missions from your plan, and log water with one tap toward a goal based on your weight and activity. Your iPhone counts your steps as a bonus. On the Intermittent Fasting plan, a timer runs your fast from 12 to 20 hours and alerts you when it ends.",
      "Progress is something you can see: XP, levels and more than 60 badges, a weight chart, and your BMI with World Health Organization categories. There is no account to create. Aquafasty is free to download, and full access needs a subscription; any free trial and the price are shown before you subscribe."
    ],
    features: [
      { title: "Seven eating plans", text: "Intermittent Fasting, Mediterranean, DASH, Volumetrics, Whole Food Plant Based, Alternate Day Fasting and a fasting mimicking diet, each with a full guide and named sources.", shot: 3 },
      { title: "Small missions every day", text: "Check off the missions from your plan, log water and let your iPhone count your steps as a bonus.", shot: 1 },
      { title: "Fasting on your schedule", text: "On the Intermittent Fasting plan, choose a fast from 12 to 20 hours and a timer alerts you when it ends.", shot: 5 },
      { title: "Water goal, one tap", text: "A daily water target based on your weight and activity, logged with a single tap per glass.", shot: 6 },
      { title: "See the trend", text: "Log your weight, follow the chart and see your BMI with World Health Organization categories.", shot: 7 },
      { title: "Streaks, XP and badges", text: "Earn XP, level up and unlock more than 60 badges. Share a streak card when you feel like it.", shot: 9 }
    ],
    faqs: [
      { q: "Is Aquafasty free?", a: "Aquafasty is free to download. Full access needs a subscription, and any free trial and the price are shown before you subscribe." },
      { q: "Which diet plans does Aquafasty include?", a: "Seven: Intermittent Fasting, Mediterranean, DASH, Volumetrics, Whole Food Plant Based, Alternate Day Fasting and a fasting mimicking diet. A few questions give you a suggested plan, and you can change it whenever you like." },
      { q: "Does it have a fasting timer?", a: "Yes. On the Intermittent Fasting plan a timer runs your fast from 12 to 20 hours and alerts you when it ends." },
      { q: "Is Aquafasty medical advice?", a: "No. It is a habit tool with educational information, not a medical service, and results vary. Talk to a doctor before starting any diet or fasting plan, especially if you are pregnant, breastfeeding, under 18, diabetic, on medication or have a history of disordered eating." },
      { q: "Do I need an account?", a: "No. There is no account to create." },
      { q: "Where can I read more about fasting and water?", a: "The Aquafasty website at aquafasty.com has guides to intermittent fasting, hydration and the diet plans, plus free fasting, water intake and BMI calculators." }
    ],
    keywords: "diet app, intermittent fasting app, fasting timer, water tracker app, mediterranean diet app, dash diet app, habit tracker for diet, aquafasty"
  },
  {
    id: 39,
    title: "Baby Growth Tracker Pro",
    description: "From the first positive test to the last toddler vaccine — WHO growth percentiles, your country's vaccine schedule, feed and nap reminders, and 100 sourced answers to the questions mothers ask at 3 AM.",
    image: "/babygrowthlogo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6813825643",
    slug: "baby-growth-tracker-pro",
    appCategory: "HealthApplication",
    tagline: "WHO growth charts, vaccine dates and every answer in one place",
    metaTitle: "Baby Growth Tracker Pro — WHO Percentiles & Vaccine Schedule",
    metaDescription: "Plot your baby on real WHO growth charts, get every vaccine with its due date for Portugal, the UK, the US or WHO, and track feeds, naps and milestones. Free to download.",
    longDescription: [
      "From the first positive test to the last toddler vaccine, Baby Growth Tracker Pro keeps every answer in one place. See the WHO growth chart your doctor actually reads, know which vaccine is due when, and plan the day without a 3 AM search. It is educational content, not medical advice — built for first-time mothers who want facts, not forums.",
      "Pregnancy runs week by week: your baby's size and development, scans and tests to tick off, kick counting, and the warning signs that need a same-day call. After birth, type a weight and see the percentile instantly on real WHO Child Growth Standards for weight, length and head circumference, from birth to five years — with corrected age for babies born early.",
      "Pick your country's immunisation schedule (Portugal, the United Kingdom, the United States, or the WHO template) and get every dose with its due date, what it protects against, what to expect afterwards, and one tap to mark it given. Feeds every three hours, medicine every eight, naps, tummy time and doctor visits arrive as notifications you can tick from the lock screen, and appointments can go straight into your iOS calendar.",
      "There are short, sourced answers to the 100 questions everyone types at night, milestones with normal ranges instead of deadlines, notes and photos for each child, a switcher for siblings, and your own cycle tracking so you can ask for help on the harder days before they arrive. No account, no tracking — everything stays on your phone."
    ],
    features: [
      { title: "Real WHO growth percentiles", text: "Weight, length and head circumference on the WHO Child Growth Standards, birth to five years, with corrected age for premature babies." },
      { title: "Vaccines with real due dates", text: "Portugal, the United Kingdom, the United States or the WHO template — every dose, what it protects against, what to expect, one tap to mark it given." },
      { title: "Pregnancy week by week", text: "Size and development each week, scans and tests to tick off, kick counting, and the warning signs that need a same-day call." },
      { title: "A schedule that reminds you", text: "Feeds, medicine, naps, tummy time and appointments as notifications you can tick from the lock screen, with iOS calendar sync." },
      { title: "100 questions mothers ask", text: "Short, sourced answers to the questions everyone types at night, plus a plain-language guide for every stage." },
      { title: "Milestones, siblings and notes", text: "Milestones with normal ranges instead of deadlines, notes and photos per child, and a switcher for more than one baby." }
    ],
    faqs: [
      { q: "Is Baby Growth Tracker Pro free?", a: "Yes, it's free to download. A Plus subscription unlocks the length and head circumference charts, monthly or yearly, cancel anytime." },
      { q: "Which growth charts does it use?", a: "The WHO Child Growth Standards — the same reference most clinicians use — for weight, length and head circumference from birth to five years, with corrected age for babies born early." },
      { q: "Which countries' vaccine schedules are included?", a: "Portugal, the United Kingdom and the United States, plus the WHO template. You pick your schedule and every dose is laid out with its due date." },
      { q: "Is this medical advice?", a: "No. Baby Growth Tracker Pro is educational and explains what the numbers mean; it never diagnoses. Every screen carries that reminder, and decisions about you or your baby belong with your own clinician." },
      { q: "Is my data private?", a: "Yes. There's no account and no tracking — everything you log stays on your phone." },
      { q: "Can I track more than one child?", a: "Yes. Each child gets their own charts, milestones, notes and photos, and you switch between siblings in the app." }
    ],
    keywords: "baby growth tracker, WHO growth chart app, baby percentile calculator, vaccine schedule app, baby feeding tracker, pregnancy week by week app, newborn milestone tracker"
  },
  {
    id: 18,
    title: "Baby Games: Toddler Learning",
    description: "Short, happy learning games for babies and toddlers aged 1 to 4, led by Bo, a friendly bear who talks to your child. Animals, first words, colours, shapes, numbers and letters. No ads, works offline.",
    image: "/icons/baby-learning-games.webp",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6754612338",
    slug: "baby-learning-games",
    appCategory: "EducationalApplication",
    tagline: "Learning games for ages 1 to 4, with Bo the bear",
    metaTitle: "Baby Games: Toddler Learning Games for Ages 1-4, With Bo",
    metaDescription: "Toddler learning games led by Bo the bear: animal sounds, first words, colours, shapes, numbers and letter tracing for ages 1 to 4. No ads, works offline.",
    longDescription: [
      "Baby Games is a set of short, happy learning games for babies and toddlers aged 1 to 4, led by Bo, a friendly bear who talks to your child. Every day Bo picks a Play Time of 5 to 10 minutes made for your child's age, then hands out a sticker for the sticker book, so screen time has a clear start and a clear end.",
      "Children learn 18 animals with their real sounds, 21 first words (food, toys, vehicles and things at home), 8 colours and 8 shapes, numbers 1 to 10 and counting, and the alphabet, with letter tracing for 3 and 4 year olds. Twelve games are made for little hands: picture cards that say the name out loud, find-it games where Bo asks and your child taps, who-makes-this-sound, balloon pop, memory pairs, shadow matching, feeding Bo the food he asks for, count and tap, sort by colour, an animal xylophone, tap-to-colour pages and tracing.",
      "Everything is built for toddlers: big buttons, no reading, no timers and no losing. A wrong tap gets gentle help, never a buzzer, and games use hold-to-exit so little fingers don't leave by accident. Bo speaks six languages: English, Portuguese, Spanish, French, German and Italian.",
      "For parents there are three age levels (1 to 2, 2 to 3 and 3 to 4 years), a view of words learned, minutes played and day streaks, and a parent area behind a grown-up check. There are no ads and no tracking, it works offline on planes and in the car, and it runs on iPhone and iPad. All games unlock with a subscription."
    ],
    features: [
      { title: "Bo, a bear who talks to your child", text: "A friendly guide who asks, praises and helps, so no reading is needed." },
      { title: "A daily Play Time for their age", text: "5 to 10 minutes chosen for your child, ending with a sticker for the sticker book." },
      { title: "12 games for little hands", text: "Picture cards, sounds, balloon pop, memory, shadows, counting, colouring, a xylophone and tracing." },
      { title: "First words, colours and numbers", text: "18 animals with real sounds, 21 first words, 8 colours, 8 shapes and numbers 1 to 10." },
      { title: "Letter tracing for 3 to 4 year olds", text: "Trace letters and numbers as they get ready for preschool." },
      { title: "No ads, no tracking, offline", text: "Safe for toddlers on planes, in the car and at grandma's, on iPhone and iPad." }
    ],
    faqs: [
      { q: "What age is Baby Games for?", a: "Babies and toddlers from 1 to 4 years old, with three age levels: 1 to 2, 2 to 3 and 3 to 4." },
      { q: "Does my child need to read?", a: "No. Bo talks your child through every game, with big buttons and no reading, timers or losing." },
      { q: "Are there ads?", a: "No. There are no ads and no tracking, and the parent area and purchases sit behind a grown-up check." },
      { q: "Does it work offline?", a: "Yes. Everything works with no connection, so it's ready for planes, car journeys and waiting rooms." },
      { q: "What does it cost?", a: "It's free to download, and all games unlock with a subscription that you can cancel any time in your Apple ID settings." }
    ],
    keywords: "toddler learning games, baby games for 1 year old, learning games for 2 year olds, preschool games iphone, toddler games no ads, offline games for toddlers"
  },
  {
    id: 21,
    title: "Basketball Legends",
    description: "Challenge your basketball knowledge with fun quizzes featuring historic players, epic moments, and the greatest legends of the court.",
    image: "basketballlegendslogo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6753718461",
    initials: "BL",
    initialsColor: "#F7931A",
    slug: "basketball-legends",
    appCategory: "GameApplication",
    tagline: "The trivia game that tests your basketball IQ",
    metaDescription: "Fun basketball trivia for hoops fans — historic players, dynasties and iconic moments from every era. Settle the GOAT debate. Free to download.",
    longDescription: [
      "Basketball Legends is a trivia game for hoops fans who live for the debate. It quizzes you on the legendary players, dynasties and unforgettable moments that shaped basketball — from the old-school greats to the modern superstars.",
      "The quiz format keeps sessions short and addictive — perfect for a quick round on a commute or head-to-head with friends who think they know ball better than you. Chase a high score, close your knowledge gaps and settle the GOAT arguments once and for all."
    ],
    features: [
      { title: "Trivia across every era", text: "Questions span old-school greats, dynasties, records and today's stars." },
      { title: "Quick, replayable rounds", text: "Short quiz sessions that are easy to pick up and hard to put down." },
      { title: "Chase your high score", text: "Compete against yourself and climb as your basketball IQ grows." },
      { title: "Great for fans of all levels", text: "Fun whether you've watched every Finals or you're catching up on the classics." }
    ],
    faqs: [
      { q: "Is Basketball Legends free?", a: "Yes, it's free to download on the App Store." },
      { q: "What kind of questions does it ask?", a: "Trivia on historic and modern players, teams, records and iconic basketball moments across every era." },
      { q: "Is it good for casual fans?", a: "Absolutely — rounds are short and easy to learn, so it's fun for die-hards and newer fans alike." }
    ],
    keywords: "basketball trivia game, nba quiz app, guess the basketball player, basketball knowledge quiz, nba trivia"
  },
  {
    id: 19,
    title: "Bible: Test Your Faith",
    description: "Strengthen your faith with daily Bible questions, inspiring verses, and a gentle quiz experience designed for all ages.",
    image: "biblelogo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6753075938",
    initials: "BTYF",
    initialsColor: "#4A6EDB",
    slug: "bible-test-your-faith",
    metaTitle: "Bible: Test Your Faith — Daily Bible Quiz & Verse App",
    appCategory: "LifestyleApplication",
    tagline: "A gentle daily Bible quiz to grow in scripture",
    metaDescription: "Turn Bible study into a simple daily habit — thoughtful questions, meaningful verses and a gentle quiz to deepen your scripture knowledge. Free to download.",
    longDescription: [
      "Bible: Test Your Faith turns Bible study into a simple daily habit. Each day it serves thoughtful questions, meaningful verses and a gentle quiz designed to deepen your knowledge of scripture without pressure or gimmicks.",
      "The quiz is intentionally gentle — about growth and reflection, not competition. Questions draw you back into the text, verses give you something to carry through the day, and the daily rhythm builds consistency. Whether you're a lifelong reader or new to the Bible, the app meets you where you are."
    ],
    features: [
      { title: "Daily Bible questions", text: "A fresh, thoughtful quiz each day to keep you engaged with scripture." },
      { title: "Meaningful verses", text: "Inspiring verses to reflect on and carry with you through the day." },
      { title: "Gentle, low-pressure format", text: "Designed for reflection and growth, not scoring anxiety or competition." },
      { title: "For all ages and levels", text: "Approachable for new believers and rewarding for lifelong readers." }
    ],
    faqs: [
      { q: "Is Bible: Test Your Faith free?", a: "Yes, it's free to download on the App Store." },
      { q: "Which Bible does it use?", a: "The app draws on scripture for its questions and verses — see the App Store listing for translation details." },
      { q: "Is it suitable for new believers?", a: "Yes — the gentle, daily format is designed to be approachable for newcomers and meaningful for experienced readers." }
    ],
    keywords: "bible quiz app, daily bible verse app, bible trivia game, bible study app, test your bible knowledge"
  },
  {
    id: 27,
    title: "CycleBuddy",
    description: "Find riders nearby, join group rides, and chat with your crew. Built for cyclists who ride smarter.",
    image: "cyclebuddylogo.png",
    platforms: ["iOS App"],
    category: "ios",
    url: "https://apps.apple.com/app/id6762289803",
    websiteUrl: "https://www.cycle-buddy.app/",
    slug: "cyclebuddy",
    metaTitle: "CycleBuddy — Find Cycling Partners & Group Rides Near You",
    appCategory: "SportsApplication",
    tagline: "Find riders near you and turn solo miles into group rides",
    metaDescription: "CycleBuddy helps cyclists find riders nearby, join group rides and chat with their crew. Road, gravel or MTB. Free to download.",
    longDescription: [
      "CycleBuddy is the app that turns solo miles into group rides. It helps cyclists find riders nearby, discover and join group rides, and stay connected with their crew through built-in chat. Whether you ride road, gravel or MTB, the hardest part is often finding people to ride with at your pace — CycleBuddy solves that.",
      "Instead of hoping the local club's Facebook page is active, you can see who's riding near you, jump into planned group rides and coordinate details without the back-and-forth. Pace and skill awareness helps you find rides that match your level, so you're neither getting dropped nor soft-pedaling."
    ],
    features: [
      { title: "Find riders near you", text: "See cyclists in your area and connect with people who ride where you ride." },
      { title: "Join group rides", text: "Discover planned rides and jump in — no more riding alone every weekend." },
      { title: "Chat with your crew", text: "Coordinate routes, meet times and last-minute changes in one place." },
      { title: "Pace & skill aware", text: "Match with rides at your level so every ride is fun, not frustrating." }
    ],
    faqs: [
      { q: "Is CycleBuddy free?", a: "Yes, it's free to download on the App Store." },
      { q: "What types of cycling does it support?", a: "Road, gravel and MTB riders of all levels use CycleBuddy to find people to ride with." },
      { q: "How does it find rides at my level?", a: "Ride discovery is pace- and skill-aware, so you can find group rides that match your ability." }
    ],
    keywords: "cycling app to find riders, find group rides near me, cycling partner finder, group ride app, cycling community app"
  },
  {
    id: 23,
    title: "DinkUp",
    description: "The app for pickleball players. Find games, connect with players, and level up your pickleball experience.",
    image: "dinkuplogo.png",
    platforms: ["iOS App"],
    category: "ios",
    url: "https://apps.apple.com/app/id6760656546",
    slug: "dinkup",
    appCategory: "SportsApplication",
    tagline: "Find pickleball games and players near you",
    metaDescription: "DinkUp is the pickleball app for finding games near you and matching with players at your level. More court time, less group-chat chaos. Free to download.",
    longDescription: [
      "DinkUp is the community app built for pickleball players who want to spend less time hunting for a game and more time on the court. Find open games nearby, match with players at your skill level, and plug into the fastest-growing sport in the world — no more group-chat chaos or showing up to courts hoping someone's around.",
      "The app connects players to each other and to games, so it's easy to organize a session, join an existing one, or meet new partners at your pace. As you play more, you build a local crew and steadily level up — the social and competitive sides of pickleball in one place."
    ],
    features: [
      { title: "Find games near you", text: "See open play and pickleball games happening nearby and join in a tap." },
      { title: "Match by skill level", text: "Get paired with players at your level so games are fun and competitive." },
      { title: "Connect with players", text: "Message and organize with a local pickleball crew between sessions." },
      { title: "Level up as you play", text: "Build connections and progress in the sport the more you get on court." }
    ],
    faqs: [
      { q: "Is DinkUp free?", a: "Yes, DinkUp is free to download on the App Store." },
      { q: "How does DinkUp find games near me?", a: "DinkUp uses your location to surface open games and players nearby, so you can join a session close to you." },
      { q: "Can I find players at my skill level?", a: "Yes — DinkUp matches you with players at your level so games stay fun and balanced." }
    ],
    keywords: "pickleball app, find pickleball players near me, pickleball games near me, pickleball partner finder, pickleball community app"
  },
  {
    id: 4,
    title: "DocyScan",
    description: "Paper in, searchable PDF out in about four seconds. Pages are straightened, cleaned and read on your iPhone, so you can find any document later by a word written on it.",
    image: "/DocyScan.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6740208487",
    slug: "docyscan",
    appCategory: "BusinessApplication",
    tagline: "Scan it, find it by any word on it",
    metaTitle: "DocyScan — PDF Scanner & OCR for iPhone, Private by Design",
    metaDescription: "Scan invoices, receipts and contracts into clean, searchable PDFs in seconds. On-device text recognition, folders, business cards to Contacts. No account, no cloud.",
    longDescription: [
      "DocyScan turns paper into clean, searchable PDFs in about four seconds. Point your iPhone at a page and it is straightened, cropped, cleaned and read, so you can find it later by any word written on it. It is built for people who deal with paper all day: invoices, receipts, contracts, letters and business cards.",
      "Every scan comes out with straight edges and no shadows. Pick Enhanced, Black and White or Grayscale, or keep the original, and add pages to a document any time. Every word on every page is read on your iPhone the moment you scan, so searching for a name, an invoice number or an amount brings up the right document.",
      "Send a real PDF, not a photo: share it, print it or save it to Files. Folders for invoices, receipts, contracts and personal documents are ready on your first run, and a whole folder exports as one PDF. Scan a business card and DocyScan lifts the name, company, email and phone into Contacts in one tap. Put a date on a contract or a renewal and get a nudge before it matters.",
      "There is no account and no cloud. Scans, text and folders stay on your iPhone, and text recognition runs on the device, so it works with no signal. No ads. DocyScan is free to use; DocyScan Pro removes the limits and adds search inside scans, searchable PDF export, business cards to Contacts, reminders and folder export."
    ],
    features: [
      { title: "Point. Scan. Done.", text: "Pages are straightened, cropped and cleaned before you've put the paper down." },
      { title: "Find it by what's written on it", text: "Every word on every page is searchable: a name, an invoice number, an amount." },
      { title: "A real PDF, not a photo", text: "Share, print or save to Files. Pro exports searchable PDFs any reader and Spotlight can search." },
      { title: "Filed from day one", text: "Ready-made folders for invoices, receipts, contracts and personal papers; export a folder as one PDF." },
      { title: "Business cards to Contacts", text: "Name, company, email and phone lifted off the card and saved in one tap." },
      { title: "Nothing leaves your iPhone", text: "No account, no cloud, no ads. Text recognition runs on the device, even with no signal." }
    ],
    faqs: [
      { q: "Is DocyScan free?", a: "DocyScan is free to download and free to use. DocyScan Pro removes the limits and adds search inside scans, searchable PDF export, business cards to Contacts, reminders and folder export, with monthly and yearly plans you can cancel any time." },
      { q: "Can I search the text inside my scans?", a: "Yes. Every word on every page is read on your iPhone when you scan, so you can find a document by a name, a number or an amount." },
      { q: "Are my documents uploaded anywhere?", a: "No. There is no account and no cloud. Scans, text and folders stay on your iPhone, and text recognition runs on the device." },
      { q: "What can I scan?", a: "Invoices, receipts, contracts, letters, forms and business cards — anything on paper you want as a clean PDF." }
    ],
    keywords: "pdf scanner app iphone, document scanner ocr, scan receipts to pdf, searchable pdf scanner, business card scanner, private document scanner"
  },
  {
    id: 33,
    title: "European Portuguese Quest",
    description: "Learn European Portuguese in 5 minutes a day — daily challenges with word games, sentence building and real Portugal vocabulary. Fun, fast and genuinely European.",
    image: "/epq-logo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6797298776",
    slug: "european-portuguese-quest",
    appCategory: "EducationalApplication",
    metaTitle: "European Portuguese Quest — Learn Portuguese in 5 Minutes a Day",
    tagline: "Learn European Portuguese in 5 minutes a day",
    metaDescription: "European Portuguese Quest makes learning Portugal's language a fun daily habit — 5-game daily challenges with real European Portuguese, not Brazilian. Free to download.",
    longDescription: [
      "European Portuguese Quest turns language learning into a daily habit you'll actually look forward to. Every day brings a new 5-game Daily Challenge: match words, guess translations, unscramble letters, build real sentences and pick the correct image — five minutes that add up fast.",
      "Everything is built around authentic European Portuguese — the language as spoken in Portugal, not the Brazilian dialect most apps default to. Whether you're moving to Portugal, planning a trip to Lisbon or Porto, reconnecting with your roots, or just love languages, the Quest keeps you coming back one quick challenge at a time.",
      "It pairs perfectly with Portugal Lifestyle Pro: use the Quest for your quick daily practice streak, and Portugal Lifestyle Pro for deeper lessons, culture and history."
    ],
    features: [
      { title: "5-minute Daily Challenge", text: "Five quick games a day — word match, translations, unscramble, sentence builder and picture pick." },
      { title: "Real European Portuguese", text: "Authentic vocabulary and spelling from Portugal — not a Brazilian course." },
      { title: "Built as a habit", text: "Short, fun sessions designed to keep your streak alive without feeling like study." },
      { title: "For travellers and movers", text: "Practical words you'll actually use in Lisbon, Porto and beyond." }
    ],
    faqs: [
      { q: "Is European Portuguese Quest free?", a: "Yes, it's free to download on the App Store." },
      { q: "Does it teach European or Brazilian Portuguese?", a: "European Portuguese — the language as spoken in Portugal. It's built around authentic European vocabulary and spelling." },
      { q: "How long does a session take?", a: "About 5 minutes — each day brings a fresh 5-game challenge designed to fit into a coffee break." },
      { q: "How is it different from Portugal Lifestyle Pro?", a: "The Quest is quick daily game practice; Portugal Lifestyle Pro goes deeper with immersive lessons, culture and history. They work great together." }
    ],
    keywords: "european portuguese game, learn portuguese 5 minutes a day, portuguese daily challenge, portuguese word games, learn european portuguese app"
  },
  {
    id: 34,
    title: "Expats In Portugal",
    description: "A language-learning game where you live the story — walk through a 3D Portuguese town, talk to locals, and learn real European Portuguese one conversation at a time.",
    image: "/expats-logo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6797305678",
    slug: "expats-in-portugal",
    appCategory: "EducationalApplication",
    tagline: "Live the story. Learn the language.",
    metaDescription: "A story-driven language game: explore a 3D Portuguese town and learn real European Portuguese one conversation at a time. 21 chapters. Free to download.",
    longDescription: [
      "You've just landed in Portugal and you don't speak a word. Your hotel is somewhere in a little vila, the lady at the counter only speaks Portuguese, and your holiday tan is about to become a very real sunburn. Welcome to your new life.",
      "Expats In Portugal is a language-learning game where you actually live the story. You walk through a sunny 3D Portuguese town, tap the people you meet, and learn real European Portuguese the way expats really learn it — one conversation at a time, across one continuous 21-chapter story.",
      "It's the most immersive way into the language in our portfolio: where Portugal Lifestyle Pro teaches through lessons and culture, Expats In Portugal drops you into the situations themselves — the counter, the café, the neighbours — and lets the story pull you through."
    ],
    features: [
      { title: "One story, 21 chapters", text: "A continuous story that follows your new life in Portugal — not a pile of random lessons." },
      { title: "Explore a 3D Portuguese town", text: "Walk the streets, meet the locals, and learn from the conversations you'd really have." },
      { title: "Real European Portuguese", text: "The language as it's actually spoken in Portugal, learned the way expats really learn it." },
      { title: "Learning that feels like playing", text: "Progress through the story and the language comes with you, conversation by conversation." }
    ],
    faqs: [
      { q: "Is Expats In Portugal free?", a: "Yes, it's free to download on the App Store." },
      { q: "What kind of game is it?", a: "A story-driven language game: you explore a 3D Portuguese town, talk to characters, and learn European Portuguese through one continuous 21-chapter story." },
      { q: "Is it good for people moving to Portugal?", a: "That's exactly who it's built for — the story follows a new arrival, so you learn the situations and phrases expats actually face." },
      { q: "Does it teach European or Brazilian Portuguese?", a: "European Portuguese — the real language of Portugal, as used in everyday conversations." }
    ],
    keywords: "portuguese learning game, expat portugal app, story language game, learn portuguese game ios, european portuguese for expats"
  },
  {
    id: 25,
    title: "Fasting and Walking",
    description: "Combine intermittent fasting with daily walking to build healthy habits and reach your wellness goals.",
    image: "fastingwalkinglogo.png",
    platforms: ["iOS App"],
    category: "ios",
    url: "https://apps.apple.com/app/id6755205850",
    slug: "fasting-and-walking",
    appCategory: "HealthApplication",
    tagline: "Pair intermittent fasting with daily walking",
    metaDescription: "Combine an intermittent fasting timer with daily walking goals to build simple, sustainable healthy habits. Two proven habits, one app. Free to download.",
    longDescription: [
      "Fasting and Walking pairs two of the simplest, most sustainable health habits — intermittent fasting and daily walking — in one focused app. Track your fasting window and your steps together so both habits reinforce each other on the way to your wellness goals.",
      "There's no crash dieting and no complicated program: just a clear fasting timer, daily walking targets and visible progress that keeps you consistent. It's built for people who want a realistic routine they can actually stick to."
    ],
    features: [
      { title: "Intermittent fasting timer", text: "Track your eating and fasting windows with a clear, easy timer." },
      { title: "Daily walking goals", text: "Set step targets and watch your daily movement build momentum." },
      { title: "Two habits, one app", text: "Fasting and walking reinforce each other for steady, sustainable results." },
      { title: "Simple progress tracking", text: "See your streaks and progress to stay motivated day to day." }
    ],
    faqs: [
      { q: "Is Fasting and Walking free?", a: "Yes, it's free to download on the App Store." },
      { q: "What fasting schedules does it support?", a: "You can track your fasting window with a flexible timer suited to popular intermittent fasting schedules." },
      { q: "How does walking help with fasting?", a: "Light daily movement pairs well with fasting to support energy and consistency — the app keeps both habits in one view." }
    ],
    keywords: "intermittent fasting and walking app, fasting timer app, walking app, healthy habits app, weight loss walking"
  },
  {
    id: 36,
    title: "Kids Science Explorer",
    description: "Thirteen worlds of real science for ages 4 to 12, read aloud so kids can explore on their own. Games, kitchen table experiments, nine languages, fully offline.",
    image: "/kids-science-logo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6804652763",
    slug: "kids-science-explorer",
    appCategory: "EducationalApplication",
    tagline: "Thirteen worlds of real science, read aloud",
    metaTitle: "Kids Science Explorer — Science App for Ages 4 to 12",
    metaDescription: "Thirteen worlds of real science for ages 4 to 12: read aloud, 10 games, 12 experiments, nine languages and fully offline. Free to download.",
    longDescription: [
      "Kids Science Explorer hands a curious child thirteen worlds of real science, from the solar system to dinosaurs to the human body. Every page is read aloud, so a child who cannot read yet can explore the whole app on their own.",
      "Ten games teach something true rather than handing out points for tapping: drag the planets into orbit, build a body organ by organ, work out whether a dinosaur ate meat or plants, connect real stars into real constellations. Twelve experiments use things already in your cupboards, written in clear steps to do together with a grown up.",
      "It grows with your child. Three reading levels mean a four year old and an eleven year old meet the same topic at the right depth, and nine languages are built in with a friendly voice reading every page. All of it works with no wifi, which makes it quality screen time for the car, the plane and the waiting room."
    ],
    features: [
      { title: "Thirteen worlds to explore", text: "Space, the night sky, planet Earth, nature, dinosaurs, the human body, water, fire, energy, gravity, motion and machines, chemistry and a home lab.", shot: 0 },
      { title: "Every page read aloud", text: "A friendly voice reads everything, so children who cannot read yet still explore on their own.", shot: 8 },
      { title: "Ten games that teach", text: "Build orbits, assemble a body, feed the right dinosaur, draw real constellations. Each one teaches something true.", shot: 3 },
      { title: "Twelve kitchen table experiments", text: "Simple steps using what is already in your cupboards, made to do together with a grown up.", shot: 7 },
      { title: "Grows with your child", text: "Three reading levels, so a four year old and an eleven year old meet the same topic at the right depth.", shot: 6 },
      { title: "Works with no wifi", text: "Every word works offline, in nine languages including Spanish, French, German, Portuguese and Japanese.", shot: 9 }
    ],
    faqs: [
      { q: "What age is Kids Science Explorer for?", a: "It is built for ages 4 to 12. Three reading levels let younger and older children meet the same topic at the right depth." },
      { q: "Does my child need to be able to read?", a: "No. Every page is read aloud by a friendly voice, so a child who cannot read yet can explore the whole app on their own." },
      { q: "Does it work without internet?", a: "Yes, everything works fully offline, which makes it useful in the car, on a plane or in a waiting room." },
      { q: "Which languages does it support?", a: "Nine, including English, Spanish, French, German, Portuguese, Italian, Chinese, Japanese and Hindi, each with a voice reading every page." },
      { q: "Is it free?", a: "Yes, it is free to download on the App Store." }
    ],
    keywords: "science app for kids, kids science games, educational app ages 4 to 12, offline learning app for children, dinosaurs space human body app"
  },
  {
    id: 37,
    title: "Kintsugi - Unbroken",
    description: "A recovery app built on kintsugi: every clean day fuses a fragment of your broken vessel back with gold. Slip and the gold already placed stays. For alcohol, gambling, smoking, scrolling, or whatever you name yourself.",
    image: "/kintsugi-logo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6796292169",
    slug: "kintsugi-unbroken",
    appCategory: "HealthApplication",
    tagline: "The cracks are where the gold goes",
    metaTitle: "Kintsugi Unbroken — Quit Any Habit, Without the Shame",
    metaDescription: "A recovery app built on kintsugi. Every clean day fills a crack with gold, and a slip never shatters it. Alcohol, gambling, smoking, scrolling.",
    longDescription: [
      "Most quit apps hand you a number that climbs, then a red screen when it falls to zero. So you delete the app and disappear. Unbroken is built on the opposite idea.",
      "In Japan, broken pottery is repaired with gold. The cracks are not hidden, they are filled, and they become the strongest part of the bowl. On day one you are given a vessel in pieces. Every clean day you log, one fragment fuses back with a seam of liquid gold. Ninety days later it is whole, it moves to your gallery, and a new one begins. If you slip, the vessel does not shatter: the gold already placed stays, and the newest seam rests in bronze until tomorrow's check-in turns it gold again. Your streak resets, but your lifetime clean days and urges survived never do.",
      "One app adapts to whatever you are leaving behind: alcohol, gambling, smoking and vaping, substances, social media, adrenaline, dishonesty, adult content, or something you name yourself. Pick more than one, because cross addiction is normal. A gold panic button sits one tap away on every screen, with paced breathing, the photo you chose, the commitment you signed, and an intervention built for your specific urge. Everything is written by people, works offline, and never leaves your device."
    ],
    features: [
      { title: "A vessel that rebuilds in gold", text: "Every clean day fuses one fragment back with a seam of liquid gold. Ninety days to whole, then a new, more intricate one begins." },
      { title: "A slip never shatters it", text: "The gold already placed stays. The newest seam rests in bronze until your next check-in turns it gold. Shame is designed out." },
      { title: "One app, any habit", text: "Alcohol, gambling, smoking, substances, social media, adrenaline, dishonesty, adult content, or something you name. Pick more than one." },
      { title: "The panic button", text: "One tap on any screen: paced breathing with haptics, your photo, your signed commitment, and an intervention built for your urge." },
      { title: "Numbers that keep score properly", text: "Money recovered ticking up every second, urges survived, a gold calendar heatmap, and which triggers actually hit hardest." },
      { title: "Private and offline", text: "Check-ins, journal, photo and signature never leave your device. No account, no feed, no AI, no cloud." }
    ],
    faqs: [
      { q: "What habits does Unbroken work for?", a: "Alcohol, gambling, smoking and vaping, substances, social media, adrenaline, dishonesty and adult content, or anything you name yourself. You can track more than one at a time, because cross addiction is normal." },
      { q: "What happens if I slip?", a: "The vessel does not shatter. The gold already placed stays, and the newest seam rests in bronze until your next check-in turns it gold again. Your streak resets, but your lifetime clean days and urges survived never do." },
      { q: "Is my data private?", a: "Yes. Your check-ins, journal, photo and signature never leave your device. There is no account and no feed, and the app works offline." },
      { q: "Is it free?", a: "It is free to download, and the crisis helplines are free either way. Full access requires a subscription, weekly or yearly, with the price shown before you buy." },
      { q: "Is this treatment?", a: "No. Unbroken is a habit-change support tool, not medical care or treatment. If things get heavy, please talk to a real person: a doctor, a counsellor or a helpline." }
    ],
    keywords: "quit drinking app, gambling recovery app, quit smoking app, sobriety tracker, addiction recovery app, urge tracker, quit porn app"
  },
  {
    id: 45,
    title: "Learn Spanish with Lola",
    description: "The Spanish they actually speak in Spain, with the country behind it: 1,000+ words with real Castilian audio, 50 verbs, 30 slang expressions and all 17 regions.",
    image: "/icons/learn-spanish-with-lola.webp",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6802579473",
    slug: "learn-spanish-with-lola",
    appCategory: "EducationalApplication",
    tagline: "Learn the Spanish they speak in Spain",
    metaTitle: "Learn Spanish with Lola — Castilian Spanish & Culture of Spain",
    metaDescription: "Learn the Spanish spoken in Spain: 1,000+ words with Castilian audio, 50 verbs in three tenses, slang, 10 games and all 17 regions of Spain. No account, on iOS.",
    longDescription: [
      "Learn Spanish with Lola teaches the Spanish they actually speak in Spain, and the country behind it. Most apps default to Latin American Spanish; Lola is built around Castilian pronunciation, vocabulary and the everyday habits that make the language make sense once you land.",
      "There are over 1,000 words and phrases, each with real Castilian audio, phonetics and an example sentence; 50 essential verbs fully conjugated across present, past and future; and 30 slang expressions the textbooks leave out. Conversations are set where you'll need them: a restaurant, a taxi, a hotel, a shop.",
      "Practice adapts to you. Flash cards bring back the words you got wrong, ten games are built from your own vocabulary, and a pronunciation test listens and scores you out loud. The whole app can be used in English, Portuguese, German, French, Italian, Russian, Ukrainian, Chinese, Japanese or Hindi.",
      "The other half is Spain itself: all 17 regions with their cities, food, history and what not to miss, plus fiestas, flamenco, tapas, football and why dinner starts at ten. There's no account and no tracking, and your progress stays on your phone. It starts with a free trial, then continues with a subscription."
    ],
    features: [
      { title: "Real Castilian Spanish", text: "1,000+ words and phrases with Castilian audio, phonetics and a real example sentence." },
      { title: "50 verbs, three tenses", text: "The essential verbs fully conjugated across present, past and future." },
      { title: "Slang and real conversations", text: "30 expressions textbooks skip, and dialogues set in restaurants, taxis, hotels and shops." },
      { title: "10 games and a pronunciation test", text: "Games built from your own vocabulary, and a test that listens and scores you out loud." },
      { title: "All 17 regions of Spain", text: "Cities, food, history and habits, from the Alhambra to a Galician seafood fair." },
      { title: "Learn in your own language", text: "The app speaks ten languages, from English and Portuguese to Japanese and Hindi." }
    ],
    faqs: [
      { q: "Does Lola teach Spanish from Spain or Latin America?", a: "Spain. Lola is built around Castilian Spanish: the pronunciation, vocabulary and slang you'll hear in Madrid, Málaga or Bilbao." },
      { q: "What does it cost?", a: "It's free to download and starts with a free trial on the yearly plan, then continues with a subscription you can cancel any time in your Apple account settings." },
      { q: "Can I use it if English isn't my first language?", a: "Yes. The whole app can be used in English, Portuguese, German, French, Italian, Russian, Ukrainian, Chinese, Japanese or Hindi." },
      { q: "Do I need an account?", a: "No. There's no sign up, no email and no analytics. Your progress stays on your device." }
    ],
    keywords: "learn spanish from spain, castilian spanish app, spanish for spain travel, learn spanish app iphone, spanish culture app, spanish verbs app"
  },
  {
    id: 1,
    title: "Mega Converter: Unit, Currency",
    description: "Every converter a professional reaches for, in one app: 36 categories, 198 units, live exchange rates and 15 specialist tools ordinary converters skip. No ads, works offline.",
    image: "/lovable-uploads/579945c0-96f2-4360-a099-7f302844ec77.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6738279962",
    slug: "megaconverter",
    appCategory: "UtilitiesApplication",
    tagline: "Every unit, one app, no ads",
    metaTitle: "Mega Converter — Unit, Currency & Pro Converter App",
    metaDescription: "36 categories, 198 units and 15 pro tools: live currency rates, AWG wire sizes, SMPTE timecode, cups to grams, HEX to CMYK and time zones. No ads, works offline.",
    longDescription: [
      "Mega Converter puts every converter a professional reaches for in one app: 36 categories, 198 units and 15 specialist tools that ordinary converter apps skip. It is built for people who convert for a living — trades, engineers, designers, video editors, developers and cooks — and there is not a single ad in it.",
      "The basics are all there: length, weight, temperature, volume, area, speed and time, plus pressure, torque, power, force, energy, density, flow and fuel economy. Live exchange rates cover 30 currencies and are cached, so they keep working offline.",
      "Then come the tools other apps leave out: AWG wire sizes against millimetres for the job site, SMPTE timecode at every frame rate with drop frame handled correctly, cups to grams for 25 real ingredients with oven temperatures, time zones compared city by city, colours across HEX, RGB, HSL and CMYK with contrast checks, and binary, octal, decimal and hex with a 32-bit view.",
      "Conversion factors follow SI and NIST definitions, exact where an exact definition exists, and every tool works with no signal. Each result shares as a clean text summary with the working and the source. The whole catalogue is free to browse; Mega Converter Pro unlocks every category and tool, monthly or yearly."
    ],
    features: [
      { title: "36 categories, 198 units", text: "From length and temperature to torque, density, flow and fuel economy." },
      { title: "Live exchange rates", text: "30 currencies, cached so conversions keep working offline." },
      { title: "Made for editors and trades", text: "SMPTE timecode with drop frame, and AWG wire sizes against millimetres." },
      { title: "Colour and code", text: "HEX, RGB, HSL and CMYK with contrast checks; binary, octal, decimal and hex with a 32-bit view." },
      { title: "Kitchen and time zones", text: "Cups to grams for 25 real ingredients, oven temperatures, and cities compared at a glance." },
      { title: "Accurate, private, ad-free", text: "SI and NIST factors, no ads, every tool works with no signal." }
    ],
    faqs: [
      { q: "Is Mega Converter free?", a: "It's free to download and the whole catalogue is free to browse. Mega Converter Pro unlocks every category and tool, billed monthly or yearly, and you can cancel any time in your Apple Account settings." },
      { q: "Does it work offline?", a: "Yes. Every tool works with no signal, and currency rates are cached so they keep working offline." },
      { q: "How accurate are the conversions?", a: "Conversion factors follow SI and NIST definitions, exact where an exact definition exists." },
      { q: "Are there ads?", a: "No. There is not a single ad in the app." }
    ],
    keywords: "unit converter app iphone, currency converter offline, awg wire size converter, smpte timecode calculator, cups to grams converter, hex to cmyk converter"
  },
  {
    id: 22,
    title: "Portugal Lifestyle: Learn it",
    description: "Learn real European Portuguese with slang, culture, history, food, places, and fun mini-games. Explore Portugal while mastering the language the way it's actually spoken.",
    image: "portugallifestylelogo.png",
    platforms: ["iOS App"],
    category: "ios",
    url: "https://apps.apple.com/app/id6755307562",
    initials: "PL",
    initialsColor: "#006699",
    slug: "portugal-lifestyle-learn-it",
    metaTitle: "Portugal Lifestyle: Learn it — European Portuguese App",
    appCategory: "EducationalApplication",
    tagline: "Learn real European Portuguese through culture and play",
    metaDescription: "Learn real European Portuguese — slang, culture, history and food — through fun mini-games. The language as actually spoken in Portugal. Free to download.",
    longDescription: [
      "Portugal Lifestyle: Learn it teaches real European Portuguese — the language as it's actually spoken in Portugal, not Brazil. It weaves slang, culture, history, food and places into fun mini-games so learning feels like exploring the country.",
      "Instead of dry drills, you pick up everyday language in the context that makes it stick. It's a playful, culture-first way to build vocabulary and understanding, perfect for travellers, expats and anyone curious about Portugal."
    ],
    features: [
      { title: "Genuine European Portuguese", text: "Vocabulary and pronunciation as used in Portugal — not a Brazilian course." },
      { title: "Culture, food and places", text: "Learn the language through Portugal's real culture, history and everyday life." },
      { title: "Fun mini-games", text: "Short, playful challenges that make new words and phrases stick." },
      { title: "Slang and real speech", text: "Pick up the expressions locals actually use to sound natural." }
    ],
    faqs: [
      { q: "Does it teach European or Brazilian Portuguese?", a: "European Portuguese — the language as spoken in Portugal, including slang and culture." },
      { q: "Is it good for beginners?", a: "Yes — the game-based approach introduces the language gently, making it approachable for newcomers." },
      { q: "Is it free?", a: "Yes, it's free to download on the App Store." }
    ],
    keywords: "learn european portuguese, portuguese app not brazilian, learn portuguese from portugal, portuguese for travellers, portuguese culture app"
  },
  {
    id: 24,
    title: "Portugal Lifestyle Pro",
    description: "Master European Portuguese with immersive lessons, real culture, and everyday language. Available on iOS and Android.",
    image: "/plp-pro-logo.png",
    platforms: ["iOS App", "Android App"],
    category: "ios",
    url: "https://apps.apple.com/app/id6757080577",
    androidUrl: "https://play.google.com/store/apps/details?id=com.pgappstudios.portugal_lifestyle_pro&pcampaignid=web_share",
    initials: "PL",
    initialsColor: "#006699",
    slug: "portugal-lifestyle-pro",
    appCategory: "EducationalApplication",
    metaTitle: "Portugal Lifestyle Pro — Learn Real European Portuguese & Culture",
    tagline: "The only app that teaches real European Portuguese with the culture behind it",
    metaDescription: "Learn real European Portuguese the way no other app teaches it — with Portugal's culture, history, food and slang built in. Rated 4.7★. On iOS and Android.",
    longDescription: [
      "Portugal Lifestyle Pro teaches real European Portuguese — the way it's actually spoken in Portugal, not Brazil. Immersive lessons cover the pronunciation, slang, food and everyday phrases you'll use from day one, whether you're ordering a bica in Lisbon or chatting with neighbours in Porto.",
      "What makes it different is what's around the language: Portugal's culture, history and way of life are woven into the lessons themselves. You don't just memorise words — you learn why the Portuguese say what they say, where the expressions come from, and the traditions behind them. No other language app teaches European Portuguese this way.",
      "Most big apps teach Brazilian Portuguese, and Duolingo doesn't offer European Portuguese at all. Portugal Lifestyle Pro is built for Portugal — ideal if you're moving there, preparing for AIMA, or working toward the A2 citizenship level. Learners consistently rate it highly (4.7★ on the App Store) precisely because it teaches the real thing. Available on both iOS and Android."
    ],
    features: [
      { title: "Genuinely European Portuguese", text: "Lisbon-and-Porto pronunciation, real spelling and vocabulary you'll actually hear — never a Brazilian course with a flag swapped." },
      { title: "Culture and history built in", text: "Portugal's traditions, food, places and history are part of the lessons — the context no other app teaches." },
      { title: "Everyday language first", text: "Lessons prioritise what you'll really say — at the café, at AIMA, with neighbours — not textbook filler." },
      { title: "Real slang, real speech", text: "Fixe, giro, bué — understand and use the expressions locals actually say." },
      { title: "Made for expats and movers", text: "Built for people relocating to Portugal, preparing for AIMA appointments or the A2 citizenship level." },
      { title: "iOS and Android", text: "Learn on any phone, with your progress wherever you go." }
    ],
    faqs: [
      { q: "Does it teach European or Brazilian Portuguese?", a: "European Portuguese — the language as spoken in Portugal, including pronunciation, slang and culture. It is not a Brazilian course, and unlike most big apps (Duolingo included), it's built specifically for Portugal." },
      { q: "What makes Portugal Lifestyle Pro different from other Portuguese apps?", a: "It's the only app that teaches European Portuguese together with Portugal's culture and history — the traditions, food, places and context behind the language. Learners rate it 4.7★ on the App Store for exactly that reason." },
      { q: "Is it available on Android?", a: "Yes. Portugal Lifestyle Pro is on both the Apple App Store and Google Play." },
      { q: "Will it help with the A2 citizenship level?", a: "It builds the everyday listening, reading and speaking skills the A2 CIPLE exam tests. It's a learning app rather than official exam prep, but a strong foundation." },
      { q: "Is it good for complete beginners?", a: "Yes — it starts from greetings and essentials and builds up naturally, with culture woven in from the first lesson." }
    ],
    keywords: "learn european portuguese app, european portuguese app, portuguese culture app, learn portuguese from portugal, portuguese for expats, portuguese not brazilian, portugal history app",
    rating: { value: 4.8, count: 8, source: "App Store (US)" }
  },
  {
    id: 20,
    title: "Soccer Legends",
    description: "Test your football knowledge with fun quizzes, epic challenges, and legendary players from every era of the beautiful game.",
    image: "soccerlegendslogo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6753688926",
    initials: "SL",
    initialsColor: "#1EB53A",
    slug: "soccer-legends",
    appCategory: "GameApplication",
    tagline: "The football trivia game for true fans",
    metaDescription: "Fun football trivia — legendary players, epic moments and great teams from every era of the beautiful game. Free to download.",
    longDescription: [
      "Soccer Legends is a trivia game for football fans who love to prove their knowledge. Quiz yourself on the legendary players, epic moments and greatest teams from every era of the beautiful game, from the classics to today's superstars.",
      "The quiz format keeps rounds short and addictive — great for a commute or a challenge with friends who reckon they know the game better. Chase a high score, learn a little history and settle the debates that never end."
    ],
    features: [
      { title: "Trivia from every era", text: "Legendary players, iconic moments and great teams across football history." },
      { title: "Quick, replayable rounds", text: "Short quiz sessions that are easy to start and hard to stop." },
      { title: "Challenge your friends", text: "Compare scores and settle who really knows the beautiful game." },
      { title: "Fun for every fan", text: "Enjoyable whether you're a lifelong supporter or a newer fan learning the history." }
    ],
    faqs: [
      { q: "Is Soccer Legends free?", a: "Yes, it's free to download on the App Store." },
      { q: "What does it quiz you on?", a: "Legendary and modern players, famous matches, teams and moments from across football history." },
      { q: "Is it for casual fans too?", a: "Yes — rounds are short and easy to learn, so it's fun for die-hards and casual fans alike." }
    ],
    keywords: "football quiz game, soccer trivia app, guess the footballer, football knowledge quiz, soccer quiz app"
  },
  {
    id: 50,
    title: "Star Seekers 4: Scar Road",
    description: "A fast top-down vehicle shooter: one jeep, one gun and one road through 50 levels, 10 hand-painted lands and 10 giant boss rigs. The first 10 levels are free. No ads, plays offline.",
    image: "/scarroadlogo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6838506128",
    websiteUrl: "https://www.starseekersapp.com/",
    slug: "star-seekers-4-scar-road",
    appCategory: "GameApplication",
    tagline: "One jeep. One gun. One road.",
    metaTitle: "Star Seekers 4: Scar Road — Vehicle Shooter for iPhone",
    metaDescription: "A top-down vehicle shooter with 50 levels across 10 lands, 10 giant boss rigs, 11 power ups and a garage of upgrades. First 10 levels free, no ads, offline.",
    longDescription: [
      "Vex Kaine is lost at the heart of the Scar, and nothing can fly there. You get one jeep, one gun and one road. Bring her home. Star Seekers 4: Scar Road is the last Star Seekers game: a fast top-down vehicle shooter across a world stitched together from the corpse of the enemy.",
      "Drag to drive anywhere on screen. Your cannon aims and fires by itself, so your job is the driving: dodge, jump over wrecks, drop bombs and land on raiders to crush them. The road runs through 50 levels and 10 hand-painted lands, from desert and a dead megacity to alien jungle, a drowned coast, ice, scrapyard, iron wastes, lava, a ruined colony and the Heart.",
      "Five kinds of mission keep it moving: raid, swarm, heavy armor, Scar storm and boss. Bikes, rammers, tanks, missile trucks, shield trucks, mine layers and drones come at you, and a giant boss rig waits at the end of every land. Eleven power ups, including triple shot, rockets, flamethrower, wing drones, EMP, slow time and airstrike, turn a bad stretch around, and a garage with four upgrade tracks turns the old Mule into a war machine.",
      "There is a story with a real ending, told through chapters and 150 hidden relics, with an original sci-fi soundtrack. New players get a short recap of the saga, so you don't need the earlier games. The first 10 levels are free, and one single purchase opens the rest of the road and the ending forever. There are no ads, no energy timers and no loot boxes, and it plays without internet."
    ],
    features: [
      { title: "50 levels, 10 broken lands", text: "Desert, dead megacity, alien jungle, drowned coast, ice, scrapyard, iron wastes, lava, ruined colony and the Heart, all hand painted.", shot: 2 },
      { title: "Drive with one thumb", text: "Drag to drive anywhere on screen while the cannon aims and fires by itself. Jump and bomb with the other thumb, with the buttons on either side.", shot: 1 },
      { title: "Ten giant boss rigs", text: "A war rig stands at the end of every land, each one a step closer to the end of the road.", shot: 3 },
      { title: "Eleven wild power ups", text: "Triple shot, rockets, flamethrower, wing drones, EMP, slow time, airstrike and more.", shot: 4 },
      { title: "Build your war machine", text: "A garage with four upgrade tracks for guns, shield, wheels and engine. Play with or without upgrades.", shot: 5 },
      { title: "Fair by design", text: "The first 10 levels are free and one single purchase opens the rest forever. No ads, no energy timers, no loot boxes, plays offline.", shot: 9 }
    ],
    faqs: [
      { q: "Is Star Seekers 4: Scar Road free?", a: "The first 10 levels are free to play. One single purchase opens the rest of the road and the ending forever. There are no ads, no energy timers and no loot boxes." },
      { q: "Does it need an internet connection?", a: "No. Scar Road plays without internet, so it works on a plane, a train or anywhere with no signal." },
      { q: "How many levels are there?", a: "50 levels across 10 lands, with five kinds of mission and a giant boss rig at the end of every land." },
      { q: "Do I need to play the other Star Seekers games first?", a: "No. A short recap gets new players ready. If you have played them all, this is where the story ends." },
      { q: "How do you control it?", a: "Drag to drive anywhere on screen. The cannon aims and fires by itself, and jump and bomb buttons can sit on either side of the screen." }
    ],
    keywords: "vehicle shooter iphone, car combat game, top down shooter game, offline shooter no ads, post apocalyptic driving game, boss fight game, star seekers 4, scar road"
  },
  {
    id: 49,
    title: "Star Seekers 3: Hollowfall",
    description: "A top-down twin-stick shooter: one soldier, ten hand-painted alien worlds, 100 levels, a mini-boss and a giant planet boss on every world. The first 20 levels are free. No ads, plays offline.",
    image: "/hollowfalllogo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6819059160",
    websiteUrl: "https://www.starseekersapp.com/",
    slug: "star-seekers-3-hollowfall",
    appCategory: "GameApplication",
    tagline: "One soldier. Ten worlds. Take them back.",
    metaTitle: "Star Seekers 3: Hollowfall — Twin-Stick Shooter for iPhone",
    metaDescription: "A top-down twin-stick shooter with 100 levels across 10 alien worlds, planet bosses, lantern mazes and seeker missiles. First 20 levels free, no ads, offline.",
    longDescription: [
      "The Hollow Sovereign is dead. Its seeds are not. They fell on every world of the Shroud Reaches, from deserts and jungles to ice mines, cyborg cities and burning homeworlds, and orbit can't burn them out. Someone has to walk the ground. In Star Seekers 3: Hollowfall you are a Concord Warden: one soldier, one world at a time.",
      "Hollowfall is a top-down twin-stick shooter. Move with one thumb, aim and fire with the other, and take back ten planets across 100 levels. Every world has a mini-boss and a giant planet boss, and the missions change shape as you go: hold the line, purge a nest, or find your way out of a dark lantern maze with one light and a labyrinth built from the planet's own terrain.",
      "The arsenal is the fun part. Seeker missiles hunt enemies around walls and through mazes, and there's a railgun, minigun, double and tri-laser, scattergun and launcher. Almost everything on the map can blow up, so barrels, fuel tanks and crates chain into explosions. Allied turrets, timed power-ups, grenades and a combat roll keep you alive, and you pick one of three troopers before you deploy.",
      "It's the third game in the Star Seekers saga, set after Shard War and Star Seekers 2, with lore relics hidden in every level for players who want the story. You don't need the earlier games to play. The first 20 levels are free, and one purchase, Full Invasion, unlocks all 100 levels forever. There are no ads, no energy timers, and it plays offline."
    ],
    features: [
      { title: "100 levels, 10 alien worlds", text: "Hand-painted deserts, jungles, beaches, ice mines, cyborg cities and burning homeworlds, with a mini-boss and a giant planet boss on every world." },
      { title: "Twin-stick control", text: "Move with one thumb, aim and fire with the other. Smooth on every iPhone, up to 120 Hz on ProMotion screens." },
      { title: "Seeker missiles and real firepower", text: "Missiles that hunt around walls, plus railgun, minigun, double and tri-laser, scattergun and launcher." },
      { title: "Lost in the dark", text: "Lantern mazes give you one light and a living labyrinth built from each planet's own terrain. Clear it and find the way out." },
      { title: "Blow up everything", text: "Barrels, fuel tanks, crates and scenery chain-explode. Allied turrets, grenades and a combat roll help you survive." },
      { title: "Fair by design", text: "The first 20 levels are free and one purchase unlocks all 100 forever. No ads, no energy timers, plays offline." }
    ],
    faqs: [
      { q: "Is Star Seekers 3: Hollowfall free?", a: "The first 20 levels are free to play. One purchase, Full Invasion, unlocks all 100 levels forever. Optional extras are available but never required, and there are no ads." },
      { q: "Does it need an internet connection?", a: "No. Hollowfall plays offline, so it works on a plane, a train or anywhere with no signal." },
      { q: "How many levels are there?", a: "100 levels across 10 alien worlds, with a mini-boss and a giant planet boss on every world." },
      { q: "Do I need to play Shard War or Star Seekers 2 first?", a: "No. Hollowfall stands on its own. It continues the story after Shard War and Star Seekers 2, and lore relics in every level fill in the saga. The full story is at starseekersapp.com." },
      { q: "What kind of game is it?", a: "A top-down twin-stick shooter: you move with one thumb and aim and fire with the other, on foot as a single soldier rather than in a ship." }
    ],
    keywords: "twin stick shooter iphone, top down shooter game, offline shooter no ads, sci fi shooter ios, alien invasion game, boss fight game, star seekers 3, hollowfall"
  },
  {
    id: 43,
    title: "Star Seekers 2: Space Shooter",
    description: "A top-down arcade space shooter with 100 levels and a boss at the end of every one. Unlock starfighters, upgrade your firepower, and hold the line against the alien swarm. No ads, plays offline.",
    image: "/starseekers2logo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6759613787",
    websiteUrl: "https://www.starseekersapp.com/",
    slug: "star-seekers-2",
    appCategory: "GameApplication",
    tagline: "100 levels. A boss at the end of every one.",
    metaTitle: "Star Seekers 2 — Arcade Space Shooter for iPhone, No Ads",
    metaDescription: "A fast top-down space shooter with 100 levels, a boss at the end of every one, unlockable starfighters and upgradeable weapons. Free to download, no ads, plays offline.",
    longDescription: [
      "Star Seekers 2 is a top-down arcade space shooter built for people who grew up on the genre. You pilot a starfighter against waves of alien attackers, dodging fire and returning it, through 100 levels with a boss waiting at the end of every one. Enemy patterns evolve as you climb, so the difficulty comes from what the game asks of you, not from a timer or an energy meter.",
      "Every run earns resources. Spend them on your guns, lasers and ship systems, or save toward unlocking a stronger starfighter with its own power and durability profile. Choosing the right ship for the mission ahead matters as much as your reflexes once the later galaxies start throwing real firepower at you.",
      "The game sits inside the wider Star Seekers universe — the Shroud Reaches, the shattered Beacon, and the factions circling what's left of it. Star Seekers 2 is the campaign twenty years after the Shard War, a hunt for five beacon shards before the Hollow wakes up and starts eating stars again.",
      "It is free, it has no ads, and it plays offline. That last combination is rare in arcade shooters, where the usual model is an interstitial between every death. Here the only thing between you and the next level is the boss."
    ],
    features: [
      { title: "100 levels, 100 bosses", text: "A boss waits at the end of every level, with enemy patterns that evolve as you climb." },
      { title: "Unlock and upgrade starfighters", text: "Earn resources from every run to improve guns, lasers and ship systems, or unlock a tougher ship." },
      { title: "Fast top-down combat", text: "Smooth, responsive controls built for classic arcade shooter reflexes." },
      { title: "No ads, ever", text: "Free to play with no interstitials between deaths — rare for an arcade shooter." },
      { title: "Plays offline", text: "No connection needed, so it works on a plane, a train or anywhere with no signal." },
      { title: "Part of a bigger universe", text: "Set in the Shroud Reaches twenty years after the Shard War, hunting five beacon shards before the Hollow wakes." }
    ],
    faqs: [
      { q: "Is Star Seekers 2 free?", a: "Yes, it's free to download on the App Store, and there are no ads." },
      { q: "Does it need an internet connection?", a: "No. Star Seekers 2 plays fully offline." },
      { q: "How many levels are there?", a: "100, each ending in a boss fight, with enemy patterns that get harder as you progress." },
      { q: "Do I need to play the first game first?", a: "No. Star Seekers 2 stands on its own. It's set twenty years after the Shard War in the same universe, and you can read the full story at starseekersapp.com." },
      { q: "Can I unlock better ships?", a: "Yes. Resources earned from missions upgrade your weapons and systems or unlock stronger starfighters with different power and durability." }
    ],
    keywords: "space shooter game iphone, arcade shooter no ads, offline space game, top down shooter ios, bullet hell iphone, alien invasion game, star seekers 2"
  },
  {
    id: 44,
    title: "Star Seekers: Shard War",
    description: "Build a fleet, not a gun. Twelve wingmen fly beside you as your weapons, and one tap reshapes them into Spear, Ring or Wake. Five acts, ten bosses, 50 challenge levels. No ads, no energy, one purchase.",
    image: "/shardwarlogo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6738390556",
    websiteUrl: "https://www.starseekersapp.com/",
    slug: "star-seekers-shard-war",
    appCategory: "GameApplication",
    tagline: "Build a fleet, not a gun",
    metaTitle: "Star Seekers: Shard War — One Thumb Fleet Shooter, No Ads",
    metaDescription: "One-thumb space shooter where rescued wingmen are your weapons. Reshape your fleet into Spear, Ring or Wake and fight the Shard War. Free to start, no ads.",
    longDescription: [
      "When the first Beacon Shard detonates, three war fleets die in eleven minutes. The survivors — human, reptilian and spirit — band together as the Ashwing, and Star Seekers: Shard War is what happens next. It is a space shooter where your weapons have names.",
      "The twist is the fleet. Every pilot you rescue flies beside you as a weapon, twelve wingmen drawn from three factions, each firing differently depending on how you arrange them. One tap reshapes the formation: Spear focuses everything forward, Ring guards you from all sides, Wake trails behind you like a snake. Same twelve pilots, three completely different weapons, switchable mid fight.",
      "Max out two pilots from rival factions and they fuse into a single capital ship — six Concord Fusions to discover. Lose a wingman and they drift as an escape pod; fly over them within eight seconds or they are gone for the rest of the run. It turns every fight into a choice between pressing the attack and going back for your people.",
      "The war runs five acts, ten boss battles and four captains, with 50 hand made Shard Echo challenge levels on top — planets that bend your bullets, asteroid fields, boss rushes, three stars each. A Daily Sortie gives every pilot on Earth the same map and one shot at the leaderboard, and streak rewards build across the week to a Wreck Chest on day seven. Runs last about ten minutes.",
      "It is made for one thumb: drag anywhere to fly, your fleet aims and fires on its own, and you concentrate on dodging, rescuing and choosing your build. Act 1, Captain Lyra and 10 Shard Echoes are free. One purchase unlocks the full war — no ads, no energy meter, and no currency for sale."
    ],
    features: [
      { title: "Your wingmen are your weapons", text: "Twelve rescued pilots from three factions fly beside you, each firing differently in every formation." },
      { title: "Spear, Ring and Wake", text: "One tap reshapes the fleet — focus fire forward, guard every side, or trail behind you like a snake." },
      { title: "Concord Fusions", text: "Max out two pilots from rival factions and they fuse into a single capital ship. Six to discover." },
      { title: "Go back for your people", text: "Shot down wingmen drift as escape pods. Reach them within eight seconds or lose them for the run." },
      { title: "Five acts and 50 Shard Echoes", text: "Ten boss battles and four captains, plus hand made challenge levels with three stars each." },
      { title: "One purchase, no ads, no energy", text: "Act 1, Captain Lyra and 10 Shard Echoes are free. One payment unlocks the full war — nothing else is for sale." }
    ],
    faqs: [
      { q: "What does Star Seekers: Shard War cost?", a: "It's free to start — Act 1, Captain Lyra and 10 Shard Echoes are included. A single purchase unlocks the full war. There are no ads, no energy meter and no in-game currency for sale." },
      { q: "How do the formations work?", a: "Your rescued wingmen fire alongside you, and one tap rearranges them. Spear focuses fire forward, Ring protects you from every direction, Wake trails behind you. The same fleet behaves like three different weapons." },
      { q: "How long is a run?", a: "About ten minutes, so it fits into a break. There's also an Endless mode and Khar Oaths for longer sessions." },
      { q: "Do I need two hands to play?", a: "No. It's built for one thumb — drag anywhere to fly and your fleet aims and fires on its own." },
      { q: "Is this connected to Star Seekers 2?", a: "Yes. Shard War is the prequel, the war that started everything, and Star Seekers 2 is the campaign twenty years later. You can play either first, and the full story is at starseekersapp.com." },
      { q: "What are Concord Fusions?", a: "Max out two pilots from rival factions and they merge into one capital ship. There are six secret fusions to find." }
    ],
    keywords: "space shooter iphone, fleet building game, one thumb shooter, no ads mobile game, roguelite space game, arcade shmup ios, star seekers shard war"
  },
  {
    id: 41,
    title: "TideHook: Fishing Tides",
    description: "Tide times, solunar bite windows and the right bait for 85 species — computed on your phone from 3,996 harmonic stations, so it works with no signal at the water.",
    image: "/tidehooklogo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6809577914",
    slug: "tidehook-fishing-tides",
    appCategory: "SportsApplication",
    tagline: "Know when the fish bite, anywhere, with no signal",
    metaTitle: "TideHook — Offline Fishing Tide Times & Solunar Bite Windows",
    metaDescription: "Real harmonic tide predictions from 3,996 stations, solunar bite windows, bait for 85 species and 1,339 fishing marks. Works fully offline on iPhone.",
    longDescription: [
      "TideHook tells you when the fish bite, anywhere in the world, without a bar of signal. Tide times, solunar feeding periods and the right bait for 85 species are all computed on your phone, so the app still works at the end of a track on a headland where nothing else does.",
      "The tides are the real thing. Every prediction is a harmonic calculation from 3,996 stations — the same maths behind the official tide tables, not a rough interpolation — and the engine has been checked against NOAA's published predictions to within 1.7 cm. You get the full curve for today and the week ahead, with the state of the tide described the way anglers actually say it: mid flood, top of the tide.",
      "On top of that sit the things that decide whether a session is worth the drive. Solunar bite windows from the sun and moon show you the best two hours before you commit. A bait and rig guide for 85 species is written for real fishing — live nipper, peeler crab, ragworm, poddy mullet — with the rig and the tide state each fish wants. A map of 1,339 marks across 166 countries lets you filter by target species, see which spots have the right tide right now, and scrub forward through the next 24 hours to plan. Long press anywhere on the map for tides at a spot no app knows about.",
      "The catch log closes the loop: it records tide, moon and coefficient with every fish, then tells you the conditions you personally catch in — your best tide state, your best time of day, your most productive bait, from your own data. Home screen widgets, tide alerts and 27 languages are included. Only the map tiles need a connection. TideHook is a fishing tool, not a navigation aid."
    ],
    features: [
      { title: "Real harmonic tide predictions", text: "3,996 stations computed on device with the same maths as the official tables, verified against NOAA to within 1.7 cm." },
      { title: "Solunar bite windows", text: "Sun and moon feeding periods show you the best two hour window before you commit to the drive." },
      { title: "Bait and rigs for 85 species", text: "Live nipper, peeler crab, ragworm, poddy mullet — with the rig and the tide state that suits each fish." },
      { title: "1,339 marks in 166 countries", text: "Filter by target species, see which spots have the right tide now, and scrub forward through the next 24 hours." },
      { title: "A catch log that teaches you", text: "Logs tide, moon and coefficient with every fish, then shows the conditions you actually catch in." },
      { title: "Works with no signal", text: "Tide engine, sun and moon maths, species guide and marks all live on your phone. Only map tiles need a connection." }
    ],
    faqs: [
      { q: "Does TideHook work offline?", a: "Yes, and that's the point. The tide engine, solunar maths, species guide and fishing marks are all computed on your phone. Only the map tiles need a connection." },
      { q: "What does TideHook cost?", a: "It's free to download and starts with a free trial. After the trial it needs a subscription or a one off lifetime unlock to keep working — there's no free tier beyond the trial. A two week trial is offered on the yearly plan where Apple supports it, and prices are shown in the app before you buy." },
      { q: "How accurate are the tide times?", a: "They're real harmonic predictions from 3,996 stations, the same method the official tide tables use. The engine has been checked against NOAA's published predictions to within 1.7 cm." },
      { q: "Can I add a spot that isn't in the app?", a: "Yes. Long press anywhere on the map and TideHook computes the tides for that point, so marks no app knows about still work." },
      { q: "Can I use TideHook for navigation?", a: "No. It's a fishing planning tool, not a navigation aid — never use it for passage planning or safety at sea." },
      { q: "Are there ads or do I need an account?", a: "Neither. No ads and no account, ever." }
    ],
    keywords: "fishing tide app, offline tide times, solunar calculator, best time to fish, tide chart app, fishing bait guide, fishing spots map, harmonic tide prediction"
  },
  {
    id: 17,
    title: "Voice To Caption: AI Writer",
    description: "Turn your voice into AI-powered captions with smart hashtags, perfectly formatted for Instagram, TikTok, X, LinkedIn, Threads, and more.",
    image: "voicelogo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6751542069",
    initials: "VC",
    initialsColor: "#9C4FE8",
    slug: "voice-to-caption",
    metaTitle: "Voice To Caption — AI Captions & Hashtags From Your Voice",
    appCategory: "ProductivityApplication",
    tagline: "Speak it — get AI captions and hashtags for every platform",
    metaDescription: "Turn your voice into polished AI captions with smart hashtags for Instagram, TikTok, X, LinkedIn and Threads. Free to download.",
    longDescription: [
      "Voice To Caption: AI Writer turns what you say into ready-to-post social captions. Just speak your idea and the app writes a polished caption with smart hashtags, formatted for the platform you're posting to.",
      "It's built for creators, marketers and busy people who'd rather talk than type. Get platform-perfect captions for Instagram, TikTok, X, LinkedIn and Threads in seconds — no more staring at a blank caption box."
    ],
    features: [
      { title: "Voice to caption", text: "Speak your idea and get a written, ready-to-post caption instantly." },
      { title: "Smart hashtags", text: "Relevant hashtags added automatically to boost reach." },
      { title: "Platform formatting", text: "Captions tuned for Instagram, TikTok, X, LinkedIn and Threads." },
      { title: "Beat the blank box", text: "Turn a quick voice note into polished copy in seconds." }
    ],
    faqs: [
      { q: "Is Voice To Caption free?", a: "Yes, it's free to download on the App Store." },
      { q: "Which platforms does it format for?", a: "Instagram, TikTok, X, LinkedIn, Threads and more, with formatting suited to each." },
      { q: "How does it work?", a: "You speak your idea, and the AI writes a caption with smart hashtags ready to copy and post." }
    ],
    keywords: "ai caption generator, voice to text caption app, instagram caption generator, social media caption writer, hashtag generator app"
  },

  // Apps also available on the web (A–Z)
  {
    id: 31,
    title: "GritVit",
    description: "GritVit is a fitness dating app that connects people through their passion for working out and an active lifestyle.",
    image: "GritVit.png",
    platforms: ["iOS App", "Website"],
    category: "ios",
    url: "https://apps.apple.com/app/id6761624974",
    websiteUrl: "https://www.gritvit.com/",
    slug: "gritvit",
    appCategory: "LifestyleApplication",
    tagline: "The dating app for people who love to train",
    metaDescription: "GritVit is the fitness dating app connecting people through a shared passion for working out and an active lifestyle. Find your match.",
    longDescription: [
      "GritVit is a fitness dating app that connects people through a shared passion for working out and an active lifestyle. Instead of endless swiping on mismatched profiles, GritVit brings together people who actually value fitness — so your workouts and your dating life finally point in the same direction.",
      "Whether you're a gym regular, a runner or someone who just loves staying active, GritVit helps you meet partners who share your commitment. It's built for people who want a relationship that fits their active life, not one they have to fight against."
    ],
    features: [
      { title: "Fitness-first matching", text: "Connect with people who genuinely value working out and staying active." },
      { title: "Shared lifestyle", text: "Meet partners whose routines and priorities line up with yours." },
      { title: "Motivation built in", text: "Date someone who gets — and supports — your commitment to training." },
      { title: "Active community", text: "Join a community centered on fitness, energy and an active lifestyle." }
    ],
    faqs: [
      { q: "What is GritVit?", a: "GritVit is a fitness dating app that connects people through a shared love of working out and an active lifestyle." },
      { q: "Who is GritVit for?", a: "Anyone who values fitness and wants to meet partners who share that commitment — from gym regulars to runners and active people generally." },
      { q: "Where can I get GritVit?", a: "GritVit is on the App Store for iPhone, and you can learn more at gritvit.com." }
    ],
    keywords: "fitness dating app, dating app for gym goers, dating app for athletes, meet gym partners, active lifestyle dating"
  },

  // Websites (A–Z)
  {
    id: 38,
    title: "CycleBuddy",
    description: "The official CycleBuddy website — find cycling partners and group rides near you.",
    image: "cyclebuddylogo.png",
    platforms: ["Website"],
    category: "web",
    url: "https://www.cycle-buddy.app/"
  },
  {
    id: 32,
    title: "DinkUp",
    description: "The official DinkUp website — the app for pickleball players.",
    image: "dinkuplogo.png",
    platforms: ["Website"],
    category: "web",
    url: "https://www.dinkup.app/"
  },
  {
    id: 40,
    title: "Nuke Globe",
    description: "A nuclear strike simulator on a 3D Earth. Launch from any of 580 cities at any other, from Little Boy to the Tsar Bomba, and see the real blast radii, fallout plume, flight time and estimated casualties.",
    image: "/nukeglobelogo.png",
    platforms: ["Website"],
    category: 'web',
    url: "https://www.nukeglobe.com/",
    slug: "nuke-globe",
    appCategory: "GameApplication",
    tagline: "Nuke any city from any city on a 3D Earth",
    metaTitle: "Nuke Globe — Nuclear Strike Simulator on a 3D Earth",
    metaDescription: "Free nuclear strike simulator in your browser: pick two of 580 cities and a warhead from Little Boy to the Tsar Bomba, and see real blast radii and fallout.",
    longDescription: [
      "Nuke Globe is a free browser simulator built on a high-resolution 3D Earth. Pick a launch city and a target from 580 cities worldwide — by dropdown or by clicking the dots on the globe — choose a warhead, and watch the missile arc over the planet before the fireball lands.",
      "What happens next is the point. The blast rings, the mushroom cloud and the downwind fallout plume are drawn on the globe, and underneath them the real numbers: flight time, fireball radius, the heavy blast and thermal radiation radii, and an estimated casualty count for that specific city. The radii come from the same airburst scaling laws used by published nuclear effects models; the casualty figures use a population density model built for each city.",
      "The weapons run from Little Boy, the bomb dropped on Hiroshima in 1945, through modern warheads like the W87 and B83, up to the Tsar Bomba — the largest device ever detonated. Putting them on the same globe makes the jump in scale legible in a way a number on a page never does.",
      "Alongside the simulator there are plain-language articles on how nuclear weapons actually work, which countries hold arsenals and how large they are, what happened at Hiroshima and Nagasaki, and what the civil defence guidance actually says to do. Nuke Globe is an educational toy and a history lesson, not a military tool: the rings are drawn exaggerated so they are visible at globe scale, while the figures in the table are the real ones."
    ],
    features: [
      { title: "580 cities on a 3D Earth", text: "Pick a launch point and a target by dropdown or by clicking the globe, then watch the missile fly the real arc between them." },
      { title: "Real blast and fallout modelling", text: "Fireball, heavy blast and thermal radii from published airburst scaling laws, plus a downwind fallout plume." },
      { title: "Little Boy to the Tsar Bomba", text: "Compare 1945 fission bombs with modern warheads and the largest device ever detonated, on the same globe." },
      { title: "Casualty estimates per city", text: "A population density model for each city turns the radii into an estimated human cost, shown with the flight time and yield." },
      { title: "A global leaderboard", text: "Every strike is tallied, so you can see which cities the internet has targeted and launched from most." },
      { title: "Articles that explain the science", text: "How fission and fusion work, who holds what arsenal, what happened in 1945, and what survival guidance actually says." }
    ],
    faqs: [
      { q: "Is Nuke Globe free?", a: "Yes. It runs in any modern browser at nukeglobe.com with nothing to install and no account needed." },
      { q: "Are the numbers real?", a: "The table figures are. Blast radii use published airburst scaling laws and casualties use a population density model per city. The rings drawn on the globe are exaggerated so they stay visible at planet scale — the table is the honest version." },
      { q: "Is this a military or targeting tool?", a: "No. It uses only public, published nuclear effects data and city population figures. It exists to make the scale of these weapons understandable, which is the same reason the historical articles are there." },
      { q: "Does it work on a phone?", a: "Yes, though the 3D globe is at its best on a laptop or desktop where you can see the blast radii and the data table side by side." },
      { q: "Which weapons are included?", a: "From Little Boy and Fat Man of 1945 through modern warheads such as the W87 and B83, up to the 50 megaton Tsar Bomba." }
    ],
    keywords: "nuke simulator, nuclear blast radius map, nuke map, nuclear strike simulator, what if a nuke hit my city, tsar bomba simulator, nuclear weapon effects, 3d earth nuke game"
  },
  {
    id: 51,
    title: "Aquafasty",
    description: "Guides to intermittent fasting, hydration and seven diet plans, with free fasting, water intake and BMI calculators. The companion site to the Aquafasty app.",
    image: "/icons/aquafasty-diet-plan.webp",
    platforms: ["Website"],
    category: "web",
    url: "https://www.aquafasty.com/"
  },
  {
    id: 48,
    title: "Baby Growth Club",
    description: "Free WHO baby growth calculator, playable demos of our baby and kids apps, practical parenting guides and the monthly baby essentials.",
    image: "/icons/baby-growth-club.webp",
    platforms: ["Website"],
    category: "web",
    url: "https://www.babygrowthclub.com/"
  },
  {
    id: 47,
    title: "Human Skills",
    description: "A free website of practical guides to self-reliance: growing food, finding water, making fire, first aid and more, in six languages.",
    image: "/icons/human-skills.webp",
    platforms: ["Website"],
    category: "web",
    url: "https://www.humanskillsguide.com/"
  },
  {
    id: 46,
    title: "Mesa de Portugal",
    description: "Portuguese home cooking: traditional recipes, air fryer versions of the classics, and the made-in-Portugal cookware to cook them.",
    image: "/icons/mesa-de-portugal.webp",
    platforms: ["Website"],
    category: "web",
    url: "https://www.mesadeportugal.com/"
  },
  {
    id: 30,
    title: "Portugal Lifestyle",
    description: "The official website for Portugal Lifestyle — learn European Portuguese, explore culture, food, and places.",
    image: "portugallifestylelogo.png",
    platforms: ["Website"],
    category: "web",
    url: "https://www.portugal-lifestyle.com/"
  },
  {
    id: 42,
    title: "Star Seekers",
    description: "The official Star Seekers website — two space shooters in one universe: Shard War and Star Seekers 2.",
    image: "/starseekerslogo.png",
    platforms: ["Website"],
    category: "web",
    url: "https://www.starseekersapp.com/"
  }
];

// Every app that has its own SEO landing page — flagship first.
export const appPages: App[] = allApps
  .filter((a) => Boolean(a.slug))
  .sort((a, b) => (a.slug === 'portugal-lifestyle-pro' ? -1 : b.slug === 'portugal-lifestyle-pro' ? 1 : 0));

export function getAppBySlug(slug: string): App | undefined {
  return allApps.find((a) => a.slug === slug);
}
