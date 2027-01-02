/* ============================================================
   Kenshi Wiki - Static Prerender Build
   Generates a real HTML file for every route, with route-
   specific head meta and JSON-LD, plus main content and both
   sidebars pre-rendered for crawlers. Also writes sitemap.xml.
   Usage:  node build.js
   ============================================================ */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = __dirname;
const PARTIAL_DIR = path.join(ROOT, 'partials');

function readPartial(name) {
  return fs.readFileSync(path.join(PARTIAL_DIR, name), 'utf8').trim();
}

const PARTIALS = {
  header: readPartial('header.html'),
  emergencyBar: readPartial('emergency-bar.html'),
  leftSidebar: readPartial('sidebar-left.html'),
  rightSidebar: readPartial('sidebar-right.html'),
  footer: readPartial('footer.html'),
  loadingBuffer: readPartial('loading-buffer.html')
};

function mkEl() {
  const el = {
    _html: '', _text: '', dataset: {}, style: {}, attributes: {},
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    set innerHTML(v) { this._html = String(v); },
    get innerHTML() { return this._html; },
    set textContent(v) { this._text = String(v); },
    get textContent() { return this._text; },
    setAttribute(k, v) { this.attributes[k] = v; },
    getAttribute(k) { return this.attributes[k] || null; },
    addEventListener() {}, removeEventListener() {},
    querySelector() { return mkEl(); }, querySelectorAll() { return []; },
    appendChild() {}, removeChild() {}, remove() {},
    focus() {}, blur() {}, closest() { return null; },
    set onclick(f) {}, set oninput(f) {}, set onfocus(f) {}
  };
  return el;
}
const els = {};
['main', 'leftNav', 'rightNav', 'searchInput', 'searchResults', 'menuToggle'].forEach(function (id) {
  els[id] = mkEl();
});
const headEl = mkEl();
global.document = {
  getElementById: function (id) { return els[id] || null; },
  querySelector: function () { return mkEl(); },
  querySelectorAll: function () { return []; },
  addEventListener: function () {},
  createElement: function () { return mkEl(); },
  get activeElement() { return mkEl(); },
  head: headEl
};
global.localStorage = { getItem: function () { return null; }, setItem: function () {}, removeItem: function () {} };
global.history = { pushState: function () {} };
let CURRENT = '/';
global.location = { get pathname() { return CURRENT; }, origin: 'https://kenshi.gamewikihub.com' };
global.window = { addEventListener: function () {}, scrollTo: function () {}, adsbygoogle: [], __KW_PRERENDER__: true };
global.URL = URL;
global.setTimeout = function () {};

[
  'core', 'guides', 'factions', 'regions', 'cities', 'skills', 'weapons',
  'armor', 'races', 'baseBuilding', 'mods', 'lore', 'creatures', 'search-index'
].forEach(function (chunk) {
  require('./js/data/' + chunk + '.js');
});
require('./js/meta.js');
global.window.WikiMeta = window.WikiMeta;
const D = window.WikiData;
const M = window.WikiMeta;
const APP = require.resolve('./js/app.js');

function escAttr(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/"/g, '&quot;')
    .replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escText(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderRoute(route) {
  CURRENT = route;
  delete require.cache[APP];
  els.main._html = '';
  els.leftNav._html = '';
  els.rightNav._html = '';
  require('./js/app.js');
  return { main: els.main._html, leftNav: els.leftNav._html, rightNav: els.rightNav._html };
}

function headBlock(route) {
  const seo = M.seoFor(route);
  const tags = [
    '<title>' + escText(seo.title) + '</title>',
    '<meta name="description" content="' + escAttr(seo.description) + '" />',
    '<meta name="keywords" content="' + escAttr((seo.keywords || []).join(', ')) + '" />',
    '<link rel="canonical" href="' + escAttr(seo.canonical) + '" />',
    ...(route === '/' ? ['<link rel="alternate" type="application/rss+xml" title="GameWikiHub news" href="https://gamewikihub.com/news/feed.xml" />'] : []),
    '<meta property="og:site_name" content="Kenshi Survival Wiki" />',
    '<meta property="og:title" content="' + escAttr(seo.ogTitle) + '" />',
    '<meta property="og:description" content="' + escAttr(seo.ogDescription) + '" />',
    '<meta property="og:type" content="' + escAttr(seo.ogType) + '" />',
    '<meta property="og:url" content="' + escAttr(seo.canonical) + '" />',
    '<meta property="og:image" content="' + escAttr(seo.ogImage) + '" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    '<meta name="twitter:title" content="' + escAttr(seo.ogTitle) + '" />',
    '<meta name="twitter:description" content="' + escAttr(seo.ogDescription) + '" />',
    '<meta name="twitter:image" content="' + escAttr(seo.ogImage) + '" />'
  ];
  return '    ' + tags.join('\n    ');
}

function jsonLdBlock(route) {
  return '<script type="application/ld+json" id="kw-jsonld">' + JSON.stringify(M.jsonLdFor(route)) + '</script>';
}

// Directory pages are served at the trailing-slash URL. Leave files and fragments intact.
function directPageLinks(html) {
  return html.replace(/(<a\b[^>]*?\shref=["'])(\/[\w-]+(?:\/[\w-]+)*)(?=["'?#])/gi, '$1$2/');
}

// Section links use the article's own headings, including in a script-free browser.
// Use the site's general social card for these guides instead of a misleading scene.
const chapterGuides = new Set([
  "/guides/night-travel",
  "/guides/best-money-making-methods",
  "/factions/united-cities",
  "/factions/skeleton-bandits",
  "/factions/hivers",
  "/regions/fog-islands",
  "/cities/the-hub",
  "/cities/heft",
  "/cities/flats-lagoon",
  "/armor/light-armor",
  "/lore/skeleton-history",
  "/guides/injury-recovery",
  "/guides/smuggling",
  "/cities/admag",
  "/cities/catun",
  "/armor/medium-armor",
  "/armor/robotic-limbs",
  "/base-building/power-systems",
  "/base-building/turret-meta",
  "/cities/mongrel",
  "/cities/shark",
  "/base-building/water-problems",
  "/guides/avoiding-beak-things",
  "/cities/blister-hill",
  "/cities/black-scratch",
  "/base-building/farming-systems",
  "/base-building/wall-design",
  "/guides/hashish-trading",
  "/guides/heavy-armor-guide",
  "/armor/heavy-armor",
  "/armor/helmets",
  "/guides/anti-bandit-strategies",
  "/factions/tech-hunters"
]);
function guideMap(route, html) {
  if (!chapterGuides.has(route)) return html;
  const marker = /<figure class="page-hero">\s*<img src="(\/assets\/images\/[^"]+)"[^>]*>[\s\S]*?<\/figure>\s*(<p(?: [^>]*)?>[\s\S]*?<\/p>)/;
  const hero = marker.exec(html);
  if (!hero) throw Error('Missing lead for ' + route);
  const accent = '#703919';
  const ink = '#352412';
  const panel = '#eadbbd';
  const links = [];
  let done = false;
  const intro = hero[2];
  const output = html.replace(/<main id="main">[\s\S]*?<\/main>/, main =>
    main.replace(/<h3>([^<>]+)<\/h3>/g, (tag, title) => {
      if (title === 'Related Pages') done = true;
      if (done) return tag;
      const number = links.length + 1;
      const id = 'read-' + number;
      links.push('<a href="' + route + '/#' + id + '" style="display:flex;align-items:center;gap:.65em;min-height:44px;padding:5px 10px;line-height:1.35;background:' + panel + ';color:' + ink + ';text-decoration:underline;text-underline-offset:3px"><b aria-hidden="true" style="color:' + accent + ';font-variant-numeric:tabular-nums">0' + number + '</b>' + title + '</a>');
      return '<h3 id="' + id + '" tabindex="-1" style="scroll-margin-top:10rem">' + title + '</h3>';
    }));
  if (!done || links.length < 2) throw Error('Check section headings on ' + route);
  const path = '<nav aria-label="In this guide" style="margin:1em 0 1.4em;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));gap:4px;border-left:3px solid ' + accent + '">' + links.join('') + '</nav>';
  return output.replace(marker, () => intro + '\n        ' + (guideFigure(route) || path))
    .split(hero[1]).join('/assets/images/hero/homepage-hero.jpg');
}

function guideFigure(route) {
  function bars(label, max, values) {
    const rows = values.map(([name, value, text]) =>
      '<div style="margin-top:10px">' + name + ' <strong>' + text + '</strong>' +
      '<div aria-hidden="true" style="height:10px;background:#0002;margin-top:4px"><div style="height:100%;background:#70421f;width:' + (value / max * 100) + '%"></div></div></div>');
    return '<figure style="margin:1em 0;padding:14px;border:1px solid #886c42"><figcaption><strong>' + label + '</strong></figcaption>' + rows.join('') + '</figure>';
  }
  if (route === '/armor/light-armor') return bars('Coverage by body part', 100, [
    ['Chest · Assassin’s Rags', 25, '25%'], ['Chest · Ninja Rags', 100, '100%'],
    ['Right arm · Assassin’s Rags', 100, '100%'], ['Right arm · Ninja Rags', 60, '60%']
  ]);
  if (route === '/base-building/power-systems') return bars('Example demand with 18 power generated', 22, [
    ['Manual well', 12, '12 used · 6 spare'],
    ['Well II', 20, '20 used · 2 short'],
    ['Well III', 22, '22 used · 4 short']
  ]);
  return '';
}

function buildPage(template, route) {
  let html = template.replace(/\s*<script defer src="\/js\/hub-news\.js"><\/script>/g, '');
  if (route === '/') {
    // The article is prerendered. Only search and the menu require hydration.
    html = html.replace('</head>', `  <style>
      body.is-loading #main { opacity: 1; visibility: visible; transform: none; }
      .page-load-buffer { display: none; }
      body:not(.chrome-ready) header :is(.search, .menu-toggle) { visibility: hidden; }
    </style>
  </head>`);
    html = html.replace('</body>', '  <script defer src="/js/hub-news.js"></script>\n  </body>');
  }
  if (['/about', '/privacy-policy', '/contact', '/weapons/polearms', '/armor', '/skills/engineering', '/mods', '/guides', '/guides/copper-mining'].includes(route)) {
    html = html.replace(/<script\s+async\s+src="https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^"]*"[^>]*><\/script>/, '');
  }
  if (route === '/skills' || route === '/weapons') {
    html = html.replace('</head>', '<link rel="stylesheet" href="/css/directories.css" />\n  </head>');
  }
  if (route === '/base-building/automated-production') {
    html = html.replace('</head>', '<link rel="stylesheet" href="/css/plate-planner.css" />\n    <script defer src="/js/plate-planner.js"></script>\n  </head>');
  }
  if (route === '/weapons/polearms') {
    html = html.replace('</head>', '<link rel="stylesheet" href="/css/polearm-comparison.css" />\n    <script defer src="/js/polearm-comparison.js"></script>\n  </head>');
  }
  const r = renderRoute(route);
  // Keep the responsive end placement and omit the fixed opening banner.
  r.main = r.main.replace(/<div class="ad-slot ad-banner"[^>]*>[\s\S]*?<\/div>/g, '');
  const leftSidebar = PARTIALS.leftSidebar.replace('<!-- kw:leftNav -->', r.leftNav);
  const rightSidebar = PARTIALS.rightSidebar.replace('<!-- kw:rightNav -->', r.rightNav);

  html = html.replace(/<!-- kw:head -->[\s\S]*?<!-- \/kw:head -->/,
    '<!-- kw:head -->\n' + headBlock(route) + '\n    <!-- /kw:head -->');
  html = html.replace(/<script type="application\/ld\+json" id="kw-jsonld">[\s\S]*?<\/script>/,
    jsonLdBlock(route));
  html = html.replace(/<!-- kw:header -->[\s\S]*?<!-- \/kw:header -->/,
    '<!-- kw:header -->\n    ' + PARTIALS.header.replace(/\n/g, '\n    ') + '\n    <!-- /kw:header -->');
  html = html.replace(/<!-- kw:emergency-bar -->[\s\S]*?<!-- \/kw:emergency-bar -->/,
    '<!-- kw:emergency-bar -->\n    ' + PARTIALS.emergencyBar.replace(/\n/g, '\n    ') + '\n    <!-- /kw:emergency-bar -->');
  html = html.replace(/<!-- kw:loading-buffer -->[\s\S]*?<!-- \/kw:loading-buffer -->/,
    '<!-- kw:loading-buffer -->\n    ' + PARTIALS.loadingBuffer.replace(/\n/g, '\n    ') + '\n    <!-- /kw:loading-buffer -->');
  html = html.replace(/<!-- kw:left-sidebar -->[\s\S]*?<!-- \/kw:left-sidebar -->/,
    '<!-- kw:left-sidebar -->\n      ' + leftSidebar.replace(/\n/g, '\n      ') + '\n      <!-- /kw:left-sidebar -->');
  html = html.replace(/<main id="main">[\s\S]*?<\/main>/,
    '<main id="main">' + r.main + '</main>');
  html = html.replace(/<!-- kw:right-sidebar -->[\s\S]*?<!-- \/kw:right-sidebar -->/,
    '<!-- kw:right-sidebar -->\n      ' + rightSidebar.replace(/\n/g, '\n      ') + '\n      <!-- /kw:right-sidebar -->');
  html = html.replace(/<!-- kw:footer -->[\s\S]*?<!-- \/kw:footer -->/,
    '<!-- kw:footer -->\n    ' + PARTIALS.footer.replace(/\n/g, '\n    ') + '\n    <!-- /kw:footer -->');
  if (['/weapons/polearms', '/armor', '/skills/engineering', '/mods', '/guides', '/guides/copper-mining'].includes(route)) {
    html = html.replace(/<div class="ad-slot [^"]+"[^>]*>[\s\S]*?<\/div>/g, '');
  }
  return directPageLinks(guideMap(route, html)).replace(/[ \t]+$/gm, '');
}

const SECTION_MAP = {
  guides: 'guides', factions: 'factions', regions: 'regions', cities: 'cities',
  skills: 'skills', weapons: 'weapons', armor: 'armor', races: 'races',
  'base-building': 'baseBuilding', mods: 'mods', lore: 'lore', creatures: 'creatures'
};

function allRoutes() {
  const routes = ['/', '/getting-started', '/about', '/privacy-policy', '/contact', '/tips', '/patches'];
  Object.keys(SECTION_MAP).forEach(function (seg) {
    routes.push('/' + seg);
    (D[SECTION_MAP[seg]] || []).forEach(function (e) { routes.push('/' + seg + '/' + e.id); });
  });
  return routes;
}

function outPath(route) {
  if (route === '/') return path.join(ROOT, 'index.html');
  return path.join(ROOT, route.replace(/^\//, ''), 'index.html');
}

function priorityFor(route) {
  if (route === '/') return '1.0';
  const seg = route.split('/').filter(Boolean);
  if (seg.length === 1) {
    if (SECTION_MAP[seg[0]] || seg[0] === 'getting-started') return '0.9';
    return '0.5';
  }
  return '0.7';
}

function writeSitemap(routes) {
  const updated = new Set(['/', '/patches', '/contact']);
  const urls = routes.map(function (r) {
    const loc = M.seoFor(r).canonical;
    const directory = { '/cities': D.cityGuide, '/base-building': D.outpostGuide, '/getting-started': D.pages['getting-started'], '/factions': D.factionGuide, '/creatures': D.creatureGuide, '/lore': D.loreGuide, '/races': D.raceGuide, '/guides': D.survivalGuide, '/mods': D.modGuide, '/regions': D.regionGuide, '/skills': D.skillGuide, '/weapons': D.weaponGuide, '/about': { lastUpdated: '2026-12-24' } }[r];
    const lastModified = (r === '/tips' || r === '/patches') ? '2026-12-21' : directory ? directory.lastUpdated : r === '/privacy-policy' ? '2026-12-28' : r === '/armor' ? '2026-12-31' : r === '/' ? '2026-12-18' : M.routeInfo(r).entity?.lastUpdated || (updated.has(r) ? '2026-12-17' : D.site.lastUpdated);
    return '  <url>\n    <loc>' + escText(loc) + '</loc>\n    <lastmod>' + lastModified +
      '</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>' +
      priorityFor(r) + '</priority>\n  </url>';
  }).join('\n');
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '\n</urlset>\n';
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xml, 'utf8');
}

function run() {
  const template = fs.readFileSync(path.join(ROOT, 'template.html'), 'utf8');
  if (!/<!-- kw:head -->/.test(template)) {
    console.error('ERROR: template.html is missing the kw:head marker. Aborting.');
    process.exit(1);
  }
  const routes = allRoutes();
  let written = 0;
  routes.forEach(function (route) {
    const html = buildPage(template, route);
    const file = outPath(route);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, staticArticle(route, html), 'utf8');
    written++;
  });
  writeSitemap(routes);
  console.log('Static prerender complete: ' + written + ' HTML files generated.');
  console.log('sitemap.xml written with ' + routes.length + ' URLs.');
}

run();

// Include hand-picked next steps in the static article, even without JavaScript.
function addFurtherReading() {
  const links = {
    "base-building/best-base-locations/index.html": [
      [
        "https://kenshi.gamewikihub.com/guides/holy-nation-playthrough/",
        "Prepare for a Holy Nation start"
      ]
    ],
    "cities/blister-hill/index.html": [
      [
        "https://kenshi.gamewikihub.com/regions/holy-nation-territory/",
        "Prepare for patrols and Prayer Day"
      ]
    ],
    "cities/heft/index.html": [
      [
        "https://kenshi.gamewikihub.com/cities/catun/",
        "Locate Catun in the Bonefields"
      ]
    ],
    "factions/holy-nation/index.html": [
      [
        "https://kenshi.gamewikihub.com/lore/holy-nation-lore/",
        "Read the history of the Holy Nation"
      ]
    ],
    "factions/nomads/index.html": [
      [
        "https://kenshi.gamewikihub.com/creatures/bonedogs/",
        "Feed Bonedogs and avoid wild packs"
      ]
    ],
    "guides/armor-penalties/index.html": [
      [
        "https://kenshi.gamewikihub.com/guides/heavy-armor-guide/",
        "Separate worn armor penalties from carried weight"
      ]
    ],
    "guides/base-economy/index.html": [
      [
        "https://kenshi.gamewikihub.com/base-building/multi-base-strategy/",
        "Decide whether to staff a second outpost"
      ]
    ],
    "guides/escaping-slavery/index.html": [
      [
        "https://kenshi.gamewikihub.com/guides/anti-slaver-run/",
        "Plan an Anti-Slaver run"
      ]
    ],
    "guides/smuggling/index.html": [
      [
        "https://kenshi.gamewikihub.com/guides/hashish-trading/",
        "Compare a Shark purchase with a Flats Lagoon sale"
      ]
    ],
    "guides/why-running-away-matters/index.html": [
      [
        "https://kenshi.gamewikihub.com/guides/pacifist-run/",
        "Try a pacifist run"
      ]
    ],
    "mods/essential-mods/index.html": [
      [
        "https://kenshi.gamewikihub.com/mods/dark-ui/",
        "Troubleshoot stretched text in Dark UI"
      ],
      [
        "https://kenshi.gamewikihub.com/mods/graphics-mods/",
        "Compare graphics mods"
      ]
    ],
    "mods/qol-mods/index.html": [
      [
        "https://kenshi.gamewikihub.com/mods/performance-mods/",
        "Check performance mods"
      ]
    ],
    "mods/reactive-world/index.html": [
      [
        "https://kenshi.gamewikihub.com/guides/reactive-world-mod/",
        "Plan a Reactive World playthrough"
      ],
      [
        "https://kenshi.gamewikihub.com/mods/universal-wasteland-expansion/",
        "Review Universal Wasteland Expansion"
      ]
    ],
    "patches/index.html": [
      [
        "https://gamewikihub.com/news/kenshi-community-three-million/",
        "Kenshi’s three million copies milestone"
      ]
    ],
    "regions/cannibal-plains/index.html": [
      [
        "https://kenshi.gamewikihub.com/guides/cannibal-hunter-run/",
        "Plan a Cannibal Hunter run"
      ]
    ],
    "regions/fog-islands/index.html": [
      [
        "https://kenshi.gamewikihub.com/creatures/fogmen/",
        "Recognize and escape Fogmen"
      ]
    ],
    "regions/sonorous-dark/index.html": [
      [
        "https://kenshi.gamewikihub.com/factions/skin-bandits/",
        "Identify the Skin Bandits"
      ]
    ],
    "regions/vain/index.html": [
      [
        "https://kenshi.gamewikihub.com/races/hivers/",
        "Compare Hiver roles and armor slots"
      ]
    ],
    "skills/hackers/index.html": [
      [
        "https://kenshi.gamewikihub.com/weapons/paladins-cross/",
        "Compare the Paladin’s Cross against robots and humans"
      ]
    ]
  };
  const escapeText = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  for (const [name, items] of Object.entries(links)) {
    const file = require('path').join(__dirname, name);
    const doc = fs.readFileSync(file, 'utf8');
    if (doc.split('</main>').length !== 2 || doc.includes('aria-label="Further reading"')) {
      throw new Error('Unexpected article layout in ' + name);
    }
    const anchors = items.map(([url, label]) =>
      '<a style="display:block;min-width:0;padding:.5rem 0;overflow-wrap:anywhere;text-decoration:underline;text-underline-offset:.22em;color:inherit;font-size:1rem" href="' + url + '">' + escapeText(label) + '</a>'
    ).join('');
    const nav = '<nav aria-label="Further reading" style="display:flex;flex-wrap:wrap;align-items:center;gap:.55rem 1rem;margin:2.25rem 0 1.25rem;padding:1rem;border:1px solid currentColor;border-radius:.45rem;text-align:left;line-height:1.45"><strong style="font-size:.9rem">Further reading</strong>' + anchors + '</nav>';
    const end = doc.includes('<nav class="gwh-collection"') ? '<nav class="gwh-collection"' : '</main>';
    fs.writeFileSync(file, doc.replace(end, () => nav + '\n' + end));
  }
}
addFurtherReading();

// Serve the article immediately. Only interactive navigation waits for app.js.
function staticArticle(route, html) {
  const key = route.replace(/\/+$/, '');
  if (!key || key === '/404' || /<meta name="robots" content="noindex/i.test(html)) return html;
  const collections = {
    "/weapons/polearms": "<nav class=\"gwh-collection\" aria-label=\"Related guide collection\"><a href=\"https://gamewikihub.com/guide-planner#read=kenshi.weapons.polearms,kenshi.guides.armor-penalties,kenshi.weapons.sidearms\">Indoor equipment in Guide Planner <span aria-hidden=\"true\">→</span></a><p>Compare your polearm indoors and out. Check armor penalties before picking a backup weapon.</p></nav>",
    "/guides/armor-penalties": "<nav class=\"gwh-collection\" aria-label=\"Related guide collection\"><a href=\"https://gamewikihub.com/guide-planner#read=kenshi.weapons.polearms,kenshi.guides.armor-penalties,kenshi.weapons.sidearms\">Indoor equipment in Guide Planner <span aria-hidden=\"true\">→</span></a><p>Compare your polearm indoors and out. Check armor penalties before picking a backup weapon.</p></nav>",
    "/weapons/sidearms": "<nav class=\"gwh-collection\" aria-label=\"Related guide collection\"><a href=\"https://gamewikihub.com/guide-planner#read=kenshi.weapons.polearms,kenshi.guides.armor-penalties,kenshi.weapons.sidearms\">Indoor equipment in Guide Planner <span aria-hidden=\"true\">→</span></a><p>Compare your polearm indoors and out. Check armor penalties before picking a backup weapon.</p></nav>"
  };
  const pack = collections[key];
  const styles = `<style id="gwh-static">
    html[data-gwh-static] .page-load-buffer { display: none !important; }
    html[data-gwh-static] #main { min-width: 0; visibility: visible; opacity: 1; pointer-events: auto; transform: none; }
    html[data-gwh-static]:not(.gwh-bound) :is(header .search, #menuToggle) { display: none; }
    #main .gwh-collection { display: block; margin: 2rem 0 1rem; padding: 1rem 1.15rem; border-inline-start: .22rem solid currentColor; background: color-mix(in srgb,currentColor 5%,transparent); font: inherit; line-height: 1.55; overflow-wrap: anywhere; }
    #main .gwh-collection a { display: inline-block; padding: .25rem 0; font-weight: 700; text-decoration: underline; text-underline-offset: .18em; }
    #main .gwh-collection a:focus-visible { outline: 2px solid currentColor; outline-offset: .2rem; }
    #main .gwh-collection p { margin: .3rem 0 0; color: inherit; }
  </style>`;
  return html.replace('<html lang="en">', '<html lang="en" data-gwh-static>')
    .replace(/<body class="(?:is-loading|pzw-loading|site-loading)">/, '<body class="content-ready">')
    .replace('</head>', () => styles + '\n</head>')
    .replace('src="/js/app.js"', 'src="/js/app.js?v=static-20270102"')
    .replace('</main>', () => (pack || '') + '</main>');
}
