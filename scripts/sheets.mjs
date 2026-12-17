/*
 * The printed sheets: the full field checklist, the checklist of every role
 * and every starter document, each in English and in Arabic, set as A4 pages
 * for print and PDF.
 *
 * The words are the ones the command line writes. Each sheet is the Markdown
 * from src/checklists.js or src/drafts.js, typeset, so a PDF can never say
 * something the tool does not. scripts/pdf.mjs prints the sheets through a
 * browser, which shapes the Arabic properly, and a test checks that every PDF
 * was printed from its sheet as it reads today.
 */

import { createHash } from 'node:crypto';
import { renderChecklist, ROLES } from '../src/checklists.js';
import { renderDraft, DOCUMENTS } from '../src/drafts.js';
import { REGULATION } from '../src/regulation.js';
import { GATE, DOOR, VIEWBOX, COLORS } from './logo.mjs';

export const LANGS = ['en', 'ar'];

/* Every sheet, with the file it prints to under docs/. */
export function sheetList() {
  const out = [];
  for (const lang of LANGS) {
    out.push({ id: 'checklist', kind: 'checklist', lang, file: `pdf/checklist.${lang}.pdf`,
      markdown: () => renderChecklist({ lang }) });
    for (const r of ROLES) {
      out.push({ id: `checklist-${r.id}`, kind: 'role', lang, file: `pdf/checklist-${r.id}.${lang}.pdf`,
        markdown: () => renderChecklist({ role: r.id, lang }) });
    }
    for (const d of DOCUMENTS) {
      out.push({ id: d.id, kind: 'draft', lang, file: `pdf/${d.id}.${lang}.pdf`,
        markdown: () => renderDraft(d.id, { lang }) });
    }
  }
  return out;
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// The Markdown the tool writes uses a small set of marks, and each has one
// printed form: a run of underscores is a line to write on, an empty pair of
// brackets is a box to fill, and an underscored phrase is a quiet aside.
function inline(text) {
  let h = esc(text);
  h = h.replace(/_{6,}/g, '<span class="line"></span>');
  h = h.replace(/\[ \]/g, '<span class="line short"></span>');
  h = h.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  h = h.replace(/(^|[\s(\u00b7])_([^_]+?)_(?=$|[\s.,;:)\u060c])/g, '$1<em>$2</em>');
  return h;
}

function table(rows) {
  const cells = (row) => row.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
  const body = rows.filter((r) => !/^\|\s*-/.test(r)).map(cells);
  const head = body[0].every((c) => !c) ? null : body.shift();
  if (!head) body.shift();
  const cls = head ? '' : ' class="pairs"';
  return `<table${cls}>`
    + (head ? `<thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead>` : '')
    + `<tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

/* The Markdown as HTML, with its title taken out for the masthead. */
export function markdownToHtml(md) {
  const lines = md.split('\n');
  const out = [];
  let title = '';
  let i = 0;
  const take = (test) => {
    const got = [];
    while (i < lines.length && test(lines[i])) got.push(lines[i++]);
    return got;
  };
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i += 1; continue; }
    if (line.startsWith('# ')) { title = line.slice(2); i += 1; continue; }
    if (line.startsWith('## ')) { out.push(`<h2>${inline(line.slice(3))}</h2>`); i += 1; continue; }
    if (line.startsWith('### ')) {
      const text = line.slice(4);
      const m = text.match(/^([A-Z]+-\d+) \u00b7 (.*)$/);
      out.push(m ? `<h3><span class="cid">${m[1]}</span>${inline(m[2])}</h3>` : `<h3>${inline(text)}</h3>`);
      i += 1;
      continue;
    }
    if (/^-{3,}$/.test(line.trim())) { out.push('<hr>'); i += 1; continue; }
    if (line.startsWith('> ')) {
      out.push(`<blockquote>${take((l) => l.startsWith('> ')).map((l) => inline(l.slice(2))).join(' ')}</blockquote>`);
      continue;
    }
    if (line.startsWith('|')) { out.push(table(take((l) => l.startsWith('|')))); continue; }
    if (line.startsWith('- [ ] ')) {
      out.push(`<ul class="ticks">${take((l) => l.startsWith('- [ ] ')).map((l) => `<li>${inline(l.slice(6))}</li>`).join('')}</ul>`);
      continue;
    }
    if (line.startsWith('- ')) {
      out.push(`<ul>${take((l) => l.startsWith('- ')).map((l) => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`);
      continue;
    }
    if (/^\d+\. /.test(line)) {
      out.push(`<ol>${take((l) => /^\d+\. /.test(l)).map((l) => `<li>${inline(l.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`);
      continue;
    }
    const para = take((l) => l.trim() && !/^(#|>|\||- |\d+\. |-{3,})/.test(l));
    out.push(`<p>${inline(para.join(' '))}</p>`);
  }
  return { title, body: out.join('\n') };
}

const WORDS = {
  en: {
    toolkit: 'Kuwait NBCC Toolkit',
    cite: `Annex (1) to ${REGULATION.decision}, issued by the ${REGULATION.authority}`,
    page: 'counter(page) " of " counter(pages)'
  },
  ar: {
    toolkit: 'أدوات الضوابط الوطنية الأساسية للأمن السيبراني',
    cite: `الملحق الأول من ${REGULATION.decisionAr}، الصادر عن ${REGULATION.authorityAr}`,
    page: 'counter(page) " من " counter(pages)'
  }
};

const FACES = [
  ['Plex', 400, 'plex-sans-arabic-400-latin'], ['Plex', 500, 'plex-sans-arabic-500-latin'],
  ['Plex', 600, 'plex-sans-arabic-600-latin'], ['Plex', 400, 'plex-sans-arabic-400-arabic'],
  ['Plex', 500, 'plex-sans-arabic-500-arabic'], ['Plex', 600, 'plex-sans-arabic-600-arabic'],
  ['SourceSerif', 600, 'source-serif-4-600-latin'], ['Naskh', 700, 'amiri-700-arabic'],
  ['Naskh', 700, 'amiri-700-latin'], ['Mono', 400, 'plex-mono-400-latin'], ['Mono', 500, 'plex-mono-500-latin']
];

/* One sheet as a complete HTML page. Fonts are named relative to docs/, where
   scripts/pdf.mjs opens the page. */
export function sheetHTML(sheet) {
  const { title, body } = markdownToHtml(sheet.markdown());
  const w = WORDS[sheet.lang];
  const ar = sheet.lang === 'ar';
  const faces = FACES.map(([family, weight, file]) => {
    const range = file.endsWith('-arabic') ? ';unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F' : '';
    return `@font-face{font-family:${family};font-weight:${weight};src:url(fonts/${file}.woff2)${range}}`;
  }).join('\n');
  const css = `${faces}
@page{size:A4;margin:18mm 16mm 20mm;
  @bottom-${ar ? 'right' : 'left'}{content:"knbcc.3li.info";font:400 7.5pt Plex;color:#525C6E}
  @bottom-${ar ? 'left' : 'right'}{content:${w.page};font:400 7.5pt Plex;color:#525C6E}}
:root{--blue:${COLORS.blue};--gold:${COLORS.gold};--ink:${COLORS.ink};--slate:#525C6E;--rule:#C5CDDA;--tint:#F4F6FA}
*{box-sizing:border-box}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;font:400 9.5pt/1.55 Plex,sans-serif;color:var(--ink)}
.head{display:flex;align-items:center;gap:3mm;color:var(--slate);font-size:8pt}
.head svg{width:15mm;height:10mm;flex:none}
.head b{display:block;color:var(--ink);font-weight:600;font-size:9pt}
h1{font:${ar ? 700 : 600} 21pt/1.3 ${ar ? 'Naskh' : 'SourceSerif'},serif;margin:9mm 0 2mm}
.cite{color:var(--slate);font-size:8.5pt;margin:0}
.rule,hr{border:0;border-top:2.6pt double var(--ink);margin:5mm 0 6mm}
h2{font:${ar ? 700 : 600} 13.5pt/1.35 ${ar ? 'Naskh' : 'SourceSerif'},serif;margin:7mm 0 2mm;break-after:avoid}
h3{font-weight:600;font-size:10.5pt;margin:5mm 0 1.5mm;padding-top:3mm;border-top:.6pt solid var(--rule);break-after:avoid}
h3 .cid{font:500 9.5pt Mono,monospace;color:var(--blue);margin-inline-end:2.5mm}
h2+h3{border-top:0;padding-top:0}
p{margin:1.5mm 0 2.5mm}
em{font-style:${ar ? 'normal' : 'italic'};color:var(--slate)}
strong{font-weight:600}
blockquote{margin:3mm 0 4mm;padding:2.5mm 4mm;border-inline-start:2pt solid var(--gold);background:var(--tint)}
ul,ol{margin:1.5mm 0 3mm;padding-inline-start:5.5mm}
li{margin:.8mm 0;break-inside:avoid}
ul.ticks{list-style:none;padding:0}
ul.ticks li{position:relative;padding-inline-start:6.5mm}
ul.ticks li::before{content:"";position:absolute;inset-inline-start:0;top:.9mm;width:3.3mm;height:3.3mm;border:.75pt solid var(--ink);border-radius:.5mm}
.line{display:inline-block;min-width:34mm;height:3.6mm;border-bottom:.6pt solid var(--ink);vertical-align:-1mm}
.line.short{min-width:28mm}
table{width:100%;border-collapse:collapse;margin:2mm 0 4mm;font-size:9pt}
th,td{text-align:start;vertical-align:top;padding:1.8mm 2mm;border-bottom:.6pt solid var(--rule)}
th{font-weight:600;color:var(--slate)}
table.pairs td:first-child{width:38%;color:var(--slate)}
td .line{min-width:100%}
`;
  const mark = `<svg viewBox="${VIEWBOX}" aria-hidden="true"><path fill="${COLORS.blue}" d="${GATE}"/><path fill="${COLORS.gold}" d="${DOOR}"/></svg>`;
  return `<!doctype html>
<html lang="${sheet.lang}" dir="${ar ? 'rtl' : 'ltr'}"><head><meta charset="utf-8">
<title>${esc(title)}</title>
<style>${css}</style></head><body>
<div class="head">${mark}<span><b>${esc(w.toolkit)}</b>knbcc.3li.info</span></div>
<h1>${inline(title)}</h1>
<p class="cite">${esc(w.cite)}</p>
<div class="rule"></div>
${body}
</body></html>
`;
}

/* What a printed PDF records about the sheet it came from. */
export function sheetSource(sheet) {
  return createHash('sha256').update(sheetHTML(sheet)).digest('hex').slice(0, 16);
}
