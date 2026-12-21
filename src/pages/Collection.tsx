import { Link, useParams } from 'react-router-dom';
import { useSEO } from '@/lib/useSEO';
import { SITE, appsInGroup, getProduct, groupById, shortName } from '@/data/catalog';
import { collections, getCollection, shelfPath, type Collection as C } from '@/data/collections';
import { posts } from '@/content/blog';
import { AppCard } from '@/components/apps/AppCard';
import { AppIcon } from '@/components/kit/AppIcon';
import { Words } from '@/components/kit/Words';
import { Breadcrumbs, breadcrumbLd } from '@/components/kit/Breadcrumbs';
import { Faq, faqLd } from '@/components/kit/Faq';
import { Arrow } from '@/components/kit/Icons';
import { PostCard } from '@/components/blog/PostCard';
import NotFound from './NotFound';

const Collection = () => {
  const c = getCollection(useParams().slug);
  return c ? <CollectionPage key={c.slug} c={c} /> : <NotFound />;
};

function CollectionPage({ c }: { c: C }) {
  const url = `${SITE}/apps-for/${c.slug}`;
  const group = groupById(c.group);
  const apps = appsInGroup(c.group);
  const reading = c.reading.map((s) => posts.find((p) => p.slug === s)).filter((p) => p !== undefined);
  const others = collections.filter((x) => x.slug !== c.slug);
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Apps', href: '/our-apps' },
    { name: c.label, href: `/apps-for/${c.slug}` },
  ];

  useSEO({
    title: c.metaTitle,
    description: c.metaDescription,
    canonical: url,
    jsonLd: [
      breadcrumbLd(crumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: c.metaTitle,
        description: c.metaDescription,
        url,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: apps.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/apps/${a.slug}`, name: a.title })),
        },
      },
      faqLd(c.faqs),
    ],
  });

  return (
    <>
      <section className="relative pb-14 pt-36 sm:pt-44">
        <div aria-hidden className="page-sky" />
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-6 max-w-5xl text-display-lg font-semibold">
            <Words text={c.h1} now />
          </h1>
          <p className="mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-fg-2 [animation-delay:300ms]">{c.lead}</p>
        </div>
      </section>

      <section className="container pb-20" aria-label={group.label}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {apps.map((a, i) => (
            <AppCard key={a.slug} app={a} index={i} />
          ))}
        </div>
      </section>

      <section className="container pb-24">
        <h2 className="text-display-sm font-semibold">Compare them at a glance</h2>
        <div className="mt-8 overflow-x-auto rounded-3xl border border-white/10">
          <table className="w-full min-w-[720px] border-collapse text-left text-[15px]">
            <thead>
              <tr className="bg-white/[0.04] text-sm text-fg">
                {['App', 'Pick it if', 'What it costs', 'Good to know'].map((h) => (
                  <th key={h} scope="col" className="px-5 py-4 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.picks.map((p) => {
                const a = getProduct(p.slug)!;
                return (
                  <tr key={p.slug} className="border-t border-white/[0.07] align-middle text-fg-2">
                    <th scope="row" className="px-5 py-4 font-semibold text-fg">
                      <Link to={`/apps/${a.slug}`} className="flex items-center gap-3 hover:text-brand">
                        <AppIcon app={a} size={36} />
                        {shortName(a)}
                      </Link>
                    </th>
                    <td className="px-5 py-4">{p.best}</td>
                    <td className="px-5 py-4">{p.cost}</td>
                    <td className="px-5 py-4">{p.offline}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="container grid gap-x-16 gap-y-14 pb-24 lg:grid-cols-2">
        {c.sections.map((s) => (
          <div key={s.h} className="max-w-prose" data-reveal>
            <h2 className="text-2xl font-semibold tracking-[-0.02em] sm:text-[1.75rem]">{s.h}</h2>
            {s.p.map((p) => (
              <p key={p.slice(0, 40)} className="mt-4 text-lg leading-[1.75] text-fg-2">{p}</p>
            ))}
          </div>
        ))}
      </section>

      <section className="container grid gap-10 pb-24 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="text-display-sm font-semibold">Common questions</h2>
        <Faq items={c.faqs} />
      </section>

      {reading.length > 0 && (
        <section className="container pb-24">
          <h2 className="text-display-sm font-semibold">Guides to read next</h2>
          <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-3">
            {reading.map((p, i) => (
              <PostCard key={p.slug} post={p} index={i} />
            ))}
          </div>
        </section>
      )}

      <nav className="container pb-8" aria-label="More app shelves">
        <h2 className="text-xl font-semibold">More shelves</h2>
        <ul className="mt-5 flex flex-wrap gap-2.5">
          {[...others.map((o) => ({ to: `/apps-for/${o.slug}`, label: o.label })), { to: shelfPath('health'), label: 'Health and wellbeing apps' }].map((o) => (
            <li key={o.to}>
              <Link to={o.to} className="btn-ghost min-h-[44px] text-[15px]">
                {o.label} <Arrow size={15} />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

export default Collection;
