import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { DEVELOPER_URL, STATS, getProduct, glowFor, screenRev, shortName } from '@/data/catalog';
import { skyCss, startSky, type Sky } from '@/lib/sky';
import { Words } from '@/components/kit/Words';
import { AppIcon } from '@/components/kit/AppIcon';
import { StoreButton } from '@/components/kit/StoreButton';
import { Apple, Arrow } from '@/components/kit/Icons';
import { START_HOUR, STOPS, clock } from './stops';
import { cn } from '@/lib/utils';

const FIRST = 6;
const LAST = 24;
const pct = (h: number) => ((h - FIRST) / (LAST - FIRST)) * 100;

/**
 * One day on the Algarve coast. The page scrolls normally: each hour is an
 * ordinary section of HTML, and the sky behind them follows the scroll. Works
 * without JavaScript, without WebGL and with reduced motion.
 */
export function Day() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current!;
    const cv = canvas.current!;
    const scenes = [...el.querySelectorAll<HTMLElement>('[data-hour]')];
    const hours = scenes.map((s) => Number(s.dataset.hour));
    const time = el.querySelector<HTMLElement>('[data-clock]')!;
    const marker = el.querySelector<HTMLElement>('[data-marker]')!;
    const stage = el.querySelector<HTMLElement>('[data-stage]')!;
    const links = [...el.querySelectorAll<HTMLElement>('[data-tick]')];
    let sky: Sky | null = null;
    let raf = 0;
    let shown = '';
    let current = -1;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const mids = scenes.map((s) => {
        const r = s.getBoundingClientRect();
        return r.top + r.height / 2 - vh / 2;
      });
      // Which two scenes are we between, and how far? The clock rests on each
      // scene's own time and runs quickly in between.
      let i = 0;
      while (i < mids.length - 1 && mids[i + 1] <= 0) i++;
      const next = Math.min(i + 1, mids.length - 1);
      const span = mids[next] - mids[i];
      const f = span > 0 ? Math.min(1, Math.max(0, -mids[i] / span)) : 0;
      const e = Math.min(1, Math.max(0, (f - 0.22) / 0.56));
      const hour = hours[i] + (hours[next] - hours[i]) * e * e * (3 - 2 * e);

      const label = clock(hour);
      if (label !== shown) {
        shown = label;
        time.textContent = label;
        marker.style.left = `${pct(hour)}%`;
        if (sky) sky.setHour(hour);
        else stage.style.background = skyCss(hour);
      }
      const near = f > 0.5 ? next : i;
      if (near !== current) {
        current = near;
        links.forEach((l, n) => (n === near - 1 ? l.setAttribute('aria-current', 'step') : l.removeAttribute('aria-current')));
      }
      scenes.forEach((s, n) => {
        const p = mids[n] / vh;
        if (p > -1.4 && p < 1.4) s.style.setProperty('--p', p.toFixed(4));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    sky = startSky(cv, START_HOUR, () => cv.setAttribute('data-ready', ''));
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      sky?.destroy();
    };
  }, []);

  return (
    <div ref={root} className="day relative">
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <div data-stage className="sticky top-0 h-[100svh] overflow-hidden" style={{ background: skyCss(START_HOUR) }}>
          <canvas ref={canvas} className="day-sky absolute inset-0 h-full w-full" />
        </div>
      </div>

      {/* Hero: first light */}
      <section data-hour={START_HOUR} className="relative z-10 flex min-h-[100svh] flex-col justify-start">
        <div className="container pt-[clamp(7rem,17svh,11rem)]">
          <h1 className="max-w-[12ch] text-display-xl font-extrabold text-fg">
            <Words text="An app for every hour of your day" now />
          </h1>
          <p className="day-text mt-6 max-w-[34rem] animate-fade-up text-lg leading-relaxed text-fg [animation-delay:350ms] sm:text-xl">
            PG App Studios makes {STATS.appsOnStore} iPhone apps on the Algarve coast. Scroll through a day here and see which one fits yours.
          </p>
          <div className="mt-8 flex animate-fade-up flex-wrap gap-3 [animation-delay:500ms]">
            <Link to="/our-apps" className="btn-primary min-h-[52px] px-6 text-base" data-magnetic>
              See all {STATS.appsOnStore} apps <Arrow size={18} />
            </Link>
            <a href={DEVELOPER_URL} target="_blank" rel="noopener" className="btn-ghost min-h-[52px] bg-ink-950/40 px-6 text-base">
              <Apple size={18} /> App Store
            </a>
          </div>
        </div>
      </section>

      {STOPS.map((s, i) => {
        const app = getProduct(s.slug)!;
        const flip = i % 2 === 1;
        return (
          <section
            key={s.slug}
            id={`h${clock(s.hour).replace(':', '')}`}
            data-hour={s.hour}
            aria-label={`${clock(s.hour)}, ${shortName(app)}`}
            className="day-scene relative z-10 flex min-h-[118svh] items-center py-24"
            style={{ ['--glow' as string]: glowFor(app) }}
          >
            <div className="container grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <div className={cn('day-text max-w-[34rem]', flip && 'lg:order-2 lg:justify-self-end')}>
                <p className="flex items-center gap-3 text-lg font-semibold text-fg" data-reveal>
                  <AppIcon app={app} size={44} />
                  <Link to={`/apps/${app.slug}`} className="hover:underline hover:decoration-2 hover:underline-offset-4">{shortName(app)}</Link>
                  <time className="ml-1 tabular-nums text-brand">{clock(s.hour)}</time>
                </p>
                <Words as="h2" text={s.title} className="mt-5 text-display-lg font-extrabold" />
                <p className="mt-5 text-lg leading-relaxed text-fg sm:text-xl" data-reveal style={{ ['--d' as string]: 2 }}>{s.text}</p>
                {s.note && <p className="mt-3 text-sm text-fg/90" data-reveal style={{ ['--d' as string]: 2 }}>{s.note}</p>}
                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3" data-reveal style={{ ['--d' as string]: 3 }}>
                  <StoreButton href={app.url} app={app.title} />
                  <Link to={`/apps/${app.slug}`} className="btn-link">
                    See how it works <Arrow size={16} className="arrow" />
                  </Link>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-2.5" data-reveal style={{ ['--d' as string]: 4 }}>
                  <span className="mr-1 text-sm font-medium text-fg">Also at this hour</span>
                  {s.also.map((slug) => {
                    const a = getProduct(slug)!;
                    return (
                      <Link key={slug} to={`/apps/${slug}`} title={shortName(a)} className="transition-transform duration-300 ease-spring hover:-translate-y-1 hover:scale-110">
                        <AppIcon app={a} size={40} />
                      </Link>
                    );
                  })}
                </div>
              </div>

              <Link to={`/apps/${app.slug}`} tabIndex={-1} aria-hidden className={cn('day-shots relative mx-auto block w-full max-w-[27rem]', flip && 'lg:order-1')}>
                {s.shots.map((n, k) => (
                  <img
                    key={n}
                    src={`/screens/${s.slug}/${n}.webp${screenRev()}`}
                    srcSet={`/screens/${s.slug}/${n}-sm.webp${screenRev()} 300w, /screens/${s.slug}/${n}.webp${screenRev()} 600w`}
                    sizes="(min-width: 1024px) 290px, 56vw"
                    alt=""
                    width={600}
                    height={1300}
                    loading="lazy"
                    decoding="async"
                    className={cn('shot', k ? 'day-back' : 'day-front')}
                  />
                ))}
              </Link>
            </div>
          </section>
        );
      })}

      {/* The hours of the day: a clock you can also click */}
      <nav aria-label="Jump to an hour" className="day-rail sticky bottom-0 z-20 -mt-[5.5rem] h-[5.5rem]">
        <div className="container flex h-full items-end gap-5 pb-5">
          <p data-clock className="w-[5.2ch] shrink-0 font-display text-4xl font-extrabold leading-none tabular-nums text-fg sm:text-5xl" aria-hidden>
            {clock(START_HOUR)}
          </p>
          <div className="relative mb-2 h-6 flex-1">
            <div className="day-line absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-fg/40" />
            {STOPS.map((s) => (
              <a key={s.slug} data-tick href={`#h${clock(s.hour).replace(':', '')}`} className="day-tick" style={{ left: `${pct(s.hour)}%` }}>
                <span className="sr-only">{clock(s.hour)}, {shortName(getProduct(s.slug)!)}</span>
              </a>
            ))}
            <span data-marker aria-hidden className="day-marker" style={{ left: `${pct(START_HOUR)}%` }} />
          </div>
        </div>
      </nav>
    </div>
  );
}
