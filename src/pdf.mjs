import PDFDocument from 'pdfkit';
import sharp from 'sharp';
import fs from 'node:fs';
import { money, num, readStats, missing, upgradeNote } from './shared.mjs';

const W = 960, H = 540, M = 56, PAPER = '#f3f1ec', INK = '#121212', BLK = '#0e0e0e', OR = '#ff5a1f', ORT = '#c93c08', MUTE = '#65625c', LINE = '#d8d4cb';

export async function makePdf(C, out) {
  const S = readStats(C.stats), st = C.stats, ct = C.contact;
  const doc = new PDFDocument({ size: [W, H], margin: 0, autoFirstPage: false, info: { Title: C.shareTitle, Author: 'Duncan Lai' } });
  const done = new Promise((ok, no) => { const s = fs.createWriteStream(out); s.on('finish', ok).on('error', no); doc.on('error', no).pipe(s); });
  doc.registerFont('A', 'src/fonts/anton.ttf'); for (const w of [400, 600, 700]) doc.registerFont('I' + w, `src/fonts/inter-${w}.ttf`);
  const pic = (f, w, h, position = 'top') => sharp('img/' + f).resize(Math.round(w * 2), Math.round(h * 2), { fit: 'cover', position }).jpeg({ quality: 82 }).toBuffer();
  const logo = (f, bg) => sharp('img/' + f).flatten({ background: bg }).png().toBuffer();
  const t = (s, x, y, { f = 'I400', z = 13, c = INK, ...o } = {}) => { doc.font(f).fontSize(z).fillColor(c).text(s, x, y, { lineGap: f === 'A' ? 0 : z * .28, ...o }); return doc.y; };
  const big = (s, x, y, z, c = INK, o = {}) => t(String(s).toUpperCase(), x, y, { f: 'A', z, c, lineBreak: false, ...o });
  const rule = (x, y, w, c = LINE, h = 1) => doc.rect(x, y, w, h).fill(c);
  const page = (bg, label) => { doc.addPage(); doc.rect(0, 0, W, H).fill(bg); const dark = bg === BLK; if (label) { t(label, M, 34, { f: 'I600', z: 11, c: dark ? OR : ORT }); t('Duncan Lai media kit', W - M - 200, 34, { z: 11, c: dark ? '#a5a098' : MUTE, width: 200, align: 'right' }); } };
  const fit = (s, z, w) => { doc.font('A'); while (doc.fontSize(z).widthOfString(s.toUpperCase()) > w) z -= 1; return z; };

  // cover
  page(BLK);
  doc.image(await pic(C.hero.imageWide, 500, H, 'centre'), 460, 0, { width: 500, height: H });
  big('Duncan', M, 128, 128, '#fff'); big('Lai', M, 252, 128, '#fff');
  t('Creator   ·   Host   ·   Personality', M, 104, { f: 'I600', z: 12, c: OR });
  t(C.hero.line, M, 420, { f: 'I600', z: 20, c: '#fff', width: 370 });
  t(`Media kit and rates. Figures updated ${st.updated}.`, M, 478, { z: 12, c: '#cfcac2' });

  // audience
  page(BLK, 'Audience and reach');
  big(`~${st.viewsMillions} million`, M, 78, 90, '#f2f0eb');
  t(`Views across my content (${st.viewsPeriod})`, M, 226, { f: 'I600', z: 14, c: OR });
  t('A highly concentrated Singapore audience — with reach far beyond the follower count.', M, 262, { z: 18, c: '#f2f0eb', width: 360 });
  [[num(st.instagramFollowers) + '+', 'Instagram followers'], [`${st.male} : ${st.female}`, 'Male : female'], [num(st.tiktokFollowers) + '+', 'TikTok followers']].forEach(([a, b], i) => { big(a, M + i * 142, 386, 32, '#f2f0eb'); t(b, M + i * 142, 436, { z: 11, c: '#a5a098' }); });
  const bars = (head, label, rows, y) => { big(head + '%', 540, y, 44, OR); t(label, 540 + doc.font('A').fontSize(44).widthOfString(head + '%') + 14, y + 36, { f: 'I600', z: 12, c: '#f2f0eb' }); y += 78; const m = Math.max(...rows.map(r => r[1])); for (const [k, v] of rows) { t(k, 540, y, { z: 11, c: '#f2f0eb' }); doc.rect(640, y + 4, 200, 6).fill('#2a2a2a'); doc.rect(640, y + 4, 200 * v / m, 6).fill(OR); t(v + '%', 850, y, { z: 11, c: '#cfcac2', width: 54, align: 'right' }); y += 20; } };
  bars(S.sg, 'Singapore audience', st.locations, 62); bars(S.age, 'Aged 25–44', st.ages, 268);
  t(`Views and followers last updated ${st.updated}. Audience breakdown ${st.audienceUpdated}.`, M, 494, { z: 10, c: '#a5a098' });

  // featured collaborations: finished ones only
  for (const c of C.collabs.filter(c => !missing(c).length)) {
    page(PAPER, 'Featured collaboration');
    doc.image(await pic(c.image, 420, H - 76), M, 76, { width: 420, height: H - 76 });
    big(c.brand, 520, 76, fit(c.brand, 44, 384)); let y = 142;
    if (c.campaign) y = t(c.campaign, 520, y, { f: 'I600', z: 16, width: 384 }) + 10;
    for (const [k, v] of [['Objective', c.objective], ['Approach', c.approach]]) { t(k, 520, y, { z: 11, c: MUTE }); y = t(v, 520, y + 17, { z: 14, width: 384 }) + 12; }
    [['views', 'Views'], ['shares', 'Shares'], ['saves', 'Saves']].filter(([k]) => c[k] > 0).forEach(([k, l], i) => { big(num(c[k]), 520 + i * 134, 408, 30); t(l, 520 + i * 134, 452, { z: 11, c: MUTE }); });
    t('See the original post', 520, 484, { f: 'I600', z: 12, c: ORT, link: c.link, underline: true });
  }

  // content
  page(PAPER, 'Content pillars'); big('Content people actually watch.', M, 58, 46);
  const cw = (W - 2 * M - 54) / 4;
  for (const [i, r] of C.content.slice(0, 4).entries()) {
    const x = M + i * (cw + 18); doc.image(await pic(r.image, cw, 224), x, 136, { width: cw, height: 224 });
    big(r.views + ' views', x, 366, 24, r.big ? ORT : INK); t(r.title, x, 404, { f: 'I600', z: 12, width: cw });
    t(r.text, x, 424, { z: 11, c: MUTE, width: cw }); t(r.cta, x, 476, { f: 'I600', z: 11, c: ORT, link: r.link, underline: true });
  }
  t(`All-time views for each post, last updated ${st.updated}.`, M, 504, { z: 10, c: MUTE });

  // about + appearances
  page(PAPER, 'About Duncan'); big('Not one niche.', M, 58, 42); big('One personality.', M, 106, 42);
  t(C.about, 470, 72, { z: 13, width: W - M - 470 });
  for (const [i, r] of C.roles.slice(0, 4).entries()) { const x = M + i * (cw + 18); doc.image(await pic(r.image, cw, 190), x, 204, { width: cw, height: 190 }); big(r.title, x, 402, 20); t(r.text, x, 436, { z: 11, c: MUTE, width: cw }); }

  page(PAPER, 'Hosting and appearances');
  doc.image(await pic('uniqlo.webp', 300, H - 76), M, 76, { width: 300, height: H - 76 });
  big('On camera. On stage.', 396, 60, 42); let ay = 132;
  for (const a of C.appearances) { rule(396, ay, W - M - 396); let lx = 396; for (const [f, bg] of a.logos) { doc.rect(lx, ay + 10, 78, 50).fill(bg); doc.image(await logo(f, bg), lx + 9, ay + 16, { fit: [60, 38], align: 'center', valign: 'center' }); lx += 84; } t(a.title, 662, ay + 12, { f: 'I600', z: 13, width: W - M - 662 }); t(a.text, 662, doc.y, { z: 10.5, c: MUTE, width: W - M - 662 }); ay += 72; }
  t(`Selected brands: ${C.brandStrip.join(', ')}`, 396, ay + 8, { f: 'I600', z: 12 });

  // packages
  page(PAPER, 'Partnership packages'); big('Pick a starting point.', M, 58, 46);
  const pw = (W - 2 * M) / 3; rule(M, 140, W - 2 * M, INK, 2);
  C.packages.forEach((p, i) => {
    const x = M + i * pw, px = x + (i ? 22 : 0), w = pw - (i ? 44 : 22);
    if (p.recommended) { doc.rect(x, 140, pw, 330).fill('#fff'); doc.rect(x, 140, pw, 6).fill(OR); t('Recommended', px, 156, { f: 'I600', z: 12, c: ORT }); }
    big(p.name, px, 176, 30); t(p.line, px, 220, { z: 12, c: MUTE, width: w }); big(money(p.price), px, 240, 48);
    let y = 316; for (const s of p.includes) { rule(px, y, w); const nw = i && !C.packages[i - 1].includes.includes(s); t((nw ? '+ ' : '') + s, px, y + 7, { f: nw || !i ? 'I600' : 'I400', z: 12, c: nw || !i ? INK : MUTE }); y += 30; }
    t(upgradeNote(C.packages, i, C.rates), px, y + 8, { z: 11, width: w });
  });
  t('Open to ' + C.openTo, M, 484, { z: 10.5, c: MUTE, width: W - 2 * M });

  // rates
  page(PAPER, 'Individual rates'); big('Rate card', M, 58, 46); t('All rates in SGD. Starting rates.', W - M - 240, 92, { z: 12, c: MUTE, width: 240, align: 'right' });
  const colw = (W - 2 * M - 48) / 2, ys = [140, 140];
  C.rates.forEach((g, i) => { const k = i ? 1 : 0, x = M + k * (colw + 48); let y = ys[k]; rule(x, y, colw, INK); t(g.group, x, y + 9, { f: 'I600', z: 12, c: ORT }); y += 32;
    for (const r of g.items) { rule(x, y, colw); t(r.name, x, y + 6, { f: 'I600', z: 13 }); if (r.note && r.price != null) { doc.font('I600').fontSize(13); t(r.note, x + doc.widthOfString(r.name) + 10, y + 8, { z: 10.5, c: MUTE }); } big(r.price == null ? 'Custom' : money(r.price) + (r.unit ? '/' + r.unit : ''), x + colw - 120, y + 1, 18, INK, { width: 120, align: 'right' }); y += 31; } ys[k] = y + 12; });
  t(C.disclaimer, M, 474, { z: 10.5, c: MUTE, width: W - 2 * M });

  // contact
  page(BLK);
  doc.image(await sharp('img/sled.webp').resize(1920, 1080, { fit: 'cover' }).modulate({ brightness: .42 }).jpeg({ quality: 80 }).toBuffer(), 0, 0, { width: W, height: H });
  big('Let’s make', M, 130, 88, '#fff'); big('something good.', M, 218, 88, '#fff');
  t('For partnerships, campaigns, hosting and collaborations.', M, 338, { z: 16, c: '#fff' });
  const link = C.siteUrl.replace(/^https?:\/\//, '');
  [['Email', ct.email, 'mailto:' + ct.email], ['Live rates and enquiries', link, C.siteUrl], ['Instagram', ct.instagram[0], ct.instagram[1]], ['TikTok', ct.tiktok[0], ct.tiktok[1]]].forEach(([a, b, l], i) => { const x = M + [0, 260, 480, 640][i]; t(a, x, 410, { z: 11, c: '#cfcac2' }); t(b, x, 428, { f: 'I600', z: 14, c: '#fff', link: l }); });
  doc.end(); await done;
}
