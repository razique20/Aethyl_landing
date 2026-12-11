// Tells Bing, Yandex, Seznam, Naver and other IndexNow engines about every URL in the sitemap.
// Run after a deploy that adds or changes pages:  npm run indexnow
// Optional: pass specific URLs instead:            npm run indexnow -- https://www.aethyl.com/blog/new-post
const HOST = "www.aethyl.com";
const KEY = "1d1480fdddee4f16ef65eeeadff81337"; // must match public/1d1480fdddee4f16ef65eeeadff81337.txt (served at https://www.aethyl.com/1d1480fdddee4f16ef65eeeadff81337.txt)

async function sitemapUrls() {
  const res = await fetch(`https://${HOST}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

const urls = process.argv.slice(2).length ? process.argv.slice(2) : await sitemapUrls();
const keyCheck = await fetch(`https://${HOST}/${KEY}.txt`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
  console.error("Key file is not live yet. Deploy first, then run this again.");
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls.slice(0, 10000) }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URLs`);
if (res.status >= 300) process.exit(1);
