import { Link } from 'react-router-dom';
import { useSEO } from '@/lib/useSEO';
import { DEVELOPER_URL, GROUPS, SITE, STATS, appsInGroup, products, shortName } from '@/data/catalog';
import { shelfPath } from '@/data/collections';
import { posts } from '@/content/blog';
import { Words } from '@/components/kit/Words';
import { AppIcon } from '@/components/kit/AppIcon';
import { Faq, faqLd } from '@/components/kit/Faq';
import { Apple, Arrow } from '@/components/kit/Icons';
import { PostCard } from '@/components/blog/PostCard';
import { Day } from '@/components/home/Day';
import { skyCss } from '@/lib/sky';

const PRINCIPLES = [
  { title: 'One job, done properly', text: 'Every app starts from one everyday problem and stays with it.' },
  { title: 'Real content', text: 'WHO growth standards, tide predictions compared with NOAA, Portuguese as it is spoken in Portugal.' },
  { title: 'Honest about what it is', text: 'Health apps say they are educational, not medical. You see the price before you pay.' },
  { title: 'You reach a person', text: 'Write to us and the person who built the app answers.' },
];

const FAQS = [
  { q: 'What is PG App Studios?', a: `PG App Studios is an independent app studio in the Algarve, Portugal, founded by Pedro Gregório. It has ${STATS.appsOnStore} iPhone apps on the App Store, for languages, health, family, sport, games and everyday tools. Some people look for us as PG Apps or PG Studios.` },
  { q: 'Are the apps free?', a: 'Every app is free to download. Some are free to use at their core, like DinkUp and Cyclebuddy. Others need a subscription or a one time purchase, and the app shows the price before you pay.' },
  { q: 'Do the apps work on Android?', a: 'Our apps are made for iPhone. Learn European Portuguese Pro is also on Google Play, and Nuke Globe runs in any browser.' },
  { q: 'Which apps work without internet?', a: 'Many of them, including TideHook, Kids Science Explorer, DocyScan, Mega Converter, Brain Parkour and Expats In Portugal. Each app page says what needs a connection.' },
  { q: 'How do I get help with an app?', a: 'Use the contact page and tell us which app and which iPhone you have. A person reads every message.' },
];

const Index = () => {
  const latest = [...posts.filter((p) => p.featured), ...posts.filter((p) => !p.featured)].slice(0, 3);

  useSEO({
    title: 'PG App Studios: PG Apps for iPhone, Made in the Algarve',
    description: `PG App Studios makes ${STATS.appsOnStore} iPhone apps for everyday life: learn European Portuguese, find a pickleball game, plan fishing tides, follow a baby's growth.`,
    canonical: `${SITE}/`,
    alternates: [
      { lang: 'en', href: `${SITE}/` },
      { lang: 'de', href: `${SITE}/de` },
      { lang: 'x-default', href: `${SITE}/` },
    ],
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Apps by PG App Studios',
        itemListElement: products.map((a, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: `${SITE}/apps/${a.slug}`,
          name: a.title,
        })),
      },
      faqLd(FAQS),
    ],
  });

  return (
    <>
      <Day />

      {/* -------------------------------------------- The shelves, by topic */}
      <section className="relative pb-24 pt-28 sm:pb-32 sm:pt-36">
        <div className="container">
          <Words as="h2" text="Or go straight to what you need" className="max-w-3xl text-display-lg font-extrabold" />
          <ul className="mt-14 border-t border-white/15">
            {GROUPS.map((g) => (
              <li key={g.id} className="group/row relative grid items-center gap-x-10 gap-y-4 border-b border-white/15 py-8 md:grid-cols-[1.4fr_1fr] lg:grid-cols-[1.4fr_1fr_19rem] lg:py-9" data-reveal>
                  <h3 className="text-[clamp(1.9rem,3.5vw,2.9rem)] font-bold leading-[1.05]">
                    <Link to={shelfPath(g.id)} className="inline-flex items-center gap-4 transition-[color,transform] duration-500 ease-out hover:translate-x-2 hover:text-brand">
                      {g.label}
                    </Link>
                  </h3>
                  <p className="text-[17px] leading-relaxed text-fg-2">{g.blurb}</p>
                <div className="flex flex-wrap gap-2.5 md:col-span-2 lg:col-span-1 lg:justify-end">
                  {appsInGroup(g.id).map((a) => (
                    <Link key={a.slug} to={`/apps/${a.slug}`} title={shortName(a)} className="transition-transform duration-300 ease-spring hover:-translate-y-1 hover:scale-110">
                      <AppIcon app={a} size={52} />
                    </Link>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ----------------------------------------------------- The studio */}
      <section className="relative pb-24 sm:pb-32">
        <div className="container grid items-start gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <div data-reveal="scale">
            <img
              src="/brand/portrait-800.webp"
              srcSet="/brand/portrait-500.webp 500w, /brand/portrait-800.webp 800w"
              sizes="(min-width: 1024px) 460px, 92vw"
              alt="Light-drawn portrait of Pedro Gregório, founder of PG App Studios"
              width={800}
              height={874}
              loading="lazy"
              decoding="async"
              className="w-full max-w-[460px] rounded-[2rem]"
            />
          </div>
          <div>
            <Words as="h2" text="A small studio by the sea" className="text-display-lg font-extrabold" />
            <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-fg-2 sm:text-xl" data-reveal>
              I'm Pedro Gregório. I design, build and look after all {STATS.appsOnStore} apps from the Algarve, in the south of Portugal. If one of them
              gets something wrong, tell me and I will fix it.
            </p>
            <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {PRINCIPLES.map((p, i) => (
                <div key={p.title} data-reveal style={{ ['--d' as string]: i }}>
                  <dt className="font-display text-xl font-bold text-fg">{p.title}</dt>
                  <dd className="mt-2 leading-relaxed text-fg-2">{p.text}</dd>
                </div>
              ))}
            </dl>
            <Link to="/about" className="btn-link mt-10" data-reveal="fade">
              About the studio <Arrow size={16} className="arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- Guides */}
      <section className="relative pb-24 sm:pb-32">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Words as="h2" text="Guides we wrote along the way" className="max-w-2xl text-display-lg font-extrabold" />
            <Link to="/blog" className="btn-ghost" data-reveal="fade">
              All {posts.length} guides <Arrow size={16} />
            </Link>
          </div>
          <Link
            to="/moving-to-portugal"
            className="group mt-12 flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-brand px-7 py-7 text-ink-950 transition-colors duration-300 hover:bg-[#ffc678] sm:px-10"
            data-reveal
          >
            <span>
              <span className="block font-display text-2xl font-extrabold leading-tight sm:text-3xl">Moving to Portugal?</span>
              <span className="mt-1 block text-[17px]">Visas, NIF, AIMA and the language, by the country you are leaving.</span>
            </span>
            <Arrow size={28} className="transition-transform duration-300 ease-out group-hover:translate-x-2" />
          </Link>
          <div className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-3">
            {latest.map((p, i) => (
              <PostCard key={p.slug} post={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- FAQ */}
      <section className="container grid gap-10 pb-28 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="text-display-md font-extrabold">Good to know</h2>
        <Faq items={FAQS} />
      </section>

      {/* ---------------------------------------------------- Next morning */}
      <section className="relative -mb-24 overflow-hidden" style={{ background: skyCss(6.7) }}>
        <div aria-hidden className="absolute inset-x-0 top-0 h-52 bg-gradient-to-b from-ink-950 to-transparent" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-[70%] overflow-hidden">
          <div className="day-sunrise" />
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent" />
        <div className="container relative pb-[26rem] pt-52 text-center">
          <Words as="h2" text="Tomorrow starts at 06:40" className="mx-auto max-w-4xl text-display-xl font-extrabold" />
          <p className="mx-auto mt-6 max-w-xl text-xl text-fg" data-reveal>
            Pick one app tonight. They are all free to download.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3" data-reveal>
            <Link to="/our-apps" className="btn-primary min-h-[52px] px-6 text-base" data-magnetic>
              Browse all apps <Arrow size={18} />
            </Link>
            <a href={DEVELOPER_URL} target="_blank" rel="noopener" className="btn-ghost min-h-[52px] bg-ink-950/40 px-6 text-base">
              <Apple size={18} /> App Store
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;
