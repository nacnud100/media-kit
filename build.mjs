// Turns content.js into the finished site in /dist. Vercel runs this by itself on every change.
//   node build.mjs            what the public sees
//   node build.mjs --drafts   also shows unfinished collaboration cards (Vercel previews do this too)
import fs from 'node:fs';
import C from './content.js';
import { page } from './src/template.mjs';
import { readStats, missing } from './src/shared.mjs';

const drafts = process.argv.includes('--drafts') || process.env.VERCEL_ENV === 'preview';
const PDF = 'duncan-lai-media-kit.pdf';
const used = [C.hero.imagePhone, C.hero.imageWide, ...C.content.map(x => x.image), ...C.roles.map(x => x.image), ...C.appearances.flatMap(a => a.logos.map(l => l[0])), ...C.collabs.flatMap(c => [c.image, c.logo])].filter(Boolean);
const lost = [...new Set(used)].filter(f => !fs.existsSync('img/' + f));
if (lost.length) { console.error('\nThese pictures are named in content.js but are not in the img folder: ' + lost.join(', ') + '\nThe live site has not been changed.\n'); process.exit(1); }

fs.rmSync('dist', { recursive: true, force: true });
fs.mkdirSync('dist/fonts', { recursive: true });
fs.cpSync('img', 'dist/img', { recursive: true });
for (const f of ['anton.woff2', 'inter-var.woff2']) fs.copyFileSync('src/fonts/' + f, 'dist/fonts/' + f);
fs.copyFileSync('src/share.jpg', 'dist/share.jpg');

const dims = {};
try { const sharp = (await import('sharp')).default; for (const f of new Set(used)) { const m = await sharp('img/' + f).metadata(); dims[f] = [m.width, m.height]; } } catch (e) { console.warn('Picture sizes skipped:', e.message); }

// If the PDF can't be made for any reason, the site still goes live, with the last saved PDF.
try { await (await import('./src/pdf.mjs')).makePdf(C, 'dist/' + PDF); }
catch (e) { console.warn('PDF not refreshed, using the saved copy:', e.message); fs.copyFileSync('src/fallback.pdf', 'dist/' + PDF); }

fs.writeFileSync('dist/index.html', page(C, { size: f => dims[f], css: fs.readFileSync('src/style.css', 'utf8'), js: fs.readFileSync('src/app.js', 'utf8'), drafts, pdf: PDF }));
for (const w of readStats(C.stats).warnings) console.warn('CHECK: ' + w);
for (const c of C.collabs) { const m = missing(c); if (m.length) console.log(`Hidden: ${c.brand} (needs ${m.join(', ')})`); }
console.log('Done' + (drafts ? ' (preview, drafts shown)' : ''));
