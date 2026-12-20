// Usage: node scripts/get_cover.js <slug> "<english search words>" [n]
// Saves the n-th (default 0) landscape StockSnap photo (CC0) to public/covers/<slug>.jpg.
// Run BEFORE publish.js, then LOOK at the file: search results are often off-topic or unsuitable. Try another n or other words.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const [slug, query, n = 0] = process.argv.slice(2);
if (!slug || !query) { console.error('usage: node scripts/get_cover.js <slug> "<query>" [n]'); process.exit(1); }
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const res = JSON.parse(execFileSync('curl', ['-s', '-m', '30', '-A', UA, `https://stocksnap.io/api/search-photos/${encodeURIComponent(query)}/relevance/desc/1`]).toString());
const wide = res.results.filter(r => r.img_width > r.img_height * 1.2);
const pick = wide[+n];
if (!pick) { console.error(`no result ${n} for "${query}" (${wide.length} found)`); process.exit(1); }
const out = path.join(__dirname, '..', 'public', 'covers', slug + '.jpg');
fs.mkdirSync(path.dirname(out), { recursive: true });
const tmp = out + '.tmp';
execFileSync('curl', ['-s', '-m', '60', '-A', UA, '-o', tmp, `https://cdn.stocksnap.io/img-thumbs/960w/${pick.img_id}.jpg`]);
try { execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', tmp, '-vf', 'scale=800:-2', '-q:v', '6', out]); fs.unlinkSync(tmp); }
catch (e) { fs.renameSync(tmp, out); } // ponytail: no ffmpeg = keep the 960px original
console.log(`saved ${out} (${pick.img_id}: ${pick.tags})`);
