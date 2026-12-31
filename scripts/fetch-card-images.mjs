import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve('public/cards');
const MANIFEST_PATH = path.resolve('src/data/imageManifest.json');

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });

// Card ID -> Wikipedia article title (exact canonical titles for high accuracy)
const CARD_WIKI_MAP = {
  // === Category 1: Bollywood Actors & Actresses (26) ===
  'srk': 'Shah Rukh Khan',
  'salman': 'Salman Khan',
  'aamir': 'Aamir Khan',
  'akshay': 'Akshay Kumar',
  'hrithik': 'Hrithik Roshan',
  'ranbir': 'Ranbir Kapoor',
  'ranveer': 'Ranveer Singh',
  'amitabh': 'Amitabh Bachchan',
  'ajay': 'Ajay Devgn',
  'varun': 'Varun Dhawan',
  'shahid': 'Shahid Kapoor',
  'kartik': 'Kartik Aaryan',
  'allu-arjun': 'Allu Arjun',
  'prabhas': 'Prabhas',
  'deepika': 'Deepika Padukone',
  'alia': 'Alia Bhatt',
  'katrina': 'Katrina Kaif',
  'priyanka': 'Priyanka Chopra',
  'kareena': 'Kareena Kapoor',
  'madhuri': 'Madhuri Dixit',
  'kajol': 'Kajol',
  'anushka': 'Anushka Sharma',
  'kiara': 'Kiara Advani',
  'shraddha': 'Shraddha Kapoor',
  'aishwarya': 'Aishwarya Rai',
  'kriti': 'Kriti Sanon',

  // === Category 2: Bollywood Movies & Famous Characters (33) ===
  // Mapped to the iconic actor portraying the character for instant recognition
  'gabbar': 'Amjad Khan',
  'jai': 'Amitabh Bachchan',
  'veeru': 'Dharmendra',
  'basanti': 'Hema Malini',
  'mogambo': 'Amrish Puri',
  'prem-mpk': 'Salman Khan',
  'rahul-ddlj': 'Shah Rukh Khan',
  'raj-ddlj': 'Shah Rukh Khan',
  'anjali-kkhh': 'Kajol',
  'munna-bhai': 'Sanjay Dutt',
  'geet': 'Kareena Kapoor',
  'aditya-jwm': 'Shahid Kapoor',
  'rancho': 'Aamir Khan',
  'chatur': 'Omi Vaidya',
  'bunny-yjhd': 'Ranbir Kapoor',
  'naina-yjhd': 'Deepika Padukone',
  'poo-k3g': 'Kareena Kapoor',
  'babu-rao': 'Paresh Rawal',
  'raju-hp': 'Akshay Kumar',
  'shyam-hp': 'Suniel Shetty',
  'chulbul': 'Salman Khan',
  'rohit-kmg': 'Hrithik Roshan',
  'krish': 'Hrithik Roshan',
  'bajirao': 'Ranveer Singh',
  'mastani': 'Deepika Padukone',
  'circuit': 'Arshad Warsi',
  'uday-shetty': 'Nana Patekar',
  'majnu-bhai': 'Anil Kapoor',
  'lucky-welcome': 'Feroz Khan',
  'manjulika': 'Vidya Balan',
  'virus': 'Boman Irani',
  'aakash-dch': 'Aamir Khan',
  'sid-dch': 'Akshaye Khanna',

  // === Category 3: Objects & Everyday Things (25) ===
  'knife': 'Kitchen knife',
  'spoon': 'Spoon',
  'fork': 'Fork',
  'chair': 'Chair',
  'table': 'Table (furniture)',
  'mobile-phone': 'Smartphone',
  'laptop': 'Laptop',
  'sunglasses': 'Sunglasses',
  'watch': 'Watch',
  'umbrella': 'Umbrella',
  'toothbrush': 'Toothbrush',
  'mirror': 'Mirror',
  'water-bottle': 'Water bottle',
  'scissors': 'Scissors',
  'camera': 'Camera',
  'pressure-cooker': 'Pressure cooking',
  'television': 'Television set',
  'headphones': 'Headphones',
  'pillow': 'Pillow',
  'shoes': 'Shoe',
  'handbag': 'Handbag',
  'keys': 'Key (lock)',
  'remote-control': 'Remote control',
  'iron': 'Clothes iron',
  'fan': 'Fan (machine)',

  // === Category 4: Fruits (20) ===
  'mango': 'Mango',
  'apple': 'Apple',
  'banana': 'Banana',
  'orange': 'Orange (fruit)',
  'watermelon': 'Watermelon',
  'grapes': 'Grape',
  'pineapple': 'Pineapple',
  'papaya': 'Papaya',
  'strawberry': 'Strawberry',
  'guava': 'Guava',
  'pomegranate': 'Pomegranate',
  'kiwi': 'Kiwifruit',
  'coconut': 'Coconut',
  'dragon-fruit': 'Pitaya',
  'chikoo': 'Manilkara zapota',
  'lychee': 'Lychee',
  'jackfruit': 'Jackfruit',
  'peach': 'Peach',
  'pear': 'Pear',
  'muskmelon': 'Muskmelon',

  // === Category 5: Dry Fruits & Nuts (14) ===
  'almond': 'Almond',
  'cashew': 'Cashew',
  'pistachio': 'Pistachio',
  'walnut': 'Walnut',
  'raisins': 'Raisin',
  'dates': 'Date palm',
  'fig': 'Fig',
  'apricot': 'Apricot',
  'makhana': 'Euryale ferox',
  'peanuts': 'Peanut',
  'hazelnuts': 'Hazelnut',
  'dry-coconut': 'Copra',
  'brazil-nuts': 'Brazil nut',
  'pine-nuts': 'Pine nut',

  // === Category 6: Beauty & Makeup Products (20) ===
  'lipstick': 'Lipstick',
  'foundation': 'Foundation (cosmetics)',
  'kajal': 'Kohl (cosmetics)',
  'mascara': 'Mascara',
  'nail-polish': 'Nail polish',
  'face-cream': 'Cream (pharmaceutical)',
  'perfume': 'Perfume',
  'hair-dryer': 'Hair dryer',
  'makeup-brush': 'Makeup brush',
  'compact-powder': 'Compact (cosmetics)',
  'face-mask': 'Facial',
  'sunscreen': 'Sunscreen',
  'eyeliner': 'Eye liner',
  'blush': 'Rouge (cosmetics)',
  'highlighter': 'Cosmetics',
  'shampoo': 'Shampoo',
  'hair-straightener': 'Hair iron',
  'moisturiser': 'Moisturizer',
  'lip-balm': 'Lip balm',
  'face-wash': 'Cleanser',
};

const USER_AGENT = 'HeadsUpBollywoodGame/1.0 (https://example.com; educational-party-game)';

async function fetchWikiThumbnails(titles) {
  const uniqueTitles = [...new Set(titles)];
  const titleToUrl = {};

  for (let i = 0; i < uniqueTitles.length; i += 25) {
    const batch = uniqueTitles.slice(i, i + 25);
    const params = new URLSearchParams({
      action: 'query',
      titles: batch.join('|'),
      prop: 'pageimages',
      pithumbsize: '420',
      redirects: '1',
      format: 'json',
    });
    const url = `https://en.wikipedia.org/w/api.php?${params.toString()}`;
    const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
    if (!res.ok) {
      console.error(`Wiki API error ${res.status} on batch ${i}`);
      continue;
    }
    const data = await res.json();
    const normMap = {};
    for (const n of data.query?.normalized || []) normMap[n.to] = n.from;
    const redirMap = {};
    for (const r of data.query?.redirects || []) redirMap[r.to] = r.from;

    const pages = Object.values(data.query?.pages || {});
    for (const p of pages) {
      if (!p.thumbnail?.source) continue;
      const cleanUrl = p.thumbnail.source.split('?')[0];
      const candidates = new Set([p.title]);
      // trace redirects & normalization back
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
    await new Promise((r) => setTimeout(r, 250));
  }

  return titleToUrl;
}

async function downloadFile(url, destPath) {
  const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.startsWith('image/')) throw new Error(`Not image: ${contentType}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 1500) throw new Error(`Too small: ${buf.length}`);
  fs.writeFileSync(destPath, buf);
  return buf.length;
}

async function main() {
  const entries = Object.entries(CARD_WIKI_MAP);
  const allTitles = entries.map(([, title]) => title);
  console.log(`Fetching Wikipedia image URLs for ${entries.length} cards (${new Set(allTitles).size} unique articles)...`);

  const titleToUrl = await fetchWikiThumbnails(allTitles);
  const uniqueUrls = [...new Set(Object.values(titleToUrl))];
  console.log(`Found ${uniqueUrls.length} unique thumbnail URLs.`);

  // Download unique URLs into a temp cache map so actors shared by characters are only downloaded once!
  const urlToLocal = {};
  const downloadQueue = [...new Set(entries.map(([, t]) => titleToUrl[t]).filter(Boolean))];

  // Reuse filename per unique URL hash or first card ID that uses it
  const firstIdForUrl = {};
  for (const [id, title] of entries) {
    const u = titleToUrl[title];
    if (u && !firstIdForUrl[u]) firstIdForUrl[u] = id;
  }

  let ok = 0;
  let fail = 0;
  let idx = 0;

  async function worker() {
    while (idx < downloadQueue.length) {
      const i = idx++;
      const url = downloadQueue[i];
      const baseId = firstIdForUrl[url];
      const extMatch = url.match(/\.(jpe?g|png|webp)$/i);
      const ext = extMatch ? extMatch[1].toLowerCase().replace('jpeg', 'jpg') : 'jpg';
      const filename = `${baseId}.${ext}`;
      const destPath = path.join(OUT_DIR, filename);

      if (fs.existsSync(destPath) && fs.statSync(destPath).size > 1500) {
        urlToLocal[url] = `/cards/${filename}`;
        ok++;
        continue;
      }

      try {
        await downloadFile(url, destPath);
        urlToLocal[url] = `/cards/${filename}`;
        ok++;
      } catch (err) {
        fail++;
        console.warn(`  [FAIL] ${baseId}: ${err.message} (${url})`);
      }
      await new Promise((r) => setTimeout(r, 120));
    }
  }

  await Promise.all([worker(), worker(), worker()]);

  const manifest = {};
  const missing = [];
  for (const [id, title] of entries) {
    const remote = titleToUrl[title];
    if (remote && urlToLocal[remote]) {
      manifest[id] = urlToLocal[remote];
    } else if (remote) {
      manifest[id] = remote;
    } else {
      missing.push(`${id} (${title})`);
    }
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
  console.log(`\nDone! Downloaded ${ok} unique images (${fail} failed).`);
  console.log(`Manifest mapped ${Object.keys(manifest).length}/${entries.length} cards.`);
  if (missing.length > 0) {
    console.log(`Missing (${missing.length}):`, missing.join(', '));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
