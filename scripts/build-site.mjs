/*
 * Builds docs/index.html from site/app.html by injecting the catalog and the
 * mark, and writes the two files that make the workbench installable: the web
 * app manifest and the service worker that keeps it working offline. The same
 * page is also written to docs/ar.html as the Arabic edition, served at /ar,
 * with robots.txt and sitemap.xml so search engines find both.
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

/* The address the site is served at. docs/CNAME holds the same host. */
export const SITE = 'https://knbcc.3li.info/';

/*
 * What a search engine and a link preview read for each edition. A page in
 * two languages behind one address is indexed in whichever language the
 * crawler happened to render, so the Arabic edition has its own address and
 * each edition names the other. The page sets its tab title from these same
 * words when the reader switches language.
 */
export const HEAD = {
  en: {
    locale: 'en_GB',
    url: SITE,
    title: 'Kuwait NBCC Toolkit | National Basic Cybersecurity Controls',
    description: 'Read, assess and evidence the National Basic Cybersecurity Controls of Kuwait NCSC '
      + 'Decision No. 2 of 2026. Free and open source, it runs in your browser.',
    share: `${CONTROLS.length} controls and ${CATALOG_STATS.checks} checks in one page. Assess readiness against `
      + 'Kuwait NCSC Decision No. 2 of 2026. Nothing you type is sent anywhere.',
    imageAlt: 'The Kuwait NBCC Toolkit mark beside the title of the National Basic Cybersecurity Controls'
  },
  ar: {
    locale: 'ar_KW',
    url: `${SITE}ar`,
    title: 'أدوات الضوابط الوطنية الأساسية للأمن السيبراني في دولة الكويت',
    description: 'أداة مجانية تقيس بها الجهة جاهزيتها للضوابط الوطنية الأساسية للأمن السيبراني في الكويت، '
      + 'الصادرة بالقرار رقم (2) لسنة 2026، وترتب ما بقي من عمل حتى أكتوبر 2027.',
    share: 'كل ضوابط القرار رقم (2) لسنة 2026 وبنودها في صفحة واحدة لقياس الجاهزية، ولا تغادر بياناتك جهازك.',
    imageAlt: 'شعار أدوات الضوابط الوطنية الأساسية للأمن السيبراني بجانب عنوانها'
  }
};

/*
 * The page described for search engines that read structured data: the
 * application, who wrote it, and the instrument it is about. The Decision is
 * named as the subject of the toolkit and never as its publisher.
 */
export function structuredData() {
  const id = (name) => `${SITE}#${name}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': id('site'),
        url: SITE,
        name: 'Kuwait NBCC Toolkit',
        alternateName: 'أدوات الضوابط الوطنية الأساسية للأمن السيبراني',
        inLanguage: ['en', 'ar'],
        publisher: { '@id': id('author') }
      },
      {
        '@type': 'WebApplication',
        '@id': id('app'),
        name: 'Kuwait NBCC Toolkit',
        url: SITE,
        description: HEAD.en.description,
        applicationCategory: 'SecurityApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        inLanguage: ['en', 'ar'],
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'KWD' },
        license: 'https://github.com/SiteQ8/Kuwait-NBCC/blob/main/LICENSE',
        sameAs: 'https://github.com/SiteQ8/Kuwait-NBCC',
        author: { '@id': id('author') },
        about: { '@id': id('decision') }
      },
      {
        '@type': 'Person',
        '@id': id('author'),
        name: 'Ali AlEnezi',
        url: 'https://3li.info',
        sameAs: 'https://github.com/SiteQ8'
      },
      {
        '@type': 'Legislation',
        '@id': id('decision'),
        name: REGULATION.title,
        alternateName: REGULATION.titleAr,
        legislationIdentifier: REGULATION.decision,
        legislationDate: REGULATION.signedOn,
        datePublished: REGULATION.publishedOn,
        legislationJurisdiction: 'Kuwait',
        legislationPassedBy: {
          '@type': 'GovernmentOrganization',
          name: REGULATION.authority,
          alternateName: REGULATION.authorityAr
        }
      }
    ]
  };
}

// Text placed in an attribute or a title element.
const attr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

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
    profileFlags: PROFILE_FLAGS,
    head: { en: { title: HEAD.en.title }, ar: { title: HEAD.ar.title } }
  };
}

/*
 * The report and the invented example, for the page. The page prints the same
 * report as `nbcc report` because it runs the same code. Each module goes into
 * a scope of its own in the page's script, without the comments that take
 * whole lines, and the controls it reads are the ones the page already holds.
 */
const PAGE_MODULES = ['catalog', 'counting', 'theme', 'crosswalk', 'assess', 'plan', 'evidence', 'sheet', 'example'];
const FROM_PAGE = {
  regulation: '{ REGULATION: DATA.regulation, FUNCTIONS: DATA.functions }',
  govern: "{ GOVERN: of('GOV') }",
  identify: "{ IDENTIFY: of('ID') }",
  protect: "{ PROTECT: of('PR') }",
  operate: "{ DETECT: of('DE'), RESPOND: of('RS'), RECOVER: of('RC') }",
  cloud: "{ CLOUD: of('CLD') }"
};
export function buildModules() {
  const parts = PAGE_MODULES.map((name) => {
    const names = new Set();
    const code = readFileSync(resolve(root, `src/${name}.js`), 'utf8')
      .replace(/^[ \t]*\/\*[\s\S]*?\*\/[ \t]*\n/gm, '')
      .replace(/^[ \t]*\/\/.*\n/gm, '')
      .replace(/^import \{([^}]+)\} from '\.\/(?:controls\/)?(\w+)\.js';\n/gm, (_, list, from) => `const {${list}} = TOOL.${from};\n`)
      .replace(/^export \{([^}]+)\};\n/gm, (_, list) => { for (const n of list.split(',')) names.add(n.trim()); return ''; })
      .replace(/^export (const|function) (\w+)/gm, (_, kind, id) => { names.add(id); return `${kind} ${id}`; })
      .replace(/\n{2,}/g, '\n');
    if (/^(import|export)\b/m.test(code)) throw new Error(`src/${name}.js has an import or export the page cannot take.`);
    return `TOOL.${name} = (() => {\n${code.trim()}\nreturn { ${[...names].join(', ')} };\n})();`;
  });
  const out = ["const of = (fn) => DATA.controls.filter((c) => c.fn === fn);",
    `const TOOL = { ${Object.entries(FROM_PAGE).map(([k, v]) => `${k}: ${v}`).join(', ')} };`, ...parts].join('\n');
  if (/<\/script/i.test(out)) throw new Error('A closing script tag in the modules would end the script of the page.');
  return out;
}

// The mark is drawn from scripts/logo.mjs wherever the page shows it.
const MARK = {
  __GATE__: GATE, __DOOR__: DOOR, __VIEWBOX__: VIEWBOX,
  __ICON_SVG__: ICONS.svg, __ICON_PNG__: ICONS.png32, __ICON_APPLE__: ICONS.apple
};

/*
 * The tour and its stylesheet are the same in all the author's tools. A script
 * of their own writes them into the two pages, so the build takes the block it
 * finds in docs/index.html and carries it over as it is.
 */
export function tourBlock() {
  const found = readFileSync(resolve(root, 'docs/index.html'), 'utf8').match(/<!-- guide -->[\s\S]*?<!-- \/guide -->\n/);
  if (!found) throw new Error('docs/index.html has lost the tour between its guide marks.');
  return found[0];
}

/*
 * One edition of the page: 'en' for the root and 'ar' for /ar. The two differ
 * only in the head and in the language the interface opens in, which the page
 * reads from its own html tag.
 */
export function buildSite(edition = 'en') {
  const template = readFileSync(resolve(root, 'site/app.html'), 'utf8');
  const head = HEAD[edition];
  const fill = {
    __TITLE__: head.title,
    __DESCRIPTION__: head.description,
    __SHARE__: head.share,
    __IMAGE_ALT__: head.imageAlt,
    __URL__: head.url,
    __URL_EN__: HEAD.en.url,
    __URL_AR__: HEAD.ar.url,
    __LOCALE__: head.locale,
    __LOCALE_ALT__: HEAD[edition === 'ar' ? 'en' : 'ar'].locale,
    // The masthead is the same in both editions and is filled in here as well
    // as by the script, so a crawler that runs no script still finds a title.
    __MAST_AR__: REGULATION.titleAr,
    __MAST_EN__: REGULATION.title
  };
  for (const key of ['__DATA__', '__LD__', '__MODULES__', ...Object.keys(MARK), ...Object.keys(fill)]) {
    if (!template.includes(key)) {
      throw new Error(`site/app.html no longer contains the ${key} placeholder.`);
    }
  }
  // The payload sits inside a script tag of type application/json, so the only
  // sequence that can break out of it is a literal closing script tag.
  const json = JSON.stringify(buildPayload()).replace(/<\/script/gi, '<\\/script');
  const ld = JSON.stringify(structuredData()).replace(/</g, '\\u003c');
  let html = template;
  for (const [key, value] of Object.entries(MARK)) html = html.split(key).join(value);
  for (const [key, value] of Object.entries(fill)) html = html.split(key).join(attr(value));
  html = html.replace('__LD__', () => ld);
  if (edition === 'ar') {
    const tag = '<html lang="en" dir="ltr">';
    if (html.split(tag).length !== 2) throw new Error('site/app.html no longer opens with one English html tag.');
    html = html.replace(tag, '<html lang="ar" dir="rtl">');
  }
  html = html.replace('__DATA__', () => json).replace('__MODULES__', () => buildModules())
    .replace('</head>', '<link rel="stylesheet" href="about/guide.css">\n</head>');
  const end = html.lastIndexOf('</body>');
  return html.slice(0, end) + tourBlock() + html.slice(end);
}

/* Everything on the site may be indexed, and the sitemap says where it is. */
export function buildRobots() {
  return [
    '# Every page and file of the Kuwait NBCC Toolkit is public and may be indexed.',
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${SITE}sitemap.xml`,
    ''
  ].join('\n');
}

/*
 * Both editions, the About pages and every PDF, each listed with its
 * counterpart in the other language, so a search engine can offer an Arabic
 * reader the Arabic file.
 */
export function buildSitemap() {
  const link = (lang, href) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`;
  const entry = (loc, alternates) => ['  <url>', `    <loc>${loc}</loc>`, ...alternates, '  </url>'].join('\n');
  const editions = [link('en', HEAD.en.url), link('ar', HEAD.ar.url), link('x-default', HEAD.en.url)];
  const about = [link('ar', `${SITE}about/`), link('en', `${SITE}about/en/`)];
  const urls = [entry(HEAD.en.url, editions), entry(HEAD.ar.url, editions),
    entry(`${SITE}about/`, about), entry(`${SITE}about/en/`, about)];
  const pairs = new Map();
  for (const s of readPdfIndex()) pairs.set(s.id, { ...pairs.get(s.id), [s.lang]: SITE + s.file });
  for (const pair of pairs.values()) {
    const langs = Object.keys(pair).sort();
    const alternates = langs.map((l) => link(l, pair[l]));
    for (const l of langs) urls.push(entry(pair[l], alternates));
  }
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    ''
  ].join('\n');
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
  // The film that opens the page is never kept for use offline, only what the
  // workbench needs to open and work.
  return ['./', 'manifest.webmanifest', 'about/guide.css', 'about/guide.js', ICONS.svg, ICONS.png32, ICONS.png192, ICONS.png512,
    ICONS.maskable, ICONS.apple, ...fonts.map((f) => `fonts/${f}`)];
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
    // Each edition is kept under its own address, so /ar opens in Arabic with
    // no connection. Only pages are kept: a PDF opened in a tab is a navigation
    // too, and it must never stand in for the workbench.
    const key = new URL(url.pathname, url.origin).href;
    event.respondWith(fetch(request).then((response) => {
      if (response.ok && (response.headers.get('content-type') || '').includes('text/html')) {
        const copy = response.clone();
        caches.open(VERSION).then((cache) => cache.put(key, copy));
      }
      return response;
    }).catch(() => caches.match(key).then((hit) => hit || caches.match('./'))));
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
  writeFileSync(resolve(root, 'docs/ar.html'), buildSite('ar'), 'utf8');
  writeFileSync(resolve(root, 'docs/manifest.webmanifest'), manifest, 'utf8');
  writeFileSync(resolve(root, 'docs/sw.js'), buildServiceWorker(html, manifest), 'utf8');
  writeFileSync(resolve(root, 'docs/robots.txt'), buildRobots(), 'utf8');
  writeFileSync(resolve(root, 'docs/sitemap.xml'), buildSitemap(), 'utf8');
  process.stdout.write(
    `Built docs/index.html and docs/ar.html  ${Math.round(html.length / 1024)} KB  ${CONTROLS.length} controls, ` +
      `${CONTROLS.reduce((n, c) => n + c.checks.length, 0)} checks, with the manifest, service worker, robots.txt and sitemap\n`
  );
}
