import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve('public/cards');
const MANIFEST_PATH = path.resolve('src/data/imageManifest.json');
const USER_AGENT = 'HeadsUpBollywoodGame/1.0 (https://example.com; educational-party-game)';

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));

const FIXES = {
  'gabbar': 'Sholay',
  'lucky-welcome': 'Welcome (2007 film)',
  'muskmelon': 'Cantaloupe',
  'perfume': 'Eau de parfum',
  'face-wash': 'Skin care',
};

const COMMONS_SEARCH = {
  'gabbar': 'Amjad Khan actor portrait',
  'lucky-welcome': 'Feroz Khan actor',
  'perfume': 'perfume bottle glass',
  'face-wash': 'facial cleanser bottle skincare',
};

async function searchCommons(q) {
  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrnamespace: '6',
    gsrsearch: q,
    gsrlimit: '5',
    prop: 'imageinfo',
    iiprop: 'url|mime|size',
    iiurlwidth: '420',
    format: 'json',
  });
  const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, {
    headers: { 'User-Agent': USER_AGENT },
  });
  const data = await res.json();
  const pages = Object.values(data.query?.pages || {});
  for (const p of pages) {
    const info = p.imageinfo?.[0];
    if (!info) continue;
    if (info.mime?.startsWith('image/jpeg') || info.mime?.startsWith('image/png')) {
      return (info.thumburl || info.url).split('?')[0];
    }
  }
  return null;
}

async function fetchWikiThumb(title) {
  const params = new URLSearchParams({
    action: 'query',
    titles: title,
    prop: 'pageimages',
    pithumbsize: '420',
    redirects: '1',
    format: 'json',
  });
  const res = await fetch(`https://en.wikipedia.org/w/api.php?${params}`, {
    headers: { 'User-Agent': USER_AGENT },
  });
  const data = await res.json();
  const page = Object.values(data.query?.pages || {})[0];
  return page?.thumbnail?.source?.split('?')[0] || null;
}

async function downloadFile(url, destPath) {
  const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 1500) throw new Error(`Too small: ${buf.length}`);
  fs.writeFileSync(destPath, buf);
}

async function main() {
  for (const [id, wikiTitle] of Object.entries(FIXES)) {
    let url = null;
    if (COMMONS_SEARCH[id]) {
      url = await searchCommons(COMMONS_SEARCH[id]);
    }
    if (!url) {
      url = await fetchWikiThumb(wikiTitle);
    }
    if (!url) {
      console.warn(`Still missing: ${id}`);
      continue;
    }
    const extMatch = url.match(/\.(jpe?g|png|webp)$/i);
    const ext = extMatch ? extMatch[1].toLowerCase().replace('jpeg', 'jpg') : 'jpg';
    const filename = `${id}.${ext}`;
    try {
      await downloadFile(url, path.join(OUT_DIR, filename));
      manifest[id] = `/cards/${filename}`;
      console.log(`Fixed ${id} -> /cards/${filename} (${url})`);
    } catch (e) {
      console.warn(`Failed download for ${id}: ${e.message}`);
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
  console.log(`Final manifest count: ${Object.keys(manifest).length}/138`);
}

main();
