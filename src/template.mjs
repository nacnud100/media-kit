import { money, num, esc, readStats, missing, upgradeNote } from './shared.mjs';

export function page(C, { size, css, js, drafts, pdf }) {
  const S = readStats(C.stats), st = C.stats, ct = C.contact;
  const img = (f, alt, attrs = '') => { const d = size(f); return `<img src="img/${esc(f)}" alt="${esc(alt)}"${d ? ` width="${d[0]}" height="${d[1]}"` : ''} loading="lazy" decoding="async" ${attrs}>`; };
  const collabs = C.collabs.filter(c => drafts || !missing(c).length);
  const top = a => Math.max(...a.map(r => r[1]));
  const bars = a => a.map(([k, v]) => `<div class="row"><span>${esc(k)}</span><i><b style="--w:${(v / top(a)).toFixed(4)}"></b></i><span>${v}%</span></div>`).join('');
  const all = C.rates.flatMap(g => g.items);
  const from = g => { const p = g.items.filter(i => i.price != null); if (!p.length) return 'Custom'; const m = p.reduce((a, b) => a.price <= b.price ? a : b); return 'From ' + money(m.price) + (m.unit ? '/' + m.unit : ''); };
  const work = collabs.length ? 'collabs' : 'content';
  const socials = `<div class="socials"><a href="${ct.instagram[1]}" target="_blank" rel="noopener">Instagram ${esc(ct.instagram[0])}</a><a href="${ct.tiktok[1]}" target="_blank" rel="noopener">TikTok ${esc(ct.tiktok[0])}</a></div>`;
  const pdfLink = (cls = 'link') => pdf ? `<a class="${cls}" href="${pdf}" target="_blank" rel="noopener">Download the PDF version</a>` : '';
  const url = C.siteUrl.replace(/\/$/, '');
  const data = { packages: C.packages.map(({ id, name, price, covers }) => ({ id, name, price, covers })), rates: all.map(({ id, name, price, max, unit, start }) => ({ id, name, price, max, unit, start })), email: ct.email, formKey: C.formKey };

  return `<!DOCTYPE html>
<html lang="en-SG">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(C.shareTitle)}</title>
<meta name="description" content="${esc(C.shareText)}">
<link rel="canonical" href="${url}/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Duncan Lai">
<meta property="og:url" content="${url}/">
<meta property="og:title" content="${esc(C.shareTitle)}">
<meta property="og:description" content="${esc(C.shareText)}">
<meta property="og:image" content="${url}/share.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Duncan Lai, creator and host in Singapore">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath fill='%230e0e0e' d='M0 0h32v32H0z'/%3E%3Cpath fill='%23ff5a1f' fill-rule='evenodd' d='M9 6h7c5 0 7 3 7 7v6c0 4-2 7-7 7H9zm5 4v12h1c2 0 3-1 3-3v-6c0-2-1-3-3-3z'/%3E%3C/svg%3E">
<meta name="theme-color" content="#0e0e0e">
<link rel="preload" href="fonts/anton.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" as="image" href="img/${C.hero.imagePhone}" media="(max-width:760px)" fetchpriority="high">
<link rel="preload" as="image" href="img/${C.hero.imageWide}" media="(min-width:761px)" fetchpriority="high">
<style>${css}</style>
</head>
<body>
<a class="skip" href="#audience">Skip to content</a>
<nav aria-label="Main"><div class="wrap"><b>DUNCAN LAI</b><a class="wide" href="#audience">Audience</a><a class="wide" href="#${work}">Work</a><a class="wide" href="#about">About</a><a href="#rates">Rates</a><a class="cta" href="#enquire" data-open>Work with me</a></div></nav>

<header class="hero">
  <picture><source media="(max-width:760px)" srcset="img/${C.hero.imagePhone}"><img src="img/${C.hero.imageWide}" alt="Duncan Lai in a black tuxedo, raising a glass at a bar" fetchpriority="high"></picture>
  <div class="copy">
    <div class="roles"><span>Creator</span><span>Host</span><span>Personality</span></div>
    <h1>Duncan <br>Lai</h1>
    <p class="tag">${esc(C.hero.line)}</p>
    <p class="sub">${esc(C.hero.sub)}</p>
    <div class="btns"><a class="btn or" href="#${work}">Explore my work</a><a class="btn ghost" href="#rates">View rates</a></div>
  </div>
</header>

<section class="strip" aria-label="Selected brands"><div class="wrap"><span>Selected brands</span><ul>${C.brandStrip.map(b => `<li>${esc(b)}</li>`).join('')}</ul></div></section>

<section class="band dark" id="audience"><div class="wrap aud">
  <div>
    <div class="lbl">The audience</div>
    <div class="huge big">~<span data-count="${st.viewsMillions}">${st.viewsMillions}</span> million</div>
    <div class="lbl views">Views across my content (${esc(st.viewsPeriod)})</div>
    <p class="lead">A highly concentrated Singapore audience — with reach far beyond the follower count.</p>
    <div class="mini">
      <div><div class="big"><span data-count="${st.instagramFollowers}">${num(st.instagramFollowers)}</span>+</div><small>Instagram followers</small></div>
      <div><div class="big">${st.male} : ${st.female}</div><small>Male : female</small></div>
      <div><div class="big"><span data-count="${st.tiktokFollowers}">${num(st.tiktokFollowers)}</span>+</div><small>TikTok followers</small></div>
    </div>
  </div>
  <div class="bars">
    <div><div class="bh"><span class="big">${S.sg}%</span><span class="lbl">Singapore audience</span></div><p class="so">Local reach for local brands.</p>${bars(st.locations)}</div>
    <div><div class="bh"><span class="big">${S.age}%</span><span class="lbl">Aged 25–44</span></div><p class="so">Young working adults with spending power.</p>${bars(st.ages)}</div>
  </div>
  <p class="asof">Views and followers last updated ${esc(st.updated)}. Audience breakdown ${esc(st.audienceUpdated)}.</p>
</div></section>
${collabs.length ? `
<section class="band" id="collabs"><div class="wrap">
  <div class="head"><div><div class="lbl">Featured collaborations</div><h2>The brief, the idea, the result.</h2></div></div>
  ${collabs.map(c => { const m = missing(c); const d = (v, t) => esc(v) || `<em>${t} to be added</em>`; return `<article class="case${m.length ? ' draft' : ''}">
    <${c.link ? `a href="${esc(c.link)}" target="_blank" rel="noopener"` : 'div'} class="ph">${c.image ? img(c.image, `${c.brand} campaign`) : '<span>Campaign thumbnail</span>'}</${c.link ? 'a' : 'div'}>
    <div class="tx">
      ${m.length ? `<p class="flag">Draft, hidden on the live site. Needs: ${m.join(', ')}.</p>` : ''}
      ${c.logo ? img(c.logo, c.brand, 'class="blogo"') : `<div class="bname">${esc(c.brand)}</div>`}
      ${c.campaign ? `<h3>${esc(c.campaign)}</h3>` : ''}
      <dl><dt>Objective</dt><dd>${d(c.objective, 'Objective')}</dd><dt>Approach</dt><dd>${d(c.approach, 'Creative approach')}</dd></dl>
      <div class="res">${[['views', 'Views'], ['shares', 'Shares'], ['saves', 'Saves']].filter(([k]) => c[k] > 0 || m.length).map(([k, t]) => `<div><div class="big">${c[k] > 0 ? num(c[k]) : '–'}</div><small>${t}</small></div>`).join('')}</div>
      ${c.link ? `<a class="link" href="${esc(c.link)}" target="_blank" rel="noopener">See the original post</a>` : ''}
    </div></article>`; }).join('')}
</div></section>` : ''}

<section class="band" id="content"><div class="wrap">
  <div class="head"><div><div class="lbl">Content pillars</div><h2>Content people actually watch.</h2></div><p class="mute">Different topics. Same personality. Tap any card to watch it.</p></div>
  <div class="rail" tabindex="0" role="group" aria-label="Content examples, scroll sideways">${C.content.map(r => `<a class="reel" href="${esc(r.link)}" target="_blank" rel="noopener"><div class="ph">${img(r.image, r.title)}<div class="cap"><small>${esc(r.title)}</small><div class="big${r.big ? ' or' : ''}">${esc(r.views)} views</div></div></div><h3>${esc(r.pillar)}</h3><p>${esc(r.text)}</p><u>${esc(r.cta)}</u></a>`).join('')}</div>
  <p class="asof">Views shown are all-time totals for each post, last updated ${esc(st.updated)}.</p>
</div></section>

<section class="band line" id="about"><div class="wrap">
  <div class="split"><div><div class="lbl">Who is Duncan</div><h2>Not one niche.<br>One personality.</h2></div><p>${esc(C.about)}</p></div>
  <div class="grid4">${C.roles.map(r => `<div class="tile">${img(r.image, r.title)}<h3>${esc(r.title)}</h3><p>${esc(r.text)}</p></div>`).join('')}</div>
</div></section>

<section class="brands line" id="hosting">
  <div class="ph" role="img" aria-label="Duncan at UNIQLO LifeWear Week 2026"></div>
  <div class="band"><div class="inner">
    <div class="lbl">Hosting &amp; appearances</div>
    <h2>On camera.<br>On stage.</h2>
    <div class="apps">${C.appearances.map(a => `<div class="show"><div class="lg" style="--n:${a.logos.length}">${a.logos.map(([f, c, n]) => `<figure style="background:${c}">${img(f, n)}</figure>`).join('')}</div><div><b>${esc(a.title)}</b><span>${esc(a.text)}</span></div></div>`).join('')}</div>
  </div></div>
</section>

<section class="band line" id="rates"><div class="wrap">
  <div class="head"><div><div class="lbl">Partnership packages</div><h2>Pick a starting point.</h2></div><p class="mute">Choose one package, add anything else you need, and send it over in one go. All rates in SGD, starting rates.</p></div>
  <p class="fit"><b>Open to</b> ${esc(C.openTo)}</p>
  <div class="pkgs" role="group" aria-label="Packages, choose one">${C.packages.map((p, i) => { const prev = C.packages[i - 1]; return `<article class="pkg${p.recommended ? ' rec' : ''}" data-pkg="${p.id}">
    <div class="ptop">${p.recommended ? 'Recommended' : ''}</div>
    <h3>${esc(p.name)}</h3><p class="pl">${esc(p.line)}</p>
    <div class="price">${money(p.price)}</div>
    <ul>${p.includes.map(x => `<li${prev && !prev.includes.includes(x) ? ' class="new"' : ''}>${esc(x)}</li>`).join('')}</ul>
    <p class="up">${esc(upgradeNote(C.packages, i, C.rates))}</p>
    <button type="button" class="btn ${p.recommended ? 'or' : 'line'}" data-pick="${p.id}" aria-pressed="false">Choose ${esc(p.name)}</button></article>`; }).join('')}</div>

  <div class="sub2"><h3>Individual rates</h3><p class="mute">Book these on their own, or add them to a package.</p></div>
  <div class="groups">${C.rates.map((g, i) => `<details${i ? '' : ' open'}><summary><span>${esc(g.group)}</span><em>${from(g)}</em></summary>${g.items.map(r => `<div class="item" data-id="${r.id}"><div class="nm"><b>${esc(r.name)}</b><small>${esc(r.note)}</small><small class="inc" hidden></small></div><span class="pr">${r.price == null ? 'Custom' : money(r.price) + (r.unit ? '/' + r.unit : '')}</span><div class="qty"></div></div>`).join('')}${i ? '' : `<p class="combo">Reel + TikTok and Reel + TikTok + Stories are the ${C.packages.slice(1).map(p => `${esc(p.name)} (${money(p.price)})`).join(' and ')} packages above.</p>`}</details>`).join('')}</div>
  <p class="fine">${esc(C.disclaimer)}</p>
  ${pdf ? `<p class="pdfline">Need to pass this around internally? ${pdfLink()}</p>` : ''}
  <div class="tray" id="tray"><div class="review" id="review" hidden></div><p class="msg" id="msg" role="status"></p>
    <div class="bar"><button type="button" class="sum" id="sum" aria-expanded="false" aria-controls="review"></button><button class="btn or" type="button" data-open>Enquire</button></div></div>
</div></section>

<section class="band dark" id="enquire"><div class="wrap enq">
  <aside>
    <div class="lbl">Ways to work together</div>
    <h2>Let’s make something people want to watch.</h2>
    <p class="mute">Send a package, or just tell me what you have in mind. I’ll come back with ideas and a proposal.</p>
    <div class="direct"><small>Prefer to email me directly?</small><a href="mailto:${ct.email}">${ct.email}</a><button type="button" class="mini-btn" data-copyemail>Copy address</button></div>
    ${pdfLink()}
    ${socials}
  </aside>
  <div id="box"><div class="sheethead"><h3 id="boxt" tabindex="-1">Send an enquiry</h3><button type="button" class="x" id="closebox" aria-label="Close">×</button></div>
    <form id="f" novalidate>
      <div class="picked" id="picked"></div>
      <div class="two"><label>Your name<input id="nm" name="name" autocomplete="name" required></label><label>Brand or company<input id="br" name="brand" autocomplete="organization" required></label></div>
      <label>Work email<input id="em" name="email" type="email" inputmode="email" autocomplete="email" required></label>
      <label><span>What are you planning? <i>Optional</i></span><textarea id="ms" name="message" placeholder="Product, goal, key dates. Rough notes are fine."></textarea></label>
      <label id="bgw"><span>Budget range <i>Optional</i></span><select id="bg" name="budget"><option value="">Not sure yet</option><option>Under S$1,000</option><option>S$1,000 – S$3,000</option><option>S$3,000 – S$6,000</option><option>S$6,000+</option></select></label>
      <input class="hp" type="checkbox" name="botcheck" id="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <p class="err" id="err" role="alert"></p>
      <button class="btn or" type="submit" id="send">${C.formKey ? 'Send enquiry' : 'Prepare my enquiry'}</button>
    </form>
    <div class="done" id="sent" tabindex="-1"><h3>Sent. Thank you.</h3><p>Your enquiry is with me. I’ll reply to the email you gave.</p></div>
    <div class="done" id="done" tabindex="-1">
      <h3 id="doneh">Almost there. Send it to Duncan.</h3>
      <p class="mute" id="donep">Your message is ready. Pick how you’d like to send it.</p>
      <pre id="out"></pre>
      <div class="btns"><a class="btn or" id="mailapp" href="#">Send by email</a><a class="btn line" id="mail" href="#" target="_blank" rel="noopener">Send via Gmail</a><button class="btn line" id="copy" type="button">Copy message</button></div>
      <p class="mute sm">Email not opening? Copy the message and send it to <b>${ct.email}</b>. <button type="button" class="mini-btn" id="edit">Edit enquiry</button></p>
    </div>
  </div>
</div></section>
<div id="scrim"></div>

<footer class="end band"><div class="wrap">
  <h2>Let’s make<br>something good.</h2>
  <p>For partnerships, campaigns, hosting and collaborations.</p>
  <div class="btns"><button class="btn or" type="button" data-open>Work with me</button>${pdfLink('btn ghost')}</div>
  ${socials}
</div></footer>
<script>const DATA=${JSON.stringify(data).replace(/</g, '\\u003c')};
${js}</script>
</body>
</html>`;
}
