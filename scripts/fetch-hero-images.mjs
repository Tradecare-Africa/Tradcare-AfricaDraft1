// Downloads the page-header (hero) photos into public/images/heroes/.
// Run once from the project folder:  npm run images:heroes
// Photos are free to use under the Pexels License: https://www.pexels.com/license/
import { mkdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';

const HEROES = [
  ['about-women-farmers-harvest.jpg', 31537320],
  ['founder-woman-farmer-harvest.jpg', 15897037],
  ['team-farmers-in-field.jpg', 36846173],
  ['contact-partnership-handshake.jpg', 13116381],
  ['impact-coffee-harvest.jpg', 34792534],
  ['ecosystem-farm-to-market-loading.jpg', 36874145],
  ['legal-signing-documents.jpg', 8815843],
  ['zaosafi-avocado-harvest.jpg', 10551974],
  ['farmdatapod-farmer-tablet.jpg', 17797257],
  ['tcert-quality-sorting.jpg', 8877381],
  ['market-produce-crates.jpg', 36853837],
];

const dir = path.join(process.cwd(), 'public', 'images', 'heroes');
await mkdir(dir, { recursive: true });

for (const [file, id] of HEROES) {
  const dest = path.join(dir, file);
  if (await access(dest).then(() => true, () => false)) { console.log(`skip  ${file} (already there)`); continue; }
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=2400`;
  const res = await fetch(url);
  if (!res.ok) { console.error(`FAIL  ${file}: HTTP ${res.status}`); process.exitCode = 1; continue; }
  await writeFile(dest, Buffer.from(await res.arrayBuffer()));
  console.log(`saved ${file}`);
}
