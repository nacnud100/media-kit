// Small helpers used by the page, the package builder and the PDF.
export const money = n => 'S$' + Number(n).toLocaleString('en-SG');
export const num = n => Number(n).toLocaleString('en-SG');
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function readStats(s) {
  const sgChart = s.locations[0][1];
  const ageChart = Math.round(s.ages.filter(([a]) => /^(25|35)/.test(a)).reduce((t, a) => t + a[1], 0) * 10) / 10;
  const sg = s.singaporeHeadline === 'auto' ? sgChart : s.singaporeHeadline;
  const age = s.age25to44Headline === 'auto' ? ageChart : s.age25to44Headline;
  const warnings = [];
  if (sg !== sgChart) warnings.push(`Singapore headline says ${sg}% but the chart says ${sgChart}%`);
  if (age !== ageChart) warnings.push(`Age 25–44 headline says ${age}% but the chart adds up to ${ageChart}%`);
  return { sg, age, warnings };
}

export const missing = c => [
  !c.confirmed && 'your confirmation', !c.image && 'thumbnail', !c.objective && 'objective',
  !c.approach && 'creative approach', !(c.views > 0) && 'views', !c.link && 'link',
].filter(Boolean);

// "S$200 more than Essential" is worked out from the prices, never typed by hand.
export function upgradeNote(pkgs, i, rates) {
  if (!i) return '';
  const p = pkgs[i], prev = pkgs[i - 1], diff = p.price - prev.price;
  const added = p.covers.filter(id => !prev.covers.includes(id)).map(id => rates.flatMap(g => g.items).find(r => r.id === id)).filter(Boolean);
  const worth = added.reduce((t, r) => t + (r.price || 0), 0);
  const what = p.includes.filter(x => !prev.includes.includes(x)).map(x => x.replace(/^TikTok/, 'a TikTok').replace(/^Up/, 'up')).join(' and ');
  return `${money(diff)} more than ${prev.name}. Adds ${what}${worth > diff ? ` (${money(worth)} on their own)` : ''}.`;
}
