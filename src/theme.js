/*
 * Design tokens shared by the generated report and the web workbench.
 *
 * The palette is the official colours of the State of Kuwait, as its visual
 * identity of November 2024 sets them: Kuwait Blue, the national colour, for
 * the masthead, links and the elapsed window; the green, red and gold of the
 * State emblem for what is met, what is missing and what is partial; black
 * and white for the ink and the paper. Where an official colour is too light
 * to carry small text on white, the text takes a deeper shade of it. Type
 * is IBM Plex Sans Arabic, which carries Latin and Arabic in one family so a
 * bilingual instrument does not change voice when it changes script, with IBM
 * Plex Mono reserved for control identifiers and figures, which genuinely are
 * codes and quantities rather than decoration.
 */

export const TOKENS = {
  ink: '#000000',
  inkSoft: '#1A1F2B',
  paper: '#FFFFFF',
  paperAlt: '#F4F6FA',
  line: '#DDE2EB',
  blue: '#0033A0',
  blueSoft: '#E6EBF6',
  onBlue: '#D5DEF0',
  green: '#007A3D',
  greenSoft: '#E5F5EC',
  ochre: '#7A5C12',
  ochreSoft: '#FAF3E5',
  crimson: '#C8102E',
  crimsonSoft: '#FAE7EA',
  slate: '#525C6E',
  slateSoft: '#5B6577'
};

export const BASE_CSS = `
:root{
  --ink:${TOKENS.ink}; --ink-soft:${TOKENS.inkSoft};
  --paper:${TOKENS.paper}; --paper-alt:${TOKENS.paperAlt};
  --blue:${TOKENS.blue}; --blue-soft:${TOKENS.blueSoft}; --on-blue:${TOKENS.onBlue};
  --line:${TOKENS.line}; --green:${TOKENS.green}; --green-soft:${TOKENS.greenSoft};
  --ochre:${TOKENS.ochre}; --ochre-soft:${TOKENS.ochreSoft};
  --crimson:${TOKENS.crimson}; --crimson-soft:${TOKENS.crimsonSoft};
  --slate:${TOKENS.slate}; --slate-soft:${TOKENS.slateSoft};
  --sans:"IBM Plex Sans Arabic","IBM Plex Sans","Segoe UI",system-ui,-apple-system,sans-serif;
  /* The report is read by a board and handed to a regulator, so it is set in
     the register of the instrument it reports against: a transitional serif
     for the Latin headings and a naskh, the type printed Arabic law uses, for
     the Arabic. The body stays sans, which is easier to work in. */
  --display:"Source Serif 4","Amiri",Georgia,serif;
  --naskh:"Amiri","Noto Naskh Arabic",serif;
  --mono:"IBM Plex Mono",ui-monospace,"SF Mono",Menlo,monospace;
  --r:6px; --maxw:1180px;
}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{
  margin:0; background:var(--paper); color:var(--ink);
  font-family:var(--sans); font-size:16px; line-height:1.6;
  font-feature-settings:"tnum" 0;
}
h1,h2,h3,h4{line-height:1.22; margin:0; font-weight:600; letter-spacing:-0.015em}
h1{font-size:clamp(1.9rem,4.2vw,3rem); font-weight:600}
h2{font-size:clamp(1.3rem,2.4vw,1.7rem)}
h3{font-size:1.05rem}
p{margin:0 0 1em}
a{color:var(--blue); text-underline-offset:3px}
a:focus-visible,button:focus-visible,select:focus-visible,input:focus-visible,summary:focus-visible{
  outline:2.5px solid var(--blue); outline-offset:2px; border-radius:3px;
}
.wrap{max-width:var(--maxw); margin:0 auto; padding:0 24px}
.mono{font-family:var(--mono); font-variant-numeric:tabular-nums}
.num{font-family:var(--mono); font-variant-numeric:tabular-nums; letter-spacing:-0.02em}
.muted{color:var(--slate)}
.cid{
  font-family:var(--mono); font-size:.79rem; font-weight:500; color:var(--slate);
  white-space:nowrap; letter-spacing:-.01em; min-width:5.2rem; display:inline-block;
}
table{border-collapse:collapse; width:100%; font-size:.92rem}
th{text-align:left; font-weight:600; color:var(--slate); padding:9px 12px; border-bottom:1.5px solid var(--line)}
td{padding:10px 12px; border-bottom:1px solid var(--line); vertical-align:top}
tbody tr:last-child td{border-bottom:none}
.pill{
  display:inline-block; padding:2px 9px; border-radius:100px;
  font-size:.76rem; font-weight:600; border:1px solid transparent; white-space:nowrap;
}
.pill-met{background:var(--green-soft); color:var(--green); border-color:#B3E1C6}
.pill-partial{background:var(--ochre-soft); color:var(--ochre); border-color:#E9D6AE}
.pill-gap{background:var(--crimson-soft); color:var(--crimson); border-color:#EFB7C0}
.pill-exception{background:#E6EFFA; color:#0762C8; border-color:#B5CDEE}
.pill-na,.pill-unassessed,.pill-unknown{background:var(--paper-alt); color:var(--slate); border-color:var(--line)}
.bar{height:7px; background:var(--paper-alt); border-radius:100px; overflow:hidden}
.bar > i{display:block; height:100%; border-radius:100px}
@media(prefers-reduced-motion:no-preference){
  .bar > i{transition:width .5s cubic-bezier(.22,.61,.36,1)}
}
@media print{
  body{background:#fff}
  .no-print{display:none !important}
  section{break-inside:avoid}
}
`;

/*
 * The scale mark used for the compliance window. It is the one piece of
 * ornament in the design and it earns its place, because the eighteen month
 * window of Article 7 is the fact that governs every other decision an entity
 * makes about this baseline.
 */
export function windowScaleSVG(status, opts = {}) {
  const w = opts.width || 900;
  const h = 82;
  const padL = 0;
  const padR = 0;
  const track = w - padL - padR;
  const y = 40;
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const pos = clamp(status.elapsedPercent / 100);
  const x = padL + track * pos;

  // A milestone sits at its own share of the window, which is fixed by the
  // Decision rather than by today. elapsedDays + daysRemaining is the milestone
  // measured from publication, whichever side of today it falls on.
  const ticks = status.milestones.map((m) => ({
    ...m,
    frac: clamp((status.elapsedDays + m.daysRemaining) / status.totalDays)
  }));

  // Both ends of the window carry their date and what the date is, because the
  // two dates this instrument fixes beyond argument are its ends. The last gate
  // falls on the deadline itself, so it IS the right end rather than a separate
  // mark printed on top of one.
  const cap = (px, anchor, date, label) => `
    <text x="${px}" y="${y - 20}" text-anchor="${anchor}" font-family="var(--mono)" font-size="10.5" fill="${TOKENS.slateSoft}">${date}</text>
    <text x="${px}" y="${y + 30}" text-anchor="${anchor}" font-family="var(--sans)" font-size="11.5" fill="${TOKENS.slate}">${label}</text>`;

  const atEnd = ticks.filter((m) => m.frac >= 0.999);
  const endLabel = atEnd.length
    ? (opts.lang === 'ar' ? (atEnd[0].nameAr || atEnd[0].name) : atEnd[0].name)
    : (opts.lang === 'ar' ? 'الاستحقاق' : 'due');

  const tickMarkup = ticks
    .filter((m) => m.frac < 0.999)
    .map((m) => {
      const tx = (padL + track * m.frac).toFixed(1);
      return `
    <line x1="${tx}" y1="${y - 10}" x2="${tx}" y2="${y + 10}" stroke="${TOKENS.line}" stroke-width="1.5"/>
    ${cap(tx, 'middle', m.due, opts.lang === 'ar' ? (m.nameAr || m.name) : m.name)}`;
    })
    .join('');

  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet" direction="ltr" style="width:100%;height:auto;display:block;direction:ltr" role="img"
  aria-label="Compliance window from ${status.publishedOn} to ${status.deadline}, ${status.elapsedPercent} percent elapsed">
  <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="${TOKENS.line}" stroke-width="3"/>
  <line x1="${padL}" y1="${y}" x2="${x.toFixed(1)}" y2="${y}" stroke="${TOKENS.blue}" stroke-width="3"/>
  <line x1="${padL + 1}" y1="${y - 14}" x2="${padL + 1}" y2="${y + 14}" stroke="${TOKENS.blue}" stroke-width="2.5"/>
  ${cap(padL, 'start', status.publishedOn, opts.lang === 'ar' ? 'النشر' : 'published')}
  ${tickMarkup}
  <line x1="${w - padR - 1}" y1="${y - 15}" x2="${w - padR - 1}" y2="${y + 15}" stroke="${TOKENS.crimson}" stroke-width="3"/>
  ${cap(w - padR, 'end', status.deadline, endLabel)}
  <line x1="${x.toFixed(1)}" y1="${y - 17}" x2="${x.toFixed(1)}" y2="${y + 17}" stroke="${TOKENS.ink}" stroke-width="2"/>
  <circle cx="${x.toFixed(1)}" cy="${y}" r="4" fill="${TOKENS.ink}"/>
</svg>`;
}

const PILLS = {
  met: ['pill-met', 'Met', 'مستوفى'],
  partial: ['pill-partial', 'Partial', 'جزئي'],
  gap: ['pill-gap', 'Gap', 'فجوة'],
  'covered-by-exception': ['pill-exception', 'Exception', 'مغطى باستثناء'],
  unassessed: ['pill-unassessed', 'Not assessed', 'غير مقيم'],
  'not-applicable': ['pill-na', 'Not applicable', 'لا ينطبق'],
  'out-of-scope': ['pill-na', 'Out of scope', 'خارج النطاق'],
  unknown: ['pill-unknown', 'Not assessed', 'غير مقيم'],
  exception: ['pill-exception', 'Exception', 'استثناء'],
  na: ['pill-na', 'Not applicable', 'لا ينطبق']
};

export function statusPill(state, lang = 'en') {
  const [cls, en, ar] = PILLS[state] || ['pill-unknown', state, state];
  return `<span class="pill ${cls}">${lang === 'ar' ? ar : en}</span>`;
}

/*
 * A score runs from a gap to met, so the ramp runs from the flag red through
 * the emblem gold to the green, and each step between is the even mix of the
 * two official colours either side of it. Every step clears 4.5:1 on the paper.
 */
export function scoreColor(percent) {
  if (percent >= 95) return TOKENS.green;
  if (percent >= 75) return '#3D6B28';
  if (percent >= 50) return TOKENS.ochre;
  if (percent >= 25) return '#A13620';
  return TOKENS.crimson;
}
