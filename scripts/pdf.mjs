/*
 * Prints every sheet in scripts/sheets.mjs to a PDF under docs/pdf, through a
 * browser, so the Arabic is shaped and the fonts are the site's own. It needs
 * Playwright and its Chromium, which the toolkit itself does not depend on:
 *
 *   npm install --no-save playwright && npx playwright install chromium
 *   node scripts/pdf.mjs
 *
 * It writes docs/pdf/index.json beside the files, recording for each PDF the
 * sheet it was printed from, and a test fails when a sheet has changed since.
 */

import { writeFileSync, readFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve, basename } from 'node:path';
import { sheetList, sheetHTML, sheetSource } from './sheets.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const docs = resolve(root, 'docs');

let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch {
  process.stderr.write('scripts/pdf.mjs needs Playwright: npm install --no-save playwright && npx playwright install chromium\n');
  process.exit(1);
}

mkdirSync(resolve(docs, 'pdf'), { recursive: true });
const browser = await chromium.launch(process.env.CI || process.getuid?.() === 0 ? { args: ['--no-sandbox'] } : {});
const page = await browser.newPage();
const scratch = resolve(docs, '.sheet.html');
const index = [];
try {
  for (const sheet of sheetList()) {
    writeFileSync(scratch, sheetHTML(sheet), 'utf8');
    await page.goto(pathToFileURL(scratch).href, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const out = resolve(docs, sheet.file);
    await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
    const bytes = readFileSync(out);
    const pages = (bytes.toString('latin1').match(/\/Type\s*\/Page(?![s\w])/g) || []).length;
    index.push({ file: sheet.file, id: sheet.id, kind: sheet.kind, lang: sheet.lang, pages, bytes: bytes.length, source: sheetSource(sheet) });
    process.stdout.write(`wrote docs/${sheet.file}  ${pages} pages\n`);
  }
} finally {
  rmSync(scratch, { force: true });
  await browser.close();
}

// PDFs of a sheet that no longer exists go, so the site serves what the tool
// still writes and nothing else.
const keep = new Set(index.map((s) => basename(s.file)).concat('index.json'));
for (const f of readdirSync(resolve(docs, 'pdf'))) {
  if (!keep.has(f)) { rmSync(resolve(docs, 'pdf', f)); process.stdout.write(`removed docs/pdf/${f}\n`); }
}
writeFileSync(resolve(docs, 'pdf/index.json'), `${JSON.stringify({ sheets: index }, null, 1)}\n`, 'utf8');
process.stdout.write('wrote docs/pdf/index.json\n');
