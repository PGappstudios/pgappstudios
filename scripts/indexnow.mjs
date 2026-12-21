/**
 * Tells Bing, DuckDuckGo, Yandex and others that pages changed (IndexNow).
 *
 *   node scripts/indexnow.mjs            every URL in the live sitemap
 *   node scripts/indexnow.mjs /blog/x /  only these paths
 *
 * Run it after a deploy is live: the key file must be reachable.
 */
const HOST = 'www.pgappstudios.com';
const KEY = '7c1f0e5a9d4b4c0e8f3a62b5d1e94a70';

const paths = process.argv.slice(2);
const urls = paths.length
  ? paths.map((p) => `https://${HOST}${p}`)
  : [...(await (await fetch(`https://${HOST}/sitemap.xml`)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${urls.length} URLs, HTTP ${res.status}`);
if (!res.ok) process.exit(1);
