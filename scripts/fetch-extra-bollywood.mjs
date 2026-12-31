import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve('public/cards');
const MANIFEST_PATH = path.resolve('src/data/imageManifest.json');
const USER_AGENT = 'HeadsUpBollywoodGame/1.0 (https://example.com; educational-party-game)';

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));

// Reuse already-downloaded local images where actor already exists!
const REUSE_FROM_EXISTING = {
  'anil-kapoor': 'majnu-bhai',
  'sanjay-dutt': 'munna-bhai',
  'vidya-balan': 'manjulika',
  'dharmendra': 'veeru',
  'vijay-deewaar': 'amitabh',
  'simran-ddlj': 'kajol',
  'nisha-hahk': 'madhuri',
  'devdas': 'srk',
  'paro-devdas': 'aishwarya',
  'singham': 'ajay',
  'kabir-singh': 'shahid',
  'jordan-rockstar': 'ranbir',
  'murad-gullyboy': 'ranveer',
  'pushpa-raj': 'allu-arjun',
  'baahubali': 'prabhas',
  'gangubai': 'alia',
  'pathaan': 'srk',
  'amar-aaa': 'aamir',
  'prem-aaa': 'salman',
  'dr-asthana': 'virus',
};

// New Wikipedia articles to fetch fresh portraits for!
const NEW_WIKI_FETCH = {
  'govinda': 'Govinda (actor)',
  'sunny-deol': 'Sunny Deol',
  'saif-ali-khan': 'Saif Ali Khan',
  'john-abraham': 'John Abraham',
  'vicky-kaushal': 'Vicky Kaushal',
  'ayushmann': 'Ayushmann Khurrana',
  'rajkummar-rao': 'Rajkummar Rao',
  'nawazuddin': 'Nawazuddin Siddiqui',
  'pankaj-tripathi': 'Pankaj Tripathi',
  'rani-mukerji': 'Rani Mukerji',
  'preity-zinta': 'Preity Zinta',
  'sridevi': 'Sridevi',
  'rekha': 'Rekha',
  'juhi-chawla': 'Juhi Chawla',
  'tabu': 'Tabu (actress)',
  'rashmika': 'Rashmika Mandanna',
  // Characters whose actors aren't in manifest yet
  'tina-kkhh': 'Rani Mukerji',
  'rani-queen': 'Kangana Ranaut',
  'gogo': 'Shakti Kapoor',
  'vasooli-bhai': 'Mukesh Tiwari',
};

async function fetchWikiThumbnails(titles) {
  const uniqueTitles = [...new Set(titles)];
  const titleToUrl = {};

  for (let i = 0; i < uniqueTitles.length; i += 20) {
    const batch = uniqueTitles.slice(i, i + 20);
    const params = new URLSearchParams({
      action: 'query',
      titles: batch.join('|'),
      prop: 'pageimages',
      pithumbsize: '420',
      redirects: '1',
      format: 'json',
    });
    const res = await fetch(`https://en.wikipedia.org/w/api.php?${params}`, {
      headers: { 'User-Agent': USER_AGENT },
    });
    if (!res.ok) {
      console.error(`Wiki API error ${res.status}`);
      continue;
    }
    const data = await res.json();
    const normMap = {};
    for (const n of data.query?.normalized || []) normMap[n.to] = n.from;
    const redirMap = {};
    for (const r of data.query?.redirects || []) redirMap[r.to] = r.from;

    for (const p of Object.values(data.query?.pages || {})) {
      if (!p.thumbnail?.source) continue;
      const cleanUrl = p.thumbnail.source.split('?')[0];
      const candidates = new Set([p.title]);
      for (const t of [...candidates]) {
        if (redirMap[t]) candidates.add(redirMap[t]);
        if (normMap[t]) candidates.add(normMap[t]);
      }
      for (const t of [...candidates]) {
        if (normMap[t]) candidates.add(normMap[t]);
      }
      for (const orig of batch) {
        if (candidates.has(orig) || orig.toLowerCase() === p.title.toLowerCase()) {
          titleToUrl[orig] = cleanUrl;
        }
      }
      titleToUrl[p.title] = cleanUrl;
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  return titleToUrl;
}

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
  for (const p of Object.values(data.query?.pages || {})) {
    const info = p.imageinfo?.[0];
    if (info?.mime?.startsWith('image/jpeg') || info?.mime?.startsWith('image/png')) {
      return (info.thumburl || info.url).split('?')[0];
    }
  }
  return null;
}

async function downloadFile(url, destPath) {
  const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 1500) throw new Error(`Too small: ${buf.length}`);
  fs.writeFileSync(destPath, buf);
}

async function main() {
  // 1. Reuse existing
  for (const [newId, existingId] of Object.entries(REUSE_FROM_EXISTING)) {
    if (manifest[existingId]) {
      manifest[newId] = manifest[existingId];
    } else {
      console.warn(`Reuse target missing: ${newId} -> ${existingId}`);
    }
  }

  // 2. Fetch fresh Wikipedia portraits
  const entries = Object.entries(NEW_WIKI_FETCH);
  const titleToUrl = await fetchWikiThumbnails(entries.map(([, t]) => t));

  const urlToLocal = {};
  const firstIdForUrl = {};
  for (const [id, title] of entries) {
    const u = titleToUrl[title];
    if (u && !firstIdForUrl[u]) firstIdForUrl[u] = id;
  }

  const missing = [];
  for (const [id, title] of entries) {
    let url = titleToUrl[title];
    if (!url) {
      console.log(`Trying Commons search for ${id} (${title})...`);
      url = await searchCommons(`${title} portrait`);
    }
    if (!url) {
      missing.push(`${id} (${title})`);
      continue;
    }
    if (urlToLocal[url]) {
      manifest[id] = urlToLocal[url];
      continue;
    }
    const baseId = firstIdForUrl[url] || id;
    const extMatch = url.match(/\.(jpe?g|png|webp)$/i);
    const ext = extMatch ? extMatch[1].toLowerCase().replace('jpeg', 'jpg') : 'jpg';
    const filename = `${baseId}.${ext}`;
    const destPath = path.join(OUT_DIR, filename);

    try {
      await downloadFile(url, destPath);
      const localSrc = `/cards/${filename}`;
      urlToLocal[url] = localSrc;
      manifest[id] = localSrc;
      console.log(`  [OK] ${id} -> ${localSrc}`);
    } catch (err) {
      console.warn(`  [FAIL] ${id}: ${err.message}`);
      missing.push(`${id} (${title})`);
    }
    await new Promise((r) => setTimeout(r, 150));
  }

  // Reuse Rani Mukerji if tina-kkhh missed
  if (!manifest['tina-kkhh'] && manifest['rani-mukerji']) {
    manifest['tina-kkhh'] = manifest['rani-mukerji'];
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
  console.log(`\nManifest now has ${Object.keys(manifest).length} total entries!`);
  if (missing.length > 0) console.log('Missing:', missing.join(', '));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
