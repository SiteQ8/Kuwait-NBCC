/*
 * Builds docs/index.html from site/app.html by injecting the catalog and the
 * mark, and writes the two files that make the workbench installable: the web
 * app manifest and the service worker that keeps it working offline.
 *
 * The site and the command line tool read the same control data, so the page
 * cannot drift from the CLI. Run this after any edit to src/controls, to the
 * crosswalk, to the page or to the mark, and the test suite will fail if any
 * shipped file falls behind.
 */

import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { GATE, DOOR, VIEWBOX, ICONS } from './logo.mjs';

import { REGULATION, FUNCTIONS, CONTROLS, PROFILE_FLAGS } from '../src/catalog.js';
import { ISO_MAP } from '../src/crosswalk.js';
import { PHASES, DEPENDENCIES } from '../src/plan.js';
import { DOCUMENTS } from '../src/drafts.js';
import { ROLES } from '../src/checklists.js';
import { CATALOG_STATS } from '../src/catalog.js';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');

/* What scripts/pdf.mjs printed, from docs/pdf/index.json. */
export function readPdfIndex() {
  return JSON.parse(readFileSync(resolve(root, 'docs/pdf/index.json'), 'utf8')).sheets;
}

export function buildPayload() {
  return {
    regulation: REGULATION,
    functions: FUNCTIONS,
    controls: CONTROLS.map((c) => ({
      id: c.id,
      fn: c.fn,
      title: c.title,
      titleAr: c.titleAr,
      purpose: c.purpose,
      purposeAr: c.purposeAr,
      purposeSource: c.purposeSource,
      requirement: c.requirement,
      requirementAr: c.requirementAr,
      checks: c.checks,
      beyondAnnex: c.beyondAnnex || [],
      nationalObligation: c.nationalObligation || null,
      checksAr: c.checksAr,
      evidence: c.evidence,
      evidenceAr: c.evidenceAr,
      cadence: c.cadence,
      effort: c.effort,
      phase: c.phase,
      appliesWhen: c.appliesWhen,
      crosswalk: c.crosswalk
    })),
    iso: ISO_MAP,
    phases: PHASES.map((p) => ({
      id: p.id,
      name: p.name,
      nameAr: p.nameAr,
      monthsFromPublication: p.monthsFromPublication
    })),
    deps: DEPENDENCIES,
    documents: DOCUMENTS,
    roles: ROLES,
    // The PDFs printed by scripts/pdf.mjs, by file, with their page counts.
    pdfs: Object.fromEntries(readPdfIndex().map((s) => [s.file, s.pages])),
    stats: CATALOG_STATS,
    profileFlags: PROFILE_FLAGS
  };
}

// The mark is drawn from scripts/logo.mjs wherever the page shows it.
const MARK = {
  __GATE__: GATE, __DOOR__: DOOR, __VIEWBOX__: VIEWBOX,
  __ICON_SVG__: ICONS.svg, __ICON_PNG__: ICONS.png32, __ICON_APPLE__: ICONS.apple
};

export function buildSite() {
  const template = readFileSync(resolve(root, 'site/app.html'), 'utf8');
  for (const key of ['__DATA__', ...Object.keys(MARK)]) {
    if (!template.includes(key)) {
      throw new Error(`site/app.html no longer contains the ${key} placeholder.`);
    }
  }
  // The payload sits inside a script tag of type application/json, so the only
  // sequence that can break out of it is a literal closing script tag.
  const json = JSON.stringify(buildPayload()).replace(/<\/script/gi, '<\\/script');
  let html = template;
  for (const [key, value] of Object.entries(MARK)) html = html.split(key).join(value);
  return html.replace('__DATA__', () => json);
}

/* The installed app. Names, colours and icons here are what a phone shows on
   its home screen and while the app opens. */
export function buildManifest() {
  return JSON.stringify({
    name: 'Kuwait NBCC Toolkit',
    short_name: 'Kuwait NBCC',
    description: 'Assess and evidence readiness for the Kuwait National Basic Cybersecurity Controls, '
      + 'Annex (1) to NCSC Decision No. 2 of 2026. Everything stays on this device.',
    id: './',
    start_url: './',
    scope: './',
    display: 'standalone',
    lang: 'en',
    dir: 'auto',
    background_color: '#FFFFFF',
    theme_color: '#FFFFFF',
    categories: ['productivity', 'business', 'utilities'],
    icons: [
      { src: ICONS.png192, sizes: '192x192', type: 'image/png' },
      { src: ICONS.png512, sizes: '512x512', type: 'image/png' },
      { src: ICONS.maskable, sizes: '512x512', type: 'image/png', purpose: 'maskable' }
    ],
    shortcuts: [
      { name: 'Assess', url: './#assess' },
      { name: 'Plan', url: './#plan' }
    ]
  }, null, 2) + '\n';
}

/* Everything the workbench needs to open with no connection. */
export function precacheList() {
  const fonts = readdirSync(resolve(root, 'docs/fonts')).filter((f) => f.endsWith('.woff2')).sort();
  // The cover at the size a phone picks, so the first screen keeps its
  // photograph with no connection. A desktop that wants the large one fetches it.
  return ['./', 'manifest.webmanifest', ICONS.svg, ICONS.png32, ICONS.png192, ICONS.png512,
    ICONS.maskable, ICONS.apple, 'img/gate-1360.avif', ...fonts.map((f) => `fonts/${f}`)];
}

/*
 * The service worker. Its cache name is a digest of every file it keeps, so a
 * change to the page, a font or an icon replaces the whole cache on the next
 * visit. The page itself is fetched from the network first, so a reader who
 * is online always gets the current controls, and the copy kept here is only
 * what opens when there is no connection.
 */
export function buildServiceWorker(html = buildSite(), manifest = buildManifest()) {
  const files = precacheList();
  const hash = createHash('sha256');
  for (const f of files) {
    if (f === './') hash.update(html);
    else if (f === 'manifest.webmanifest') hash.update(manifest);
    else hash.update(readFileSync(resolve(root, 'docs', f)));
  }
  const version = `nbcc-${hash.digest('hex').slice(0, 12)}`;
  return `/* Written by scripts/build-site.mjs. Do not edit; rebuild instead. */
const VERSION = '${version}';
const FILES = ${JSON.stringify(files)};

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((key) => key !== VERSION).map((key) => caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  // The film is fetched by the browser in ranges and is never kept for use
  // offline, so its requests go to the network exactly as the browser made them.
  if (request.destination === 'video' || request.destination === 'audio' || request.headers.has('range')) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then((response) => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(VERSION).then((cache) => cache.put('./', copy));
      }
      return response;
    }).catch(() => caches.match('./')));
    return;
  }
  event.respondWith(caches.match(request, { ignoreSearch: true }).then((hit) => hit || fetch(request)));
});
`;
}

const isMain = process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));
if (isMain) {
  const html = buildSite();
  const manifest = buildManifest();
  writeFileSync(resolve(root, 'docs/index.html'), html, 'utf8');
  writeFileSync(resolve(root, 'docs/manifest.webmanifest'), manifest, 'utf8');
  writeFileSync(resolve(root, 'docs/sw.js'), buildServiceWorker(html, manifest), 'utf8');
  process.stdout.write(
    `Built docs/index.html  ${Math.round(html.length / 1024)} KB  ${CONTROLS.length} controls, ` +
      `${CONTROLS.reduce((n, c) => n + c.checks.length, 0)} checks, with its manifest and service worker\n`
  );
}
