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
    title: "Aftermath: Breakup & Grief",
    description: "Something hurts right now, and you should not have to carry it alone. Aftermath gives you one small step a day through a breakup, grief, job loss or another hard chapter of life.",
    image: "/aftermath-logo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6796052485",
    slug: "aftermath-healing-companion",
    appCategory: "HealthApplication",
    tagline: "One small step a day, through the hard part",
    metaTitle: "Aftermath: A Breakup and Grief App, One Small Step a Day",
    metaDescription: "A gentle breakup and grief app: one small step a day, a mood check in, short readings and an SOS button for 2 AM. Educational support, not medical care.",
    longDescription: [
      "Right now, something hurts. A breakup. A job that ended. Someone you lost. Aftermath gives you one small step a day through the hard chapters of life. It is educational support, not medical advice, therapy or treatment.",
      "There are ten situations: breakup or divorce, job loss, the death of a loved one, rejection, friendship loss, life after service, pregnancy loss, family estrangement, caring for someone, or a new chapter. Pick yours and the app shapes itself around it, with a program of 30 to 90 days. Each day takes about a minute: check in from storm to sun, read a short piece and try one small step.",
      "A small plant grows with your check ins. Miss a day and it droops, but it never dies. After a death or a pregnancy loss, a daily candle takes its place, with quiet words and no pressure. When a night gets hard, the SOS button offers guided breathing, a sleep mode and your own past words. Helpline links are free in the app, with no subscription."
    ],
    features: [
      { title: "Shaped to your situation", text: "Ten situations, each with its own words and a program of 30 to 90 days." },
      { title: "One minute a day", text: "A check in from storm to sun, a short reading and one small step." },
      { title: "A plant that never dies", text: "It grows with your check ins and droops when you miss a day. For grief, a candle takes its place." },
      { title: "An SOS button for hard nights", text: "Guided breathing, a sleep mode and the words you wrote on better days." },
      { title: "Unsent letters", text: "Write the text instead of sending it, then keep it or let it go. After a breakup there is a no contact counter." },
      { title: "Private", text: "No account. Your journal is stored on your iPhone, and you can lock it with Face ID." }
    ],
    faqs: [
      { q: "What situations does Aftermath support?", a: "Breakup or divorce, job loss, the death of a loved one, rejection, friendship loss, life after service, pregnancy loss, family estrangement, caring for someone, or a new chapter." },
      { q: "How much time does it take each day?", a: "About one minute: a check in, a short reading and one small step." },
      { q: "Is Aftermath a replacement for therapy?", a: "No. It is educational support, not medical care, therapy or treatment. If you are struggling, please talk to a doctor, a mental health professional or a helpline. Helpline links are free inside the app." },
      { q: "What does it cost?", a: "It is free to download. Full access needs a weekly or yearly subscription, with the price shown before you pay. Helpline links stay free." }
    ],
    keywords: "breakup app, grief app, get over a breakup, no contact counter, heartbreak app, job loss support, unsent letters"
  },
  {
    id: 10,
    title: "Fasting & Diet: Aquafasty",
    description: "Turn your diet into a game you want to keep playing. Pick one of seven eating plans, finish small missions every day, log water with one tap and protect your streak.",
    image: "/drinklogo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6746637395",
    websiteUrl: "https://www.aquafasty.com/",
    slug: "aquafasty-diet-plan",
    metaTitle: "Aquafasty: Fasting Timer, Diet Plans and Water Tracker",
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
    metaTitle: "Baby Growth Tracker Pro: WHO Growth Chart and Vaccine App",
    metaDescription: "Plot your baby on real WHO growth charts, see every vaccine with its due date and track feeds, naps and milestones. Educational, not medical advice.",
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
    metaTitle: "Baby Games: Toddler Learning Games for Ages 1 to 4",
    metaDescription: "17 toddler learning games led by Bo the bear: animal sounds, first words, colours, shapes, numbers and letter tracing for ages 1 to 4. No ads, plays offline.",
    longDescription: [
      "Baby Games is a set of short, happy learning games for babies and toddlers aged 1 to 4, led by Bo, a friendly bear who talks to your child. Each day Bo picks a Play Time of 3 to 5 short games made for your child's age, then hands out a sticker for the sticker book, so screen time has a clear start and a clear end.",
      "Children learn 18 animals, most with their own sound, 21 first words (food, toys, vehicles and things at home), 8 colours and 8 shapes, numbers 1 to 10 and counting, and the alphabet with letter tracing. Older toddlers also meet days, months, seasons and clock hours.",
      "There are 17 games made for little hands: surprise eggs, peekaboo, tap and hear, picture cards that say the name out loud, find it, who makes this sound, balloon pop, memory pairs, shadow matching, feeding Bo, count and tap, sort by colour, what comes next, set the clock, a xylophone, colouring pages and tracing.",
      "Everything is built for toddlers: big buttons, no reading, no timers and no losing. Bo speaks English, Portuguese, Spanish, French, German and Italian. Parents get three age levels, a view of words learned and minutes played, and a parent area behind a grown up check."
    ],
    features: [
      { title: "Bo, a bear who talks to your child", text: "A friendly guide who asks, praises and helps, so your child does not need to read." },
      { title: "A daily Play Time for their age", text: "3 to 5 short games chosen for your child, ending with a sticker for the sticker book." },
      { title: "17 games for little hands", text: "Surprise eggs, peekaboo, balloon pop, memory, shadows, counting, a xylophone and more." },
      { title: "First words, colours and numbers", text: "18 animals, 21 first words, 8 colours, 8 shapes and numbers 1 to 10." },
      { title: "Letters, clocks and seasons", text: "Letter tracing, days, months and clock hours for older toddlers." },
      { title: "No ads, no tracking, offline", text: "The games work on planes, in the car and at grandma's, on iPhone and iPad." }
    ],
    faqs: [
      { q: "What age is Baby Games for?", a: "Babies and toddlers from 1 to 4 years old, with three age levels: 1 to 2, 2 to 3 and 3 to 4." },
      { q: "Are there learning games for a 1 year old?", a: "Yes. The 1 to 2 level uses the simplest games, such as peekaboo, tap and hear, surprise eggs and balloon pop." },
      { q: "Does my child need to read?", a: "No. Bo talks your child through every game, with big buttons and no timers or losing." },
      { q: "Are there ads?", a: "No. There are no ads and no tracking, and purchases sit behind a grown up check." },
      { q: "Does it work offline?", a: "Yes. The games work with no connection, so they are ready for planes, car journeys and waiting rooms." },
      { q: "What does it cost?", a: "It is free to download. Full access needs a subscription that you can cancel any time in your Apple Account settings." }
    ],
    keywords: "toddler learning games, educational games for toddlers, learning games for 1 year olds, learning games for 2 year olds, baby games, toddler games no ads, offline games for toddlers"
  },
  {
    id: 21,
    title: "Basketball Legends: Trivia",
    description: "Think you know basketball? Guess the player from three clues, then prove it in the trivia. Two quick modes, levels that get harder and Game Center leaderboards.",
    image: "basketballlegendslogo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6753718461",
    initials: "BL",
    initialsColor: "#F7931A",
    slug: "basketball-legends",
    metaTitle: "Basketball Legends: Basketball Trivia, Guess the Player",
    appCategory: "GameApplication",
    tagline: "Guess the player, then prove it in the trivia",
    metaDescription: "A basketball trivia game for iPhone: guess about 150 players from three clues, then answer 300+ timed questions. Plays offline, and there is no subscription.",
    longDescription: [
      "Basketball Legends has two quick quiz modes. In Guess Who Is you see a player's country, team and position, then tap letter tiles to spell the name before the 30 second timer runs out. In Trivia you answer questions on Olympic finals, MVP awards, championships, records and the history of the game.",
      "There are more than 300 questions, 20 seconds each, with a short explanation after every answer. About 150 names are waiting: legends and current stars, men and women, from more than 20 countries.",
      "There is no subscription. Each game costs one coin, new players start with 100 and collect a free bonus every day. The quiz plays offline, and only the leaderboards need a connection. It is an independent fan quiz, not affiliated with any league, team or player."
    ],
    features: [
      { title: "Guess Who Is", text: "Country, team and position. Spell the name in 30 seconds." },
      { title: "More than 300 questions", text: "Finals, MVP awards, records and history, with a short explanation each time." },
      { title: "About 150 players", text: "Legends and current stars, men and women, from more than 20 countries." },
      { title: "Coins, no subscription", text: "Start with 100 coins and collect a free bonus every day." },
      { title: "Plays offline", text: "Only the Game Center leaderboards need a connection." }
    ],
    faqs: [
      { q: "Is Basketball Legends free?", a: "It is free to download and there is no subscription. Each game costs one coin. You start with 100, get a free bonus every day and earn more by completing levels." },
      { q: "What kind of questions does it ask?", a: "Olympic finals, MVP awards, championships, records and the history of the game, plus a mode where you guess the player." },
      { q: "Does it work offline?", a: "Yes. The quiz plays offline. Leaderboards need a connection." }
    ],
    keywords: "basketball trivia game, nba quiz app, guess the basketball player, basketball knowledge quiz, nba trivia"
  },
  {
    id: 19,
    title: "Bible Quiz & Daily Verse",
    description: "A Bible verse every morning, and three games that help it stick. Read today's verse, keep it on your Home Screen, and play the Bible quiz when you have a few more minutes.",
    image: "biblelogo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6753075938",
    initials: "BTYF",
    initialsColor: "#4A6EDB",
    slug: "bible-test-your-faith",
    metaTitle: "Bible Quiz & Daily Verse App | Bible: Test Your Faith",
    appCategory: "LifestyleApplication",
    tagline: "A Bible verse every morning, and games that help it stick",
    metaDescription: "A free Bible verse every day with widgets and a daily reminder, plus a Bible quiz, a missing word game and a gentle Faith Test. Works offline, no ad banners.",
    longDescription: [
      "Open the app and today's verse is waiting. It costs nothing, and it can sit on your Home Screen or Lock Screen as a widget, with a daily reminder at the time you choose and a streak that counts the days you show up.",
      "When you have a few more minutes, there are three games. In the Bible Quiz you read a verse and pick who said or wrote it. In the Word Game one word is missing and you choose it before the clock runs out. The Faith Test asks ten questions at a time on belief, Bible knowledge, prayer and daily life, then gives you verses to read and a next step.",
      "It is calm by design: handwritten style text with a size setting, light and dark themes, and soft music you can turn off. Verses come from the World English Bible and are stored in the app, so they work with no signal."
    ],
    features: [
      { title: "A verse every morning", text: "From the World English Bible, with widgets for your Home Screen and Lock Screen." },
      { title: "Bible Quiz", text: "Read a verse, then pick who said or wrote it. A wrong answer still teaches you the right one." },
      { title: "Word Game", text: "Find the missing word before the clock runs out, and remember the verse tomorrow." },
      { title: "Faith Test", text: "Ten questions at a time, with a few thoughts on your answers and verses to read." },
      { title: "Easy to read", text: "A text size setting, and light and dark themes." },
      { title: "Works with no signal", text: "Verses and games are stored in the app. No account and no ad banners." }
    ],
    faqs: [
      { q: "Is it free?", a: "The daily verse, widgets, reminders and streaks are free. A subscription unlocks the three games, with the price shown before you subscribe." },
      { q: "Which Bible does it use?", a: "The World English Bible." },
      { q: "Is it suitable for new believers?", a: "Yes. The quiz shows you the right answer straight away, and the Faith Test ends with verses to read rather than a grade." },
      { q: "Does it work offline?", a: "Yes. Verses and games are stored in the app." }
    ],
    keywords: "bible quiz app, daily bible verse, bible verse widget, bible trivia, daily bible study"
  },
  {
    id: 27,
    title: "Cyclebuddy: Group Bike Rides",
    description: "Find group rides near you and stop riding alone. See rides on a map, join by pace and type, chat with the group and record every ride on iPhone or Apple Watch.",
    image: "cyclebuddylogo.png",
    platforms: ["iOS App"],
    category: "ios",
    url: "https://apps.apple.com/app/id6762289803",
    websiteUrl: "https://www.cycle-buddy.app/",
    slug: "cyclebuddy",
    metaTitle: "Cyclebuddy: The Cycling Buddy App for Group Bike Rides",
    appCategory: "SportsApplication",
    tagline: "Find group rides near you and stop riding alone",
    metaDescription: "Find a cycling buddy and group bike rides near you. Road, gravel, mountain or casual: see the pace, join the chat, plan the route and record the ride.",
    longDescription: [
      "Cyclebuddy helps you find people to ride with. The map shows rides posted around you, and Explore lists every upcoming ride by type: road, mountain, gravel, casual or race. Each one shows when it starts, its pace, where it leaves from and how many places are left. You can also post your own.",
      "Every ride has its own group chat, with quick replies for running late or a flat tyre, and you can see the group on the map during the ride. Block or report anyone, any time.",
      "Before you go, build a route and get a plan worked out from your height, weight and the climb: time, water, food, breaks and calories, with the weather and food stops on the way. On the road, record on iPhone or Apple Watch: distance, speed, climbing and the line you rode. Calorie and hydration figures are general estimates, not medical advice."
    ],
    features: [
      { title: "Find or post a ride", text: "Rides on a map and in a list, with the pace, start point and places left." },
      { title: "Ride together", text: "A group chat for every ride, and the group on the map while you ride." },
      { title: "Plan the ride", text: "Build a route and get time, water, food and breaks worked out for you." },
      { title: "Useful stops", text: "Cafes, bike shops and water stops around you." },
      { title: "Record every ride", text: "Distance, speed, climbing and your line, on iPhone or Apple Watch." },
      { title: "Free to use", text: "The map, all rides, chat and recording are free. Pro adds unlimited plans and longer trends." }
    ],
    faqs: [
      { q: "Is Cyclebuddy free?", a: "Yes. The map, all rides, chat, recording, 3 ride plans and 3 saved routes are free. Cyclebuddy Pro is an optional yearly subscription." },
      { q: "How do I find a cycling buddy near me?", a: "Open the map or Explore, pick a ride at your pace and join it. You can message the riders before you meet." },
      { q: "What types of cycling does it cover?", a: "Road, mountain, gravel, casual and race rides." },
      { q: "Does it work with Apple Watch?", a: "Yes. You can record a ride on iPhone or Apple Watch, with heart rate on the watch, and rides go to Apple Health." }
    ],
    keywords: "cycling buddy app, group bike rides near me, find cycling partner, group ride app, cycling route planner, bike ride tracker"
  },
  {
    id: 23,
    title: "Pickleball Near Me: DinkUp",
    description: "Find pickleball near you: courts, open games and players, all on one map. See who is at a court before you drive there, join an open game in one tap, and tell nearby players you are free.",
    image: "dinkuplogo.png",
    platforms: ["iOS App"],
    category: "ios",
    url: "https://apps.apple.com/app/id6760656546",
    slug: "dinkup",
    metaTitle: "DinkUp: Find Pickleball Near Me, Courts and Open Games",
    appCategory: "SportsApplication",
    tagline: "Find courts, open games and players near you",
    metaDescription: "Find pickleball near you: courts, open games and players on one map. Check in, join open play by skill level and message your crew. Free core features.",
    longDescription: [
      "DinkUp puts pickleball courts, open games and players on one map. You can see who is at a court before you drive there, join an open game in one tap, and tell nearby players that you are free to play. Finding courts, checking in, joining games and messaging are all free.",
      "Open a court for the details and directions, and filter by pickleball, tennis or padel. Browse open singles and doubles near you with the court, time, skill level and free spots. If nobody is there yet, check in first and nearby players will see you.",
      "Between games you can message players, join group chats and team up for doubles. Find tournaments nearby, register yourself or a team for free, and follow the bracket and scores live. Pro is for the people who organise: host games, create tournaments, start community groups and see the city leaderboard."
    ],
    features: [
      { title: "Find a court", text: "A map of pickleball, tennis and padel courts around you, with details and directions." },
      { title: "See who is playing", text: "Live check ins show who is at a court before you leave home." },
      { title: "Join open play", text: "Singles and doubles near you, with the time, skill level and free spots. Tap to join." },
      { title: "Find a partner and a crew", text: "Message players, join group chats and team up for doubles." },
      { title: "Tournaments", text: "Register for free, then follow the bracket and the scores live." },
      { title: "Track your game", text: "Log results, keep your match history and build your DinkUp Rank." }
    ],
    faqs: [
      { q: "Is DinkUp free?", a: "Finding courts, checking in, joining games and messaging are free. DinkUp Pro is an optional subscription for people who host games and run tournaments." },
      { q: "How do I find pickleball near me?", a: "Open the map. It shows courts around you, live check ins and open games with free spots, wherever you are." },
      { q: "Can I find players at my skill level?", a: "Yes. Every open game shows its skill level, so you can pick one that suits you." },
      { q: "Does it only cover pickleball?", a: "You can also filter the map for tennis and padel courts." }
    ],
    keywords: "pickleball near me, pickleball courts near me, find pickleball players, open play pickleball, pickleball app, pickleball tournaments"
  },
  {
    id: 4,
    title: "PDF Scanner & OCR: DocyScan",
    description: "Paper in, searchable PDF out in about four seconds. Pages are straightened, cleaned and read on your iPhone, so you can find any document later by a word written on it.",
    image: "/DocyScan.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6740208487",
    slug: "docyscan",
    appCategory: "BusinessApplication",
    tagline: "Scan it, find it by any word on it",
    metaTitle: "DocyScan: PDF Scanner App for iPhone with OCR",
    metaDescription: "Scan documents on iPhone into clean PDFs you can search by any word. Invoices, receipts, contracts and business cards. Text recognition stays on the device.",
    longDescription: [
      "DocyScan turns paper into clean PDFs you can search. Point your iPhone at a page and it finds the edges, straightens it and reads the words, so you can find it later by what it says. It is built for people who deal with paper all day: invoices, receipts, contracts, letters and business cards.",
      "Capture one page or a whole stack, or turn a photo into a scan. Choose Enhanced, Black and White, Grayscale or the original. Text recognition runs right after each scan and reads English, Spanish, French, German, Italian and Portuguese.",
      "Send a real PDF, not a photo, or merge a whole folder into one file. Scan a business card and save the name, company, email and phone to Contacts in one tap. Put a reminder on a contract or a renewal so the date does not slip.",
      "Scans and their text are stored on your iPhone, and text recognition runs on the device, so it works with no signal. There are no ads and there is no DocyScan account."
    ],
    features: [
      { title: "Point. Scan. Done.", text: "Finds the edges, straightens the page and cleans it up." },
      { title: "Find it by what's written on it", text: "Search by a name, an invoice number or an amount." },
      { title: "A real PDF, not a photo", text: "Export a searchable PDF that works in other PDF readers." },
      { title: "Filed from day one", text: "Folders for invoices, receipts, contracts and personal papers, or add your own." },
      { title: "Business cards to Contacts", text: "Name, company, email and phone, saved in one tap." },
      { title: "Your pages stay with you", text: "Scans are stored on your iPhone, with no account and no ads." }
    ],
    faqs: [
      { q: "How do I scan a document on iPhone with DocyScan?", a: "Point the camera at the page. DocyScan finds the edges, straightens the page and reads the words, and you share it as a PDF." },
      { q: "Can I search the text inside my scans?", a: "Yes. Text recognition runs after each scan, so you can find a document by a name, a number or an amount." },
      { q: "Are my documents uploaded anywhere?", a: "No. Scans and their text are stored on your iPhone, and text recognition runs on the device." },
      { q: "What does it cost?", a: "It is free to download. Full access needs a subscription or a one time purchase, with the price shown before you pay." }
    ],
    keywords: "pdf scanner app iphone, document scanner ocr, scan receipts to pdf, searchable pdf scanner, business card scanner, private document scanner"
  },
  {
    id: 33,
    title: "European Portuguese Quest",
    description: "Learn the Portuguese people really speak in Portugal, five minutes a day, by playing. Every day brings five quick word games built on more than 500 words and nearly 300 everyday sentences.",
    image: "/epq-logo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6797298776",
    slug: "european-portuguese-quest",
    appCategory: "EducationalApplication",
    metaTitle: "European Portuguese Quest: A 5 Minute Daily Word Game",
    tagline: "Learn European Portuguese in 5 minutes a day",
    metaDescription: "Five quick European Portuguese word games a day: match pairs, build sentences, unscramble letters. 500+ words, 100 badges, no account, plays without wifi.",
    longDescription: [
      "European Portuguese Quest turns practice into a five minute habit. Every day brings a new Daily Challenge: five quick word games that fit on a bus ride, built on more than 500 words and nearly 300 everyday sentences.",
      "There are six mini games. Match the pairs, guess the word from its clues, fill the gap in a sentence, unscramble the letters, pick the right picture, or build a whole sentence word by word. Three difficulty tiers bring harder words and decoy letters as you improve, across 17 everyday topics from food and family to the city and verbs.",
      "It works well next to Learn European Portuguese Pro: use the Quest for your quick daily practice, and Pro for full lessons, culture and guides to life in Portugal."
    ],
    features: [
      { title: "A 5 minute Daily Challenge", text: "Five quick games, new every day, with a streak to protect." },
      { title: "Six mini games", text: "Pairs, clues, gaps, scrambled letters, pictures and sentence building." },
      { title: "It grows with you", text: "Three difficulty tiers and six levels, from Beginner to Master." },
      { title: "100 badges to collect", text: "Earn XP and badges as the small daily steps add up." },
      { title: "Learn from your own language", text: "The app is in English, Spanish, French, German, Chinese, Japanese, Russian, Arabic and Hindi." },
      { title: "Plays without wifi", text: "No account needed, and once you are set up it works offline." }
    ],
    faqs: [
      { q: "Does it teach European or Brazilian Portuguese?", a: "European Portuguese: the words, spelling and sentences used in Portugal." },
      { q: "How long does a session take?", a: "About five minutes. Each day has one challenge made of five short games." },
      { q: "How is it different from Learn European Portuguese Pro?", a: "The Quest is quick daily game practice. Learn European Portuguese Pro has full lessons from A1 to C2, culture and guides to moving to Portugal." },
      { q: "What does it cost?", a: "It is free to download. Playing needs Premium: a weekly, monthly or yearly subscription, or a one time lifetime purchase, with the price on screen before you pay." }
    ],
    keywords: "european portuguese game, learn portuguese 5 minutes a day, portuguese daily challenge, portuguese word games, learn european portuguese app"
  },
  {
    id: 34,
    title: "Expats In Portugal: Portuguese",
    description: "A language game where you live the story. Walk through a sunny 3D Portuguese town, talk to the people you meet and learn real European Portuguese one conversation at a time.",
    image: "/expats-logo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6797305678",
    slug: "expats-in-portugal",
    metaTitle: "Expats In Portugal: Learn Portuguese in a Story Game",
    appCategory: "EducationalApplication",
    tagline: "Live the story. Learn the language.",
    metaDescription: "Walk a 3D Portuguese town, talk to 50 characters and learn 300+ real phrases across a 20 chapter story. First 4 chapters free, pay once, no subscription.",
    longDescription: [
      "You have just landed in Portugal and you do not speak a word. Your hotel is somewhere in town, the lady at the counter only speaks Portuguese, and your holiday tan is about to become a very real sunburn. Welcome to your new life.",
      "Expats In Portugal is one story in 20 chapters that follows your first months in the country. Arrive lost and find Maria, the hotel manager. Survive the pharmacy. Order your first bica, shop at the market, catch the last tram, meet the neighbours, and finish as someone the locals call \"já és de cá\", one of us now.",
      "Drag anywhere to walk and tap to talk. Every phrase shows its pronunciation written out, like oh LAH for olá. You pick one of three answers, a wrong one costs nothing, and every right answer opens a short lesson on the key word. There is no spoken audio, so you learn by reading."
    ],
    features: [
      { title: "One story, 20 chapters", text: "A single story about your first months in Portugal, from the airport to the neighbours." },
      { title: "10 places in 3D", text: "Walk the streets, the beach and the market, by day and by night." },
      { title: "About 50 characters", text: "From bakers to fado singers, each with something to teach you." },
      { title: "More than 300 useful phrases", text: "With the pronunciation written out and a short lesson on each key word." },
      { title: "Missions that make you talk", text: "Deliver a pastel de nata, find ten bottles of Port, help a neighbour find her cat." },
      { title: "Pay once", text: "The first 4 chapters are free. One purchase unlocks the rest, with no subscription." }
    ],
    faqs: [
      { q: "What does Expats In Portugal cost?", a: "The first 4 chapters are free. One purchase unlocks the other 16 chapters and the map of Portugal for good. There is no subscription." },
      { q: "What kind of game is it?", a: "A story game in 3D. You walk around a Portuguese town, talk to people and learn European Portuguese from the conversations." },
      { q: "Does it have spoken audio?", a: "No. Every phrase shows its pronunciation written out, so you learn by reading." },
      { q: "Is it good for people moving to Portugal?", a: "Yes. The story follows a new arrival, so the phrases are the ones you need at the hotel, the pharmacy, the café and the market." },
      { q: "Can I play offline?", a: "Yes. You can play without internet and without an account." }
    ],
    keywords: "portuguese learning game, expat portugal app, story language game, learn portuguese game ios, european portuguese for expats"
  },
  {
    id: 25,
    title: "Fasting and Walking: Tracker",
    description: "Time your fast and reach your daily step goal in one calm tracker. Start the timer with one tap, see what each stage of a fast means, and let your steps come in from Apple Health.",
    image: "fastingwalkinglogo.png",
    platforms: ["iOS App"],
    category: "ios",
    url: "https://apps.apple.com/app/id6755205850",
    slug: "fasting-and-walking",
    metaTitle: "Fasting and Walking: Fasting Timer and Step Tracker",
    appCategory: "HealthApplication",
    tagline: "Your fast and your steps, in one calm tracker",
    metaDescription: "An intermittent fasting timer and step tracker in one: 14:10, 16:8, 18:6 and 20:4 plans, water, weight and streaks. Educational, not medical advice.",
    longDescription: [
      "Fasting and Walking puts two daily habits in one calm place. Pick a plan, start the timer with one tap and see what each stage of a fast means, while your steps come in from Apple Health. It is educational, not medical advice, and no weight loss result is promised.",
      "The timer covers 14:10, 16:8, 18:6 and 20:4, plus one meal a day and longer fasts, always with a safety warning first. A live ring shows your time, your target and your current stage, and you can edit the start time if you forget to tap.",
      "On the walking side there is a daily step goal, a step ring, a seven day chart, your average and your best day, with a gentle nudge when a short walk would get you there. You can also count water, log your weight and follow your own goal line. There is no account and there are no ads."
    ],
    features: [
      { title: "A fasting timer that explains itself", text: "14:10, 16:8, 18:6, 20:4 and longer, with a live ring and what each stage means." },
      { title: "Daily step goal", text: "Steps from Apple Health, a seven day chart and a nudge when you are close." },
      { title: "Water and weight", text: "Count glasses and follow your weight against your own goal line, in kg or lb." },
      { title: "Streaks and history", text: "11 achievements, total hours fasted and your full history, with CSV export." },
      { title: "Plain answers, with sources", text: "Coffee, electrolytes and breaking a fast, with the medical sources behind them." },
      { title: "Private", text: "No account and no ads. What you track is stored on your iPhone." }
    ],
    faqs: [
      { q: "Which fasting schedules does it support?", a: "14:10, 16:8, 18:6 and 20:4, plus one meal a day and longer fasts. Longer fasts always show a safety warning first." },
      { q: "Who should not fast?", a: "Talk to a healthcare professional before fasting, above all if you are pregnant or breastfeeding, under 18, have diabetes, a heart condition or a history of eating disorders, or take medication." },
      { q: "Does it count my steps?", a: "Yes. Steps come from Apple Health, and you set the daily goal." },
      { q: "What does it cost?", a: "It is free to download. After setup the app needs a plan: weekly, monthly or yearly, or a one time lifetime purchase." }
    ],
    keywords: "fasting timer app, intermittent fasting tracker, 16:8 fasting app, step tracker, walking app"
  },
  {
    id: 36,
    title: "Kids Science Explorer: Games",
    description: "Real science for curious kids aged 4 to 12, learned by touching. 18 worlds, 47 scenes to play with, 16 games and 15 experiments for home. No ads, and no wifi needed.",
    image: "/kids-science-logo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6804652763",
    slug: "kids-science-explorer",
    appCategory: "EducationalApplication",
    tagline: "Dig up a dinosaur, pump a heart, build a planet",
    metaTitle: "Kids Science Explorer: A Science App for Kids 4 to 12",
    metaDescription: "A science app for kids aged 4 to 12: dig up a T. rex, erupt a volcano, build a planet. 18 worlds, 16 games, 15 home experiments. No ads, works offline.",
    longDescription: [
      "Kids Science Explorer teaches real science by touch. Brush away the sand, find the bones, build the skeleton and wake up your own T. rex, then paint it any colour. Every dinosaur your child finds moves into Dino Valley.",
      "There are 18 worlds: dinosaurs, animals, the ocean, space, the human body, Earth, weather, maths and more. Every world starts with scenes to touch, 47 in all. Pump a beating heart, make a volcano erupt, join the stars, turn gears, grow a crystal. A child who cannot read yet can still explore.",
      "Wild World has 44 animals in 7 homes, from the savanna to the deep sea, and you can switch day to night to see who wakes up. Sixteen games teach something true, and 15 experiments start on screen and then move to your kitchen table with a grown up.",
      "It grows with your child, with three levels for ages 4 to 6, 7 to 9 and 10 to 12, and nine languages. Everything works offline, with no ads, no chat, no account and no tracking."
    ],
    features: [
      { title: "Dig up your own dinosaur", text: "Brush away the sand, build the skeleton, wake up a T. rex and paint it any colour.", shot: 0 },
      { title: "18 worlds to touch", text: "Dinosaurs, animals, the ocean, space, the human body, weather, maths and more, with 47 scenes.", shot: 1 },
      { title: "See how things work", text: "Pump a beating heart, make a volcano erupt, turn gears and grow a crystal.", shot: 2 },
      { title: "Animals in their real homes", text: "44 animals in 7 habitats. Switch day to night and see who wakes up.", shot: 4 },
      { title: "Build your own planet", text: "Put the planets in orbit, then find out if yours is too hot, too cold or right for life.", shot: 5 },
      { title: "15 experiments for home", text: "Try each one with a finger first, then do it for real with a grown up.", shot: 7 },
      { title: "16 games that teach", text: "Ocean Chase, Science Battle, Number Rush, Shape Builder and more.", shot: 8 }
    ],
    faqs: [
      { q: "What age is Kids Science Explorer for?", a: "Ages 4 to 12, with three levels: 4 to 6, 7 to 9 and 10 to 12." },
      { q: "Does my child need to be able to read?", a: "No. The scenes work by touch, so a child who cannot read yet can still explore." },
      { q: "Does it work without internet?", a: "Yes. Everything works offline, which helps in the car, on a plane or in a waiting room." },
      { q: "Is it safe for children?", a: "There are no ads, no chat, no account and no tracking. Purchases, links and Game Center sit behind a parental gate." },
      { q: "What does it cost?", a: "It is free to download. Full access comes with a monthly or yearly subscription, or a one time lifetime purchase." }
    ],
    keywords: "science app for kids, science games for kids, dinosaur games for kids, space app for kids, human body for kids, offline learning app for children"
  },
  {
    id: 37,
    title: "Quit Habits: Kintsugi Unbroken",
    description: "A quit tracker that never punishes a bad day. Every daily check in fuses one piece of a broken vessel with gold. If you slip, the gold you placed stays.",
    image: "/kintsugi-logo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6796292169",
    slug: "kintsugi-unbroken",
    appCategory: "HealthApplication",
    tagline: "The cracks are where the gold goes",
    metaTitle: "Kintsugi Unbroken: A Quit Habits App Without the Shame",
    metaDescription: "A quit tracker inspired by kintsugi: each day fuses a broken vessel with gold, and a slip never erases it. Educational support, not medical treatment.",
    longDescription: [
      "Most quit apps give you a number that climbs, then a red screen when it falls to zero. So you delete the app and disappear. Kintsugi Unbroken is built on the opposite idea.",
      "In Japan, broken pottery is repaired with gold, and the cracks become its most beautiful part. That is kintsugi. You start with a vessel in pieces, and each daily check in fuses one fragment with a seam of gold. When it is whole it moves to your gallery and a new one begins. If you slip, the gold you placed stays. The newest seam rests in bronze until your next check in, your streak restarts, and your lifetime days and urges survived are never erased.",
      "It adapts to what you are leaving behind: alcohol, gambling, smoking and vaping, substances, 18+ content, social media, lying, adrenaline and risk, or something you name yourself. You can pick more than one. Stopping alcohol or some drugs suddenly can be dangerous, so talk to a doctor first. The crisis resources screen is always free."
    ],
    features: [
      { title: "A vessel that rebuilds in gold", text: "Each daily check in fuses one fragment. When it is whole, a new one begins." },
      { title: "A slip never shatters it", text: "The gold already placed stays, and your lifetime days are never erased." },
      { title: "One app, any habit", text: "Alcohol, gambling, smoking, social media and more, or something you name yourself." },
      { title: "A panic button for urges", text: "Guided breathing, the photo you chose, the commitment you signed and steps made for that urge." },
      { title: "18 playbooks for hard moments", text: "Plus a written reflection each day, a calendar and your strongest triggers." },
      { title: "Private", text: "Check ins, journal, photo and signature are stored on your iPhone. No account needed." }
    ],
    faqs: [
      { q: "What habits does it work for?", a: "Alcohol, gambling, smoking and vaping, substances, 18+ content, social media, lying, adrenaline and risk, or anything you name yourself. You can track more than one." },
      { q: "What happens if I slip?", a: "The gold you placed stays. The newest seam rests in bronze until your next check in. Your streak restarts, but your lifetime days and urges survived are never erased." },
      { q: "Is this treatment?", a: "No. It is educational, not medical advice, and it cannot promise recovery. Stopping alcohol or some drugs suddenly can be dangerous, so talk to a doctor first." },
      { q: "Is my data private?", a: "Yes. Your check ins, journal, photo and signature are stored on your iPhone, and no account is needed." },
      { q: "What does it cost?", a: "It is free to download. Full access needs a weekly or yearly subscription, with the price shown before you buy. The crisis resources screen is always free." }
    ],
    keywords: "quit drinking app, gambling recovery app, quit smoking app, sobriety tracker, addiction recovery app, urge tracker, quit porn app"
  },
  {
    id: 45,
    title: "Learn Spanish with Lola",
    description: "Learn the Spanish people speak in Spain, and understand the country behind it: over 1,000 words with phonetics, 50 verbs in three tenses, 30 slang expressions and all 17 regions.",
    image: "/icons/learn-spanish-with-lola.webp",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6802579473",
    slug: "learn-spanish-with-lola",
    appCategory: "EducationalApplication",
    tagline: "Learn the Spanish they speak in Spain",
    metaTitle: "Learn Spanish with Lola: A Spanish App for Spain",
    metaDescription: "Learn the Spanish spoken in Spain: 1,000+ words with phonetics, 50 verbs in three tenses, slang, 10 games and all 17 regions. No account, works without wifi.",
    longDescription: [
      "Learn Spanish with Lola teaches the Spanish people speak in Spain, and the country behind it. Most apps default to Latin American Spanish. Lola is built around the pronunciation, vocabulary and everyday habits of Spain.",
      "There are over 1,000 words and phrases in 12 themed units, each with phonetics and an example sentence, 50 verbs in three tenses, and 30 slang expressions from Spain. Conversations are set where you will need them: a restaurant, a taxi, a hotel and a shop. Tap any word to hear it in a voice from Spain. The audio is Apple text to speech, not recordings.",
      "Practice adapts to you. A daily task of three words brings weak words back first, ten games go from word matching to sentence building, and a pronunciation test listens and gives you a score. You can use the app in English, Portuguese, German, French, Italian, Russian, Ukrainian, Chinese, Japanese or Hindi.",
      "The other half is Spain itself: all 17 regions with their cities, food, history and landmarks, plus almost 100 culture notes on fiestas, flamenco, tapas, art, football and daily life."
    ],
    features: [
      { title: "The Spanish of Spain", text: "Over 1,000 words and phrases with phonetics, example sentences and a voice from Spain." },
      { title: "50 verbs, three tenses", text: "The essential verbs in present, past and future." },
      { title: "Slang and real conversations", text: "30 expressions from Spain, and dialogues set in restaurants, taxis, hotels and shops." },
      { title: "10 games and a pronunciation test", text: "From word matching to sentence building, plus a test that listens and scores you." },
      { title: "All 17 regions of Spain", text: "Cities, food, history and landmarks, with almost 100 culture notes." },
      { title: "Learn in your own language", text: "The app speaks ten languages, from English and Portuguese to Japanese and Hindi." }
    ],
    faqs: [
      { q: "Does Lola teach Spanish from Spain or Latin America?", a: "Spain. The pronunciation, vocabulary and slang are the ones you will hear in Madrid, Málaga or Bilbao." },
      { q: "What does it cost?", a: "It is free to download. Using the app needs a weekly or yearly subscription, with the price shown before you pay, and you can cancel any time." },
      { q: "Can I use it if English isn't my first language?", a: "Yes. The whole app can be used in English, Portuguese, German, French, Italian, Russian, Ukrainian, Chinese, Japanese or Hindi." },
      { q: "Does it work offline?", a: "Lessons, games and the culture guide work without wifi. The pronunciation test may need a connection." }
    ],
    keywords: "learn spanish from spain, castilian spanish app, spanish for spain travel, learn spanish app iphone, spanish culture app, spanish verbs app"
  },
  {
    id: 1,
    title: "Mega Converter: Unit, Currency",
    description: "Every converter a professional reaches for, in one app: 36 categories, 198 units, live exchange rates and 15 specialist specialist tools. No ads, works offline.",
    image: "/lovable-uploads/579945c0-96f2-4360-a099-7f302844ec77.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6738279962",
    slug: "megaconverter",
    appCategory: "UtilitiesApplication",
    tagline: "Every unit, one app, no ads",
    metaTitle: "Mega Converter: Unit and Currency Converter App, No Ads",
    metaDescription: "Units, currency, sizes and kitchen measures in one converter app: 36 categories, 198 units, 30 currencies and 15 pro tools. No ads, and it works offline.",
    longDescription: [
      "Mega Converter puts every converter a professional reaches for in one app: 36 categories, 198 units and 15 specialist tools that ordinary converter apps skip. It is built for people who convert for a living — trades, engineers, designers, video editors, developers and cooks — and there is not a single ad in it.",
      "The basics are all there: length, weight, temperature, volume, area, speed and time, plus pressure, torque, power, force, energy, density, flow and fuel economy. Live exchange rates cover 30 currencies and are cached, so they keep working offline.",
      "Then come the tools other apps leave out: AWG wire sizes against millimetres for the job site, SMPTE timecode at every frame rate with drop frame handled correctly, cups to grams for 25 real ingredients with oven temperatures, time zones compared city by city, colours across HEX, RGB, HSL and CMYK with contrast checks, and binary, octal, decimal and hex with a 32-bit view.",
      "Conversion factors follow SI and NIST definitions, exact where an exact definition exists, and every tool works with no signal. Each result shares as a clean text summary with the working and the source. Browsing the catalogue is free, and converting needs a Pro subscription, monthly or yearly."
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
      { q: "What does Mega Converter cost?", a: "It is free to download, and browsing the catalog is free. Converting needs a Pro subscription, monthly or yearly, that you can cancel any time." },
      { q: "Does it work offline?", a: "Yes. Currency rates update online and are saved on your phone, and the app always shows how old they are." },
      { q: "How accurate are the conversions?", a: "Conversion factors follow SI and NIST definitions." },
      { q: "Are there ads?", a: "No. There are no ads in the app." }
    ],
    keywords: "unit converter app iphone, currency converter offline, awg wire size converter, smpte timecode calculator, cups to grams converter, hex to cmyk converter"
  },
  {
    id: 22,
    title: "Learn Portuguese: Portugal",
    description: "Speak the Portuguese people really use in Portugal, and get to know the country while you learn. Daily journeys, grammar from A1 to A2, 106 verbs, scripted conversations and a guide to every district.",
    image: "portugallifestylelogo.png",
    platforms: ["iOS App"],
    category: "ios",
    url: "https://apps.apple.com/app/id6755307562",
    initials: "PL",
    initialsColor: "#006699",
    slug: "portugal-lifestyle-learn-it",
    metaTitle: "Learn Portuguese: Portugal | A Year of Daily Lessons",
    appCategory: "EducationalApplication",
    tagline: "One short Portuguese lesson a day, for a year",
    metaDescription: "365 short daily lessons in the Portuguese of Portugal, with 1,000 flashcards, 106 verbs, 20 conversations, a pronunciation score and a guide to every district.",
    longDescription: [
      "Learn Portuguese: Portugal is made for travellers, people moving to Portugal and anyone with Portuguese family roots. You start with your first words and build up one day at a time, with 365 Daily Journeys and a streak to keep you going.",
      "A Grammar Path of 20 short lessons takes you from A1 to A2, each with a quiz. Around it sit 1,000 flashcard words with example sentences, 106 verbs across 6 tenses, phrases for the café, travel and real slang, and 20 scripted conversations where you tap, type or speak your reply.",
      "Then you explore. Tap through an interactive map of the districts, the Azores and Madeira, and read 198 stories about history, food, wine, festivals and the Age of Discovery. Lessons, games and voice are stored on your phone, so a weak signal will not stop you."
    ],
    features: [
      { title: "365 Daily Journeys", text: "One short lesson a day, with a streak to keep you going." },
      { title: "Grammar Path from A1 to A2", text: "20 short lessons, each with a quiz, plus 106 verbs across 6 tenses." },
      { title: "Speak and get a score", text: "Practise 1,000 sentences aloud, train your ear and master 11 difficult sounds such as ão, lh and nh." },
      { title: "20 real life conversations", text: "Tap, type or speak your reply in scripted scenes you will meet in Portugal." },
      { title: "12 games", text: "Word match, fill in the blanks, sentence builder, spot the fake, slang and a Portugal quiz." },
      { title: "Every district on a map", text: "Explore the mainland, the Azores and Madeira, with 198 stories to read." }
    ],
    faqs: [
      { q: "Does it teach European or Brazilian Portuguese?", a: "European Portuguese, with a European Portuguese voice for words and phrases." },
      { q: "How is it different from Learn European Portuguese Pro?", a: "This app is built around one short lesson a day, up to A2, and exploring the country. Learn European Portuguese Pro goes from A1 to C2 and adds 40 guides to visas and life in Portugal." },
      { q: "Does it work offline?", a: "Yes. Lessons, games and voice are stored on your phone." },
      { q: "What does it cost?", a: "It is free to download. Full access needs a subscription or a one time purchase, and the app shows every option and its price before you pay." }
    ],
    keywords: "learn portuguese portugal, portuguese for travellers, portuguese lessons daily, portuguese verbs app, portuguese flashcards"
  },
  {
    id: 24,
    title: "Learn European Portuguese Pro",
    description: "Learn the Portuguese people actually speak in Portugal, not Brazil. Short daily lessons from A1 to C2, a real European Portuguese voice, 22 games and 40 guides to visas, AIMA and everyday life. By Portugal Lifestyle, on iPhone and Android.",
    image: "/plp-pro-logo.png",
    platforms: ["iOS App", "Android App"],
    category: "ios",
    url: "https://apps.apple.com/app/id6757080577",
    androidUrl: "https://play.google.com/store/apps/details?id=com.pgappstudios.portugal_lifestyle_pro&pcampaignid=web_share",
    initials: "PL",
    initialsColor: "#006699",
    slug: "portugal-lifestyle-pro",
    appCategory: "EducationalApplication",
    metaTitle: "Learn European Portuguese App | Portugal Lifestyle Pro",
    tagline: "Speak Portuguese like you live here",
    metaDescription: "Learn European Portuguese, not Brazilian: daily lessons from A1 to C2, real Portugal pronunciation, 22 games and 40 AIMA and visa guides. iPhone and Android.",
    longDescription: [
      "Learn European Portuguese Pro, by Portugal Lifestyle, teaches the Portuguese spoken in Portugal: the pronunciation, the slang, the food words and the phrases you need at the café, the market and the doctor. It is built for Americans, Brits, Canadians and Australians who are moving to Portugal, retiring there or already living there.",
      "Structured lessons run from your first words at A1 up to C2. You hear every word in a European Portuguese voice, learn 1,000 essential words with flashcards, and practise with 22 games, from word search to verbs and slang. A short daily plan is made for your level, and the tricky sounds (lh, nh, ch and ss) get their own practice.",
      "The other half of the app is life in Portugal. Forty AIMA guides explain D7, D8, NIF, NISS, renewals and citizenship in plain English, next to help with housing, healthcare, banks and taxes. Two hundred stories cover fado, food, festivals and history, and every region has its own page, from Porto and the Douro to the Algarve and the islands."
    ],
    features: [
      { title: "European Portuguese, start to finish", text: "Lessons, voice and spelling all come from Portugal, so what you learn is what you will hear in Lisbon, Porto and Faro." },
      { title: "Lessons from A1 to C2", text: "A clear path from your first words to fluency, with a short daily plan made for your level." },
      { title: "22 games that make words stick", text: "Word search, word match, verbs, slang and more, plus flashcards for 1,000 essential words." },
      { title: "The sounds English speakers miss", text: "Focused practice for lh, nh, ch and ss, and for the accents that change a word." },
      { title: "40 AIMA and visa guides", text: "D7, D8, NIF, NISS, renewals and citizenship, explained step by step in plain English." },
      { title: "200 stories about Portugal", text: "Fado, food, festivals and history, so you understand the country as well as the grammar." }
    ],
    faqs: [
      { q: "Does it teach European or Brazilian Portuguese?", a: "European Portuguese, the language spoken in Portugal. The voice, the vocabulary and the spelling are all from Portugal." },
      { q: "Does Duolingo teach European Portuguese?", a: "Duolingo's Portuguese course is Brazilian. If you are moving to Portugal, you need a course built around the European accent and vocabulary, which is what this app teaches." },
      { q: "Is it available on Android?", a: "Yes. It is on the App Store for iPhone and on Google Play for Android." },
      { q: "Will it help with the A2 citizenship exam?", a: "It builds the listening, reading and speaking you need for the CIPLE A2 exam. It is a learning app, not official exam material." },
      { q: "Is it good for complete beginners?", a: "Yes. The first lessons start with greetings and essential words, and the daily plan adapts to your level." },
      { q: "What does it cost?", a: "It is free to download and starts with a 7 day free trial. After that it needs a subscription, which you can cancel any time." }
    ],
    keywords: "learn european portuguese, european portuguese app, portugal lifestyle pro, learn portuguese from portugal, portuguese for expats, aima, d7 visa, a2 ciple",
    rating: { value: 4.78, count: 9, source: "App Store (US)" }
  },
  {
    id: 20,
    title: "Soccer Legends: Trivia Quiz",
    description: "A football quiz with two ways to play: guess the player from three clues, or race the clock in trivia.",
    image: "soccerlegendslogo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6753688926",
    initials: "SL",
    initialsColor: "#1EB53A",
    slug: "soccer-legends",
    metaTitle: "Soccer Legends: Football Trivia Quiz, Guess the Player",
    appCategory: "GameApplication",
    tagline: "Guess the player from three clues",
    metaDescription: "A football trivia quiz for iPhone: guess the player from three clues or answer 250 timed questions on the World Cup, clubs and records. No subscription.",
    longDescription: [
      "Soccer Legends is a football quiz with two ways to play. In Guess Who Is you see a player's country, club and position, then tap letter tiles to spell the name before the 30 second timer runs out. In Trivia you race through about 250 questions on the World Cup, great players, top awards, club competitions, records and football history.",
      "You get 20 seconds per question, bonus points for the time left and a short explanation after every answer. Each level adds more, and Game Center leaderboards show where you stand.",
      "There is no subscription. Each game costs one coin, new players start with 100, a free bonus waits every day and completing levels earns more. It plays in English, Spanish, Portuguese, French, German, Italian, Dutch and Turkish. Soccer Legends is an independent fan quiz, not linked to any league, club or player."
    ],
    features: [
      { title: "Guess Who Is", text: "Country, club and position. Spell the name before the clock runs out." },
      { title: "Timed trivia", text: "About 250 questions, 20 seconds each, with a short explanation after every answer." },
      { title: "Levels and leaderboards", text: "Harder rounds as you climb, and Game Center rankings." },
      { title: "Coins, no subscription", text: "Start with 100 coins and collect a free bonus every day." },
      { title: "Eight languages", text: "English, Spanish, Portuguese, French, German, Italian, Dutch and Turkish." }
    ],
    faqs: [
      { q: "Is Soccer Legends free?", a: "It is free to download and there is no subscription. Each game costs one coin. You start with 100, get a free bonus every day and earn more by completing levels. Extra coins are an optional purchase." },
      { q: "What does it quiz you on?", a: "The World Cup, great players, top awards, club competitions, records and football history." },
      { q: "How does Guess Who Is work?", a: "You see a player's country, club and position, and you spell the name with letter tiles in 30 seconds." }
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
    metaTitle: "Star Seekers 4: Scar Road | Vehicle Shooter for iPhone",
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
    metaTitle: "Star Seekers 3: Hollowfall | Twin-Stick Shooter for iPhone",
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
    metaTitle: "Star Seekers 2: Offline Space Shooter Game, No Ads",
    metaDescription: "A top-down space shooter with 100 levels, a boss at the end of every one and 12 ships to unlock. Levels 1 to 20 are free, with no ads and no energy timers.",
    longDescription: [
      "Star Seekers 2 is a top-down arcade space shooter built for people who grew up on the genre. You pilot a starfighter against waves of alien attackers, dodging fire and returning it, through 100 levels with a boss waiting at the end of every one. Enemy patterns evolve as you climb, so the difficulty comes from what the game asks of you, not from a timer or an energy meter.",
      "Every run earns resources. Spend them on your guns, lasers and ship systems, or save toward unlocking a stronger starfighter with its own power and durability profile. Choosing the right ship for the mission ahead matters as much as your reflexes once the later galaxies start throwing real firepower at you.",
      "The game sits inside the wider Star Seekers universe — the Shroud Reaches, the shattered Beacon, and the factions circling what's left of it. Star Seekers 2 is the campaign twenty years after the Shard War, a hunt for five beacon shards before the Hollow wakes up and starts eating stars again.",
      "Levels 1 to 20 are free, and one payment unlocks levels 21 to 100 for good. There are no ads and no energy timers, credits are earned by playing and never sold, and it plays offline."
    ],
    features: [
      { title: "100 levels, 100 bosses", text: "A boss waits at the end of every level, with enemy patterns that evolve as you climb." },
      { title: "Unlock and upgrade starfighters", text: "Earn resources from every run to improve guns, lasers and ship systems, or unlock a tougher ship." },
      { title: "Fast top-down combat", text: "Smooth, responsive controls built for classic arcade shooter reflexes." },
      { title: "No ads, ever", text: "Nothing interrupts a run, and there are no energy timers." },
      { title: "Plays offline", text: "No connection needed, so it works on a plane, a train or anywhere with no signal." },
      { title: "Part of a bigger universe", text: "Set in the Shroud Reaches twenty years after the Shard War, hunting five beacon shards before the Hollow wakes." }
    ],
    faqs: [
      { q: "Is Star Seekers 2 free?", a: "Levels 1 to 20 are free. One payment, the Full Campaign, unlocks levels 21 to 100 forever. There are no ads." },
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
    metaTitle: "Star Seekers: Shard War | One Thumb Fleet Space Shooter",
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
    metaTitle: "TideHook: Offline Fishing Tides App with Bite Times",
    metaDescription: "Fishing tide times, solunar bite windows, bait for 85 species and 1,339 spots, all worked out on your iPhone with no signal. Not for navigation.",
    longDescription: [
      "TideHook tells you when the fish bite, anywhere in the world, without a bar of signal. Tide times, solunar feeding periods and the right bait for 85 species are all computed on your phone, so the app still works at the end of a track on a headland where nothing else does.",
      "The tides are the real thing. Every prediction is a harmonic calculation from 3,996 stations — the same maths behind the official tide tables, not a rough interpolation — and the engine has been checked at Boston against NOAA's published predictions, where it matches to about 1.7 cm. You get the full curve for today and the week ahead, with the state of the tide described the way anglers actually say it: mid flood, top of the tide.",
      "On top of that sit the things that decide whether a session is worth the drive. Solunar bite windows from the sun and moon show you the best two hours before you commit. A bait and rig guide for 85 species is written for real fishing — live nipper, peeler crab, ragworm, poddy mullet — with the rig and the tide state each fish wants. A map of 1,339 marks across 166 countries lets you filter by target species, see which spots have the right tide right now, and scrub forward through the next 24 hours to plan. Long press anywhere on the map for tides at a spot no app knows about.",
      "The catch log closes the loop: it records tide, moon and coefficient with every fish, then tells you the conditions you personally catch in — your best tide state, your best time of day, your most productive bait, from your own data. Home screen widgets, tide alerts and 27 languages are included. Only the map tiles need a connection. TideHook is a fishing tool, not a navigation aid."
    ],
    features: [
      { title: "Real harmonic tide predictions", text: "3,996 stations computed on device with the same maths as the official tables, checked at Boston against NOAA to about 1.7 cm." },
      { title: "Solunar bite windows", text: "Sun and moon feeding periods show you the best two hour window before you commit to the drive." },
      { title: "Bait and rigs for 85 species", text: "Live nipper, peeler crab, ragworm, poddy mullet — with the rig and the tide state that suits each fish." },
      { title: "1,339 marks in 166 countries", text: "Filter by target species, see which spots have the right tide now, and scrub forward through the next 24 hours." },
      { title: "A catch log that teaches you", text: "Logs tide, moon and coefficient with every fish, then shows the conditions you actually catch in." },
      { title: "Works with no signal", text: "Tide engine, sun and moon maths, species guide and marks all live on your phone. Only map tiles need a connection." }
    ],
    faqs: [
      { q: "Does TideHook work offline?", a: "Yes, and that's the point. The tide engine, solunar maths, species guide and fishing marks are all computed on your phone. Only the map tiles need a connection." },
      { q: "What does TideHook cost?", a: "It's free to download. Using it needs a monthly or yearly subscription, or a single payment for the lifetime unlock. Prices are shown in the app before you buy." },
      { q: "How accurate are the tide times?", a: "They're real harmonic predictions from 3,996 stations, the same method the official tide tables use. The engine has been checked at Boston against NOAA's published predictions, where it matches to about 1.7 cm." },
      { q: "Can I add a spot that isn't in the app?", a: "Yes. Long press anywhere on the map and TideHook computes the tides for that point, so marks no app knows about still work." },
      { q: "Can I use TideHook for navigation?", a: "No. It's a fishing planning tool, not a navigation aid — never use it for passage planning or safety at sea." },
      { q: "Are there ads or do I need an account?", a: "Neither. No ads and no account, ever." }
    ],
    keywords: "fishing tide app, offline tide times, solunar calculator, best time to fish, tide chart app, fishing bait guide, fishing spots map, harmonic tide prediction"
  },
  {
    id: 17,
    title: "Voice to Caption: AI Writer",
    description: "Talk for ten seconds and get a post, message or email you can send. Hold the button, speak, pick where it is going, then copy it. No typing needed.",
    image: "voicelogo.png",
    platforms: ["iOS App"],
    category: 'ios',
    url: "https://apps.apple.com/app/id6751542069",
    initials: "VC",
    initialsColor: "#9C4FE8",
    slug: "voice-to-caption",
    metaTitle: "Voice to Caption: An AI Caption Writer You Talk To",
    appCategory: "ProductivityApplication",
    tagline: "Talk for ten seconds, get a post you can send",
    metaDescription: "Speak and get captions with hashtags, messages, emails and product listings, shaped for 18 destinations in 40 languages. AI writing from your own voice.",
    longDescription: [
      "Voice to Caption turns what you say into finished writing. Hold the button, speak, pick where it is going, then copy it. It writes social captions with hashtags, messages that sound like you, emails with a subject line, video titles and product listings.",
      "It can also write in a language you did not speak. Talk in Spanish and post in English, or describe a product in Hindi and list it in German. One tap translates the result back, so you know what you are about to publish. There are 40 languages, with European and Brazilian Portuguese as separate options.",
      "Pick a tone, edit any word or ask for a new version with one tap. There is no account. To do the writing, your recording and text are sent through our server to OpenAI, an outside AI service. We do not keep your audio."
    ],
    features: [
      { title: "Speak, then copy", text: "Hold the button, talk for ten seconds and get finished writing." },
      { title: "18 destinations", text: "Social networks, chat apps, email and product listings, each with the right shape." },
      { title: "40 languages", text: "Speak one language and publish in another, then check it with one tap." },
      { title: "Hashtags included", text: "Captions come with hashtags that fit the post." },
      { title: "Your tone", text: "Funny, professional, story, friendly and more, with a new version one tap away." },
      { title: "Saved on your phone", text: "Everything you make is kept, with favourites on top." }
    ],
    faqs: [
      { q: "What does it cost?", a: "It is free to download. Using the app needs a weekly or yearly subscription that you can cancel any time." },
      { q: "Which platforms does it write for?", a: "18 destinations, from social networks and chat apps to email and product listings." },
      { q: "Where does my recording go?", a: "It is sent through our server to OpenAI to do the writing. We do not keep your audio. The privacy policy has the details." },
      { q: "Can it translate?", a: "Yes. You can speak in one language and get the text in another, out of 40." }
    ],
    keywords: "ai caption generator, voice to text caption app, instagram caption generator, social media caption writer, hashtag generator app"
  },

  // Apps also available on the web (A–Z)
  {
    id: 31,
    title: "Gritvit: Gym Workout Tracker",
    description: "A gym workout tracker with proven programs, one tap logging and clear progress. Train consistently and Gritvit can also introduce you to people near you who put the work in too.",
    image: "GritVit.png",
    platforms: ["iOS App", "Website"],
    category: "ios",
    url: "https://apps.apple.com/app/id6761624974",
    websiteUrl: "https://www.gritvit.com/",
    slug: "gritvit",
    metaTitle: "Gritvit: A Gym Workout Tracker That Keeps You Showing Up",
    appCategory: "LifestyleApplication",
    tagline: "Log every set in one tap, and keep showing up",
    metaDescription: "A gym workout tracker with 8 programs, 90+ exercises, one tap set logging, records and streaks. Works offline. Train often and meet people who do too.",
    longDescription: [
      "Gritvit is a gym workout tracker that keeps you showing up. Follow a proven program or build your own routine, log every set in one tap, and see exactly how you are progressing. Every set starts filled in with the weight and reps from last time, and the rest timer starts on its own.",
      "There are 8 programs, from Full Body and Dumbbells Only to Push/Pull/Legs, and a library of more than 90 exercises with short how-to cues. Gritvit tells you when to add weight, calls out new records the moment you set them, and counts your streak in weeks, so rest days never break it.",
      "If you want to, you can also meet people who train. Log 4 workouts in 2 weeks and the Athletes tab opens. Everyone you see there has trained recently, and chat opens only after a mutual like. It is for adults aged 18 or over. This is general fitness guidance, not medical advice."
    ],
    features: [
      { title: "Log a set in one tap", text: "Weight and reps from last time are already filled in, and the rest timer starts on its own." },
      { title: "8 programs", text: "Full Body, Home, Dumbbells Only, 5x5, Upper/Lower, Push/Pull/Legs, Glutes and Legs, Six-Day Split." },
      { title: "See it working", text: "Records, progress charts and a clear signal when it is time to add weight." },
      { title: "Streaks that allow rest", text: "Your streak counts weeks, not days, so rest days never break it." },
      { title: "Meet people who train", text: "Optional. The Athletes tab opens after 4 workouts in 2 weeks, and chat needs a mutual like." },
      { title: "Your log is private", text: "Other members never see it, and it works fully offline." }
    ],
    faqs: [
      { q: "Is Gritvit free?", a: "Everything is free until 15 March 2027. After that, training stays free: all 8 programs, unlimited logging, charts and records. Discovering, matching and messaging become part of Gritvit Pro." },
      { q: "Is Gritvit a dating app?", a: "It is a workout tracker first. If you train consistently, you can choose to open the Athletes tab and meet people who train too." },
      { q: "Does it work offline?", a: "Yes. You can log a full workout with no signal, and your log is backed up to your account." },
      { q: "Who is it for?", a: "Adults aged 18 or over, from first timers following a program to people building their own routines." }
    ],
    keywords: "gym workout tracker, workout log app, strength training app, push pull legs app, fitness dating app, meet gym partners"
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
    metaTitle: "Nuke Globe: 3D Nuke Simulator, Strike Any City on Earth",
    metaDescription: "A 3D nuke simulator in your browser: pick two of 580 cities and a warhead from Little Boy to the Tsar Bomba, and see blast radii and fallout on the globe.",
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
    description: "The official Star Seekers website — four space shooters in one universe, from Shard War to Scar Road.",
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
