/* ============================================================
   Kenshi Wiki — App
   Path router, page renderers, search, filters, ad slots.
   No external dependencies.
   ============================================================ */

(function () {
  const D = window.WikiData;
  const M = window.WikiMeta;
  const main = document.getElementById('main');
  const leftNav = document.getElementById('leftNav');
  const rightNav = document.getElementById('rightNav');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const menuToggle = document.getElementById('menuToggle');

  /* -------------------- helpers -------------------- */
  const $ = (s, p = document) => p.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
  const byId = (arr, id) => (arr || []).find((x) => x.id === id);
  const tag = (text, cls) => `<span class="tag ${esc(cls || '')}">${esc(text)}</span>`;
  const titleCase = (s) => String(s || '').replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  /* section url segment -> data array name */
  const ARR = {
    guides: 'guides', factions: 'factions', regions: 'regions', cities: 'cities',
    skills: 'skills', weapons: 'weapons', armor: 'armor', races: 'races',
    'base-building': 'baseBuilding', mods: 'mods', lore: 'lore', creatures: 'creatures'
  };
  const LABEL = {
    guides: 'Survival Guides', factions: 'Factions', regions: 'Regions & Map',
    cities: 'Cities & Settlements', skills: 'Skills & Stats', weapons: 'Weapons',
    armor: 'Armor', races: 'Races', 'base-building': 'Base Building',
    mods: 'Mods', lore: 'Lore', creatures: 'Creatures'
  };

  /* -------------------- icons -------------------- */
  const SVG = {
    sword: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M70 14 L78 22 L40 60 L32 60 L32 52 Z" fill="currentColor"/><rect x="22" y="62" width="22" height="8" rx="2" fill="currentColor" transform="rotate(45 33 66)"/><rect x="20" y="70" width="12" height="18" rx="3" fill="currentColor"/></svg>`,
    banner: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M30 14 L70 14 L70 78 L50 66 L30 78 Z" fill="currentColor"/><rect x="38" y="28" width="24" height="6" fill="rgba(0,0,0,0.4)"/></svg>`,
    map: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M18 26 L40 18 L62 26 L84 18 L84 74 L62 82 L40 74 L18 82 Z" fill="currentColor"/><line x1="40" y1="18" x2="40" y2="74" stroke="rgba(0,0,0,0.4)" stroke-width="3"/><line x1="62" y1="26" x2="62" y2="82" stroke="rgba(0,0,0,0.4)" stroke-width="3"/></svg>`,
    city: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M16 84 L16 50 L34 38 L34 84 Z" fill="currentColor"/><path d="M40 84 L40 28 L62 16 L62 84 Z" fill="currentColor"/><path d="M68 84 L68 46 L86 56 L86 84 Z" fill="currentColor"/><rect x="46" y="36" width="10" height="12" fill="rgba(0,0,0,0.4)"/></svg>`,
    stat: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="18" y="56" width="16" height="28" fill="currentColor"/><rect x="42" y="38" width="16" height="46" fill="currentColor"/><rect x="66" y="22" width="16" height="62" fill="currentColor"/></svg>`,
    shield: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M50 12 L82 24 L82 50 C82 72 66 84 50 90 C34 84 18 72 18 50 L18 24 Z" fill="currentColor"/><path d="M50 28 L66 34 L66 50 C66 62 58 70 50 74 Z" fill="rgba(0,0,0,0.35)"/></svg>`,
    race: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="50" cy="32" r="16" fill="currentColor"/><path d="M24 86 C24 62 38 52 50 52 C62 52 76 62 76 86 Z" fill="currentColor"/></svg>`,
    home: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M50 16 L86 46 L78 46 L78 84 L22 84 L22 46 L14 46 Z" fill="currentColor"/><rect x="42" y="58" width="16" height="26" fill="rgba(0,0,0,0.4)"/></svg>`,
    gear: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M50 20 L58 28 L70 26 L74 38 L86 44 L82 56 L88 66 L78 74 L78 86 L66 86 L58 94 L46 88 L34 90 L30 78 L18 72 L24 60 L18 50 L28 42 L30 30 L42 30 Z" fill="currentColor"/><circle cx="52" cy="56" r="13" fill="rgba(0,0,0,0.4)"/></svg>`,
    book: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="22" y="18" width="56" height="64" rx="3" fill="currentColor"/><line x1="32" y1="34" x2="68" y2="34" stroke="rgba(0,0,0,0.4)" stroke-width="3"/><line x1="32" y1="46" x2="68" y2="46" stroke="rgba(0,0,0,0.4)" stroke-width="3"/><line x1="32" y1="58" x2="56" y2="58" stroke="rgba(0,0,0,0.4)" stroke-width="3"/></svg>`,
    claw: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M26 16 C30 40 34 60 38 84 L46 84 C44 58 42 38 40 16 Z" fill="currentColor"/><path d="M46 14 C48 40 50 62 52 86 L60 86 C58 60 56 38 54 14 Z" fill="currentColor"/><path d="M66 16 C66 40 64 62 62 84 L70 84 C74 58 76 38 78 16 Z" fill="currentColor"/></svg>`,
    biohazard: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="50" cy="50" r="10" fill="currentColor"/><path d="M50 12 Q40 30 50 40 Q60 30 50 12 Z" fill="currentColor"/><path d="M18 70 Q38 64 44 53 Q31 50 18 70 Z" fill="currentColor"/><path d="M82 70 Q62 64 56 53 Q69 50 82 70 Z" fill="currentColor"/><circle cx="50" cy="50" r="22" fill="none" stroke="currentColor" stroke-width="3"/></svg>`,
    flame: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M50 10 C58 30 74 38 70 60 C68 78 56 88 50 88 C44 88 30 80 30 60 C30 46 40 44 42 52 C44 38 44 24 50 10 Z" fill="currentColor"/></svg>`
  };

  function iconBox(kind) {
    return `<div class="ico ${esc(kind)}">${SVG[kind] || SVG.biohazard}</div>`;
  }

  /* -------------------- ad slot -------------------- */
  function adSlot(format) {
    if (['/about', '/privacy-policy', '/contact', '/404.html'].includes(parseRoute())) return '';
    const f = format || 'rectangle';
    const isBanner = f === 'banner';
    return `
      <div class="ad-slot ad-${esc(f)}" role="complementary" aria-label="Advertisements">
        <span class="ad-label">Advertisements</span>
        <ins class="adsbygoogle"
          style="display:block;${isBanner ? 'width:100%;height:90px;' : ''}"
          data-ad-client="ca-pub-1319817671788428"
          data-ad-slot="6141169453"
          ${isBanner ? '' : 'data-ad-format="auto"'}
          data-full-width-responsive="true"></ins>
      </div>
    `;
  }

  // Wait for the existing asynchronous loader. Never start it on protected pages.
  function loadAds() {
    const slots = Array.from(document.querySelectorAll('.ad-slot > ins.adsbygoogle:not([data-adsbygoogle-status]):not([data-ad-requested])'));
    if (!slots.length) return;
    const script = document.querySelector('script[src^="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]');
    if (!script) return;

    function start() {
      if (!window.adsbygoogle) return;
      // A push uses the first unfilled unit in DOM order. Park units in
      // collapsed sidebars until their original containers have room.
      const pending = new Map();
      for (const slot of slots) {
        if (!slot.isConnected || slot.hasAttribute('data-adsbygoogle-status') || slot.hasAttribute('data-ad-requested')) continue;
        pending.set(slot.parentElement, slot);
        slot.remove();
      }
      const observer = window.ResizeObserver && new ResizeObserver(requestVisible);
      // The loading overlay uses visibility, so its removal need not resize a slot.
      const reveal = new MutationObserver(() => {
        if (!document.body.classList.contains('is-loading')) {
          reveal.disconnect();
          requestVisible();
        }
      });
      if (document.body.classList.contains('is-loading')) {
        reveal.observe(document.body, { attributes: true, attributeFilter: ['class'] });
      }
      function requestVisible() {
        for (const [box, slot] of pending) {
          if (!box.isConnected) {
            pending.delete(box);
            if (observer) observer.unobserve(box);
            continue;
          }
          if (!box.clientWidth || getComputedStyle(box).visibility === 'hidden') continue;
          box.appendChild(slot);
          if (!slot.offsetWidth) {
            slot.remove();
            continue;
          }
          pending.delete(box);
          if (observer) observer.unobserve(box);
          slot.setAttribute('data-ad-requested', 'true');
          try { window.adsbygoogle.push({}); }
          catch (error) { console.warn('Ad request failed', error); }
        }
        if (!pending.size) window.removeEventListener('resize', requestVisible);
      }
      requestVisible();
      if (observer) pending.forEach((slot, box) => observer.observe(box));
      else if (pending.size) window.addEventListener('resize', requestVisible);
    }
    if (window.adsbygoogle) start();
    else script.addEventListener('load', start, { once: true });
  }

  /* -------------------- section content -------------------- */
  function calloutBlock(kind, label, text) {
    return `<div class="callout ${kind}"><span class="callout-label">${esc(label)}</span>${esc(text)}</div>`;
  }

  function sectionsHTML(sections) {
    return (sections || []).map((s) => {
      const list = s.list && s.list.length
        ? `<ul>${s.list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`
        : '';
      let extra = '';
      if (s.warn) extra += calloutBlock('warn', 'Travel Warning', s.warn);
      if (s.danger) extra += calloutBlock('danger', 'Danger', s.danger);
      if (s.tip) extra += calloutBlock('tip', "Wanderer's Tip", s.tip);
      if (s.mistake) extra += calloutBlock('mistake', 'Beginner Mistake', s.mistake);
      return `<h3>${esc(s.h)}</h3>${list}${s.body || ''}${extra}`;
    }).join('');
  }

  function heroBlock(section, entity) {
    const hero = M && M.heroFor(section, entity);
    if (!hero) return '';
    return `<figure class="page-hero">
      <img src="${esc(hero.src)}" alt="${esc(hero.alt)}" width="1200" height="500"
        onerror="this.closest('.page-hero').classList.add('hero-missing');this.remove();">
      <span class="hero-fallback" aria-hidden="true">${esc(entity.name || entity.title || '')}</span>
    </figure>`;
  }

  function resolveSources(list) {
    return (list || []).map((s) => (typeof s === 'string' ? D.sourceRegistry[s] : s)).filter(Boolean);
  }

  function sourceNotes(entity, articleReferences = false) {
    const tagName = articleReferences ? 'section' : 'aside';
    const site = D.site;
    const last = (entity && entity.lastUpdated) || site.lastUpdated;
    const build = (entity && entity.buildStatus) || site.buildStatus;
    const srcs = resolveSources(entity && entity.sources);
    const fallback = srcs.length ? srcs : resolveSources(['steamStore', 'kenshiWiki', 'loFiGames']);
    const links = `<ul class="src-list">${fallback.map((s) =>
      `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a><span> — ${esc(s.note)}</span></li>`
    ).join('')}</ul>`;
    return `<${tagName} class="source-notes" aria-label="Sources and update notes">
      <div class="src-head">Sources &amp; Update Notes</div>
      <div class="src-meta">
        <span><strong>Last updated:</strong> ${esc(last)}</span>
        <span><strong>Game version:</strong> ${esc(build)}</span>
      </div>
      <div class="src-checked"><strong>Sources checked:</strong></div>
      ${links}
      <p class="src-uncertain">Note: Kenshi mechanics, balance and mod behaviour vary by version and load order. Treat exact numbers and requirements as patch-dependent.</p>
    </${tagName}>`;
  }

  function relatedBlock(entity) {
    const rel = (entity && entity.related) || [];
    if (!rel.length) return '';
    return `<nav class="related" aria-label="Related pages">
      <h3>Related Pages</h3>
      <div class="related-grid">
        ${rel.map((r) => `<a class="related-card" href="${esc(r.href)}">${esc(r.label)}</a>`).join('')}
      </div>
    </nav>`;
  }

  function infoboxBlock(entity, headClass) {
    const rows = entity.infobox || [];
    if (!rows.length) return '';
    return `<div class="infobox">
      <div class="infobox-head ${esc(headClass || '')}">${esc(entity.name || entity.title || '')}</div>
      <dl>${rows.map((r) => `<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl>
    </div>`;
  }

  function wandererTip() {
    const t = D.survivorTips[Array.from(parseRoute()).reduce((total, char) => total + char.charCodeAt(0), 0) % D.survivorTips.length];
    return `<div class="survivor-tip"><span class="st-label">Wanderer's Note</span><p>&ldquo;${esc(t)}&rdquo;</p></div>`;
  }

  /* -------------------- dynamic SEO -------------------- */
  function setMeta(attr, key, value) {
    let el = document.head && document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      if (document.head) document.head.appendChild(el);
    }
    el.setAttribute('content', value || '');
  }

  function setLink(rel, href) {
    let el = document.head && document.head.querySelector(`link[rel="${rel}"]`);
    if (!el) {
      el = document.createElement('link');
      el.setAttribute('rel', rel);
      if (document.head) document.head.appendChild(el);
    }
    el.setAttribute('href', href || '');
  }

  function applySeo(route) {
    if (!M || !document.head) return;
    const seo = M.seoFor(route);
    try {
      document.title = seo.title;
      setMeta('name', 'description', seo.description);
      setMeta('name', 'keywords', (seo.keywords || []).join(', '));
      setLink('canonical', seo.canonical);
      setMeta('property', 'og:title', seo.ogTitle);
      setMeta('property', 'og:description', seo.ogDescription);
      setMeta('property', 'og:url', seo.canonical);
      setMeta('property', 'og:image', seo.ogImage);
      setMeta('property', 'og:type', seo.ogType);
      setMeta('name', 'twitter:card', 'summary_large_image');
      setMeta('name', 'twitter:title', seo.ogTitle);
      setMeta('name', 'twitter:description', seo.ogDescription);
      setMeta('name', 'twitter:image', seo.ogImage);
      let ld = document.getElementById('kw-jsonld');
      if (!ld) {
        ld = document.createElement('script');
        ld.type = 'application/ld+json';
        ld.id = 'kw-jsonld';
        document.head.appendChild(ld);
      }
      ld.textContent = JSON.stringify(M.jsonLdFor(route));
    } catch (e) { /* non-fatal */ }
  }

  /* -------------------- left nav -------------------- */
  function renderLeftNav(activeRoute) {
    leftNav.innerHTML = `
      <h3>Start Here</h3>
      <ul>
        <li><a href="/" data-r="/">Home</a></li>
        <li><a href="/getting-started" data-r="/getting-started">Getting Started</a></li>
        <li><a href="/guides" data-r="/guides">Survival Guides</a></li>
      </ul>
      <h3>The World</h3>
      <ul>
        <li><a href="/factions" data-r="/factions">Factions</a></li>
        <li><a href="/regions" data-r="/regions">Regions &amp; Map</a></li>
        <li><a href="/cities" data-r="/cities">Cities</a></li>
        <li><a href="/lore" data-r="/lore">Lore</a></li>
      </ul>
      <h3>The Squad</h3>
      <ul>
        <li><a href="/skills" data-r="/skills">Skills &amp; Stats</a></li>
        <li><a href="/races" data-r="/races">Races</a></li>
        <li><a href="/weapons" data-r="/weapons">Weapons</a></li>
        <li><a href="/armor" data-r="/armor">Armor</a></li>
        <li><a href="/creatures" data-r="/creatures">Creatures</a></li>
      </ul>
      <h3>The Long Game</h3>
      <ul>
        <li><a href="/base-building" data-r="/base-building">Base Building</a></li>
        <li><a href="/mods" data-r="/mods">Mods</a></li>
        <li><a href="/tips" data-r="/tips">Wanderer's Notes</a></li>
        <li><a href="/patches" data-r="/patches">Patch Notes</a></li>
      </ul>
      <h3>Site Info</h3>
      <ul>
        <li><a href="/about" data-r="/about">About</a></li>
        <li><a href="/privacy-policy" data-r="/privacy-policy">Privacy Policy</a></li>
        <li><a href="/contact" data-r="/contact">Contact</a></li>
      </ul>
      ${adSlot('half-page')}
    `;
    leftNav.querySelectorAll('a').forEach((a) => {
      const r = a.getAttribute('data-r');
      if (activeRoute === r || (activeRoute.startsWith(r + '/') && r !== '/')) a.classList.add('active');
      if (r === '/' && activeRoute === '/') a.classList.add('active');
    });
  }

  /* -------------------- right nav -------------------- */
  function renderRightNav(route) {
    if (route === '/privacy-policy') {
      rightNav.innerHTML = `<h3>Privacy questions</h3>
        <p class="qd"><a href="/contact/">Contact the operator</a> about site data. Leave sensitive details out of your email.</p>
        <h3>Saved filters</h3>
        <ul><li><a href="/skills/">Skills and stats</a></li><li><a href="/weapons/">Weapons</a></li></ul>`;
      return;
    }
    let extra = '';
    if (route.startsWith('/factions')) {
      extra = `<h3>Related</h3><ul>
        <li><a href="/regions">Regions &amp; Map</a></li>
        <li><a href="/cities">Cities</a></li>
      </ul>`;
    } else if (route.startsWith('/weapons') || route.startsWith('/armor')) {
      extra = `<h3>Related</h3><ul>
        <li><a href="/skills">Combat skills</a></li>
        <li><a href="/guides/melee-combat-basics">Combat basics</a></li>
      </ul>`;
    } else if (route.startsWith('/base-building')) {
      extra = `<h3>Base Building</h3><ul>
        <li><a href="/base-building/best-base-locations">Best base locations</a></li>
        <li><a href="/base-building/raid-defense">Raid defence</a></li>
      </ul>`;
    } else if (route.startsWith('/regions') || route.startsWith('/cities')) {
      extra = `<h3>Related</h3><ul>
        <li><a href="/factions">Factions</a></li>
        <li><a href="/creatures">Creatures</a></li>
      </ul>`;
    }
    const directory = route === '/getting-started' ? D.pages['getting-started'] : directoryGuide(route.slice(1));
    const fieldNote = route === '/about' ? 'Include the page link, game version and relevant mods when suggesting a correction.' :
      route === '/tips' ? 'Check which squad member can still move quickly while carrying a friend.' :
      route === '/patches' ? 'Write down the name of the program alongside its version before searching the notes.' :
      directory ? directory.fieldNote : route === '/armor' ? 'Compare the same slot and grade before changing the rest of the outfit.' : route === '/' ? 'Check your starting bounty before planning a trip to Holy Nation territory.' : M.routeInfo(route).entity?.fieldNote;
    const tip = fieldNote || D.survivorTips[Array.from(parseRoute()).reduce((total, char) => total + char.charCodeAt(0), 0) % D.survivorTips.length];
    rightNav.innerHTML = `
      <h3>${fieldNote ? 'More guides' : 'Most Searched'}</h3>
      <ul>
        <li><a href="/guides/best-base-locations">${fieldNote ? 'Base scouting guide' : 'Best Base Locations'}</a></li>
        <li><a href="/guides/surviving-first-week">Beginner Guide</a></li>
        <li><a href="/factions">Faction Guide</a></li>
        <li><a href="/guides/toughness-training">Toughness Training</a></li>
        <li><a href="/guides/best-money-making-methods">Best Money Methods</a></li>
        <li><a href="/regions">Wasteland Map</a></li>
        <li><a href="/creatures/beak-things">Beak Things</a></li>
      </ul>
      ${extra}
      <h3>Wanderer's Note</h3>
      <p class="qd">&ldquo;${esc(tip)}&rdquo;</p>
      <h3>Kenshi 2</h3>
      <p class="qd">${esc(D.patches[0].version)} &mdash; the prequel from Lo-Fi Games. <a href="/patches">Read more.</a></p>
      ${adSlot('rectangle')}
    `;
  }

  /* ============================================================
     ROUTER
     ============================================================ */
  function parseRoute() {
    const pathRoute = location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
    return pathRoute === '/index.html' ? '/' : pathRoute;
  }

  function go(path) {
    const cleanPath = path.replace(/\/$/, '') || '/';
    if (cleanPath === parseRoute()) return;
    history.pushState({}, '', cleanPath);
    leftNav.classList.remove('open');
    navigate();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function navigate() {
    const route = parseRoute();
    renderLeftNav(route);
    renderRightNav(route);

    const seg = route.split('/').filter(Boolean);

    if (route === '/' || route === '') renderHome();
    else if (route === '/getting-started') renderStaticPage('getting-started');
    else if (route === '/about' || route === '/privacy-policy' || route === '/contact') renderInfoPage(seg[0]);
    else if (route === '/tips') renderTips();
    else if (route === '/patches') renderPatches();
    else if (seg.length === 1 && ARR[seg[0]]) renderList(seg[0]);
    else if (seg.length === 2 && ARR[seg[0]]) renderDetail(seg[0], seg[1]);
    else render404(route);

    applySeo(route);
    loadAds();
  }

  /* ============================================================
     HOME
     ============================================================ */
  function renderHome() {
    const cat = [
      { href: '/getting-started', icon: 'flame', label: 'Getting Started' },
      { href: '/guides', icon: 'biohazard', label: 'Survival Guides' },
      { href: '/factions', icon: 'banner', label: 'Factions' },
      { href: '/regions', icon: 'map', label: 'Regions & Map' },
      { href: '/cities', icon: 'city', label: 'Cities' },
      { href: '/skills', icon: 'stat', label: 'Skills & Stats' },
      { href: '/weapons', icon: 'sword', label: 'Weapons' },
      { href: '/armor', icon: 'shield', label: 'Armor' },
      { href: '/races', icon: 'race', label: 'Races' },
      { href: '/base-building', icon: 'home', label: 'Base Building' },
      { href: '/creatures', icon: 'claw', label: 'Creatures' },
      { href: '/mods', icon: 'gear', label: 'Mods' },
      { href: '/lore', icon: 'book', label: 'Lore' }
    ];
    const featured = [
      { href: '/guides/surviving-first-week', t: 'Budget for the first week', d: 'Plan your first purchases and keep a reserve.' },
      { href: '/guides/injury-recovery', t: 'Recover after a fight', d: 'Check wounds and choose a bed for recovery.' },
      { href: '/base-building/best-base-locations', t: 'Compare outpost sites', d: 'Scout the approaches near Squin and Blister Hill.' },
      { href: '/armor/heavy-armor', t: 'Choose body armour', d: 'Compare the tradeoffs of Samurai Armour and Crab Armour.' },
      { href: '/factions/united-cities', t: 'Meet Koin in Heft', d: 'Check existing alliances before you offer a donation.' },
      { href: '/base-building/automated-production', t: 'Restart an iron line', d: 'Check ore supply, jobs and space for finished plates.' }
    ];
    const beginner = D.guides.filter((g) => g.difficulty === 'Beginner').slice(0, 5);
    const popularFactions = ['holy-nation', 'shek-kingdom', 'united-cities', 'tech-hunters'];

    main.innerHTML = `
      <div class="hero">
        <img class="hero-bg" src="/assets/images/hero/homepage-hero.jpg" alt="Kenshi wasteland illustration" loading="eager">
        <div class="hero-fog"></div>
        <div class="hero-inner">
          <span class="hero-kicker">Wasteland Survival Manual</span>
          <h1>Kenshi Wiki</h1>
          <p class="hero-quote">Two starts. One ruined town.</p>
          <p class="hero-sub">Compare the Wanderer and the Holy Sword before you spend your first Cats at The Hub.</p>
          <div class="hero-buttons">
            <a class="btn" href="https://gamewikihub.com/news/#kenshi" data-gwh-news="kenshi">Kenshi News &rarr;</a>
            <a class="btn" href="https://gamewikihub.com/news/feed.xml" type="application/rss+xml">All games RSS</a>
            <a class="btn" href="/getting-started">Start Here</a>
            <a class="btn" href="/guides/surviving-first-week">Beginner Guide</a>
            <a class="btn" href="/guides/best-beginner-starts">Compare Starts</a>
            <a class="btn" href="/factions">Faction Guide</a>
            <a class="btn" href="/base-building/best-base-locations/">Compare Outpost Sites</a>
          </div>
        </div>
      </div>

      ${adSlot('banner')}

      <section class="page">
        <h2>Which start should you take at The Hub?</h2>
        <p>For a first visit, choose <strong>Wanderer</strong>. You begin alone with 1,000 Cats, an iron club and no bounty. Look for the Trade Ninjas’ bar in the Border Zone town of <a href="/cities/the-hub/">The Hub</a>. Check what food is available before committing to a long walk.</p>
        <p>Choose <strong>The Holy Sword</strong> if you want to start with a nodachi and a reason to change your route. You begin in the same town with 100 Cats, a 20,000 Cat bounty and −100 relations with the Holy Nation.</p>
        <h3>Try the same shopping list</h3>
        <p>Suppose your supplies cost 350 Cats in total. The Wanderer can pay and keep 650. The Holy Sword starts 250 short. Check your inventory before buying anything twice. The Holy Sword already carries a first aid kit.</p>
        <p><a href="/guides/best-beginner-starts/">Compare other starts</a> &middot; <a href="/guides/best-money-making-methods/">Plan how to earn the shortfall</a></p>
      </section>

      <section class="page" aria-labelledby="next-expedition">
        <h2 id="next-expedition">What are you planning next?</h2>
        <p><strong>A long trip.</strong> Recheck your <a href="/races/shek/">food budget for Shek recruits</a> before you leave. Crossing the desert? Pick a <a href="/regions/skinners-roam/">turnaround point in Skinner’s Roam</a>.</p>
        <p><strong>A new weapon.</strong> Before sending a smith to the bench, check the <a href="/weapons/desert-sabre/">Desert Sabre’s targets and materials</a>. If the blade falls short of the grade you wanted, walk through the <a href="/races/scorchlanders/">Scorchlander smithing example</a>.</p>
        <p><strong>A larger outpost.</strong> If crops keep disappearing, check for <a href="/creatures/river-raptors/">River Raptors in the fields</a>. Before adding a workshop, <a href="/guides/endgame-city-building/">test your staffing plan</a>. Building on a slope with mods? <a href="/mods/base-building-mods/">Check the stairs in Slopeless</a> before laying out the whole site.</p>
      </section>

      <h2 class="section-head">Field Categories</h2>
      <div class="cards cat-cards">
        ${cat.map((c) => `
          <a class="card cat-card" href="${c.href}">
            ${iconBox(c.icon)}
            <h4>${esc(c.label)}</h4>
          </a>`).join('')}
      </div>

      <h2 class="section-head">Featured Field Guides</h2>
      <div class="cards">
        ${featured.map((f) => `
          <a class="card" href="${esc(f.href)}">
            <h4>${esc(f.t)}</h4>
            <p>${esc(f.d)}</p>
          </a>`).join('')}
      </div>

      ${adSlot('in-article')}

      <div class="home-grid">
        <div class="page">
          <h2>Major Factions</h2>
          <div class="breadcrumb">Check relations before crossing into another territory.</div>
          <div class="chip-list">
            ${popularFactions.map((id) => {
              const f = byId(D.factions, id);
              return f ? `<a class="chip" href="/factions/${esc(f.id)}/">${esc(f.name)}</a>` : '';
            }).join('')}
          </div>
          <p style="margin-top:14px;"><a href="/factions">Open the full Faction Guide &rarr;</a></p>
        </div>
        <div class="page">
          <h2>Beginner Guides</h2>
          <div class="breadcrumb">Choose a problem to solve before leaving town.</div>
          <ul class="link-list">
            ${beginner.map((g) => `<li><a href="/guides/${esc(g.id)}/">${esc(g.title)}</a></li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="page">
        <h2>What if you lost the first fight?</h2>
        <p>Check blood loss and leg injuries before ordering a retreat. An injured character may limp or crawl. If a squad member falls behind, check whether the rest of the group can reach them before taking another fight.</p>
        <p><a href="/guides/injury-recovery/">Check injury recovery</a> &middot; <a href="/guides/avoiding-beak-things/">Avoid Beak Things</a> &middot; <a href="/patches/">Development milestones</a></p>
        ${sourceNotes({lastUpdated: '2026-12-18', buildStatus: 'Unmodded Kenshi on PC. Original town control. The shopping list is an example, not a vendor quote.', sources: [
          {url: 'https://kenshi.wiki/game-starts', label: 'Game Starts', note: 'Starting money, equipment, relations and bounty.'},
          {url: 'https://kenshi.zone/en/game-starts', label: 'Kenshi Zone', note: 'Comparison of starting towns and funds.'},
          {url: 'https://kenshi.wiki/the-hub', label: 'The Hub', note: 'Location and Trade Ninjas bar.'},
          {url: 'https://store.steampowered.com/app/233860/Kenshi/', label: 'Kenshi on Steam', note: 'Squad movement and wound effects.'}
        ]})}
        <p><a href="/contact/">Report a correction</a></p>
      </div>
    `;
  }

  /* ============================================================
     STATIC PAGE (getting-started)
     ============================================================ */
  function renderStaticPage(slug) {
    const p = D.pages[slug];
    if (!p) return render404(slug);
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page article">
        <h1>${esc(p.title)}</h1>
        <div class="breadcrumb">Home / ${esc(p.title)}</div>
        ${p.body}
        ${sourceNotes(p)}
      </div>
      ${adSlot('in-article')}
    `;
  }

  /* ============================================================
     LIST PAGES
     ============================================================ */
  function dangerClass(d) {
    return ({ Low: 'good', Moderate: '', High: 'bad', Extreme: 'bad' })[d] || '';
  }
  function dispoClass(d) {
    return ({ Friendly: 'good', Hostile: 'bad', Neutral: '', Conditional: '' })[d] || '';
  }

  function listIntro(section) {
    return ({
      guides: 'If your scout is hurt, check the injured body part and the name on the kit. For other problems, pick a task below.',
      factions: 'An old alliance can turn a recruitment trip into a fight. Your newest recruit can also change who will sell you supplies.',
      regions: 'Start with your destination, then check the ground and weather between you and the next stop. The danger labels below are estimates for planning a trip.',
      cities: 'Looking for a recruit? Compare the fee with your travel budget. For a shopping trip, start with the item you need.',
      skills: 'Choose a skill by the problem you are trying to solve. Combat, Weapon and Utility are the groups used in this guide. Open the Stats window to check your recruit.',
      weapons: 'Check the space in your weapon slots, the skill you have trained and the next place you expect to fight. The table lists individual weapons alongside their families.',
      armor: 'Start with the problem you saw on the last trip. For a missing arm or leg, go straight to Robotic Limbs. For a hit that got through, check the coverage line for that body part.',
      races: 'Pick a race by the job you plan to train. If two recruits learn that job equally fast, compare their next assignment and the equipment you already own.',
      'base-building': 'If your outpost has stalled, check where supplies are piling up. Start with the last place you saw the missing item.',
      mods: 'If something changed after you enabled a mod, start with the symptom. A stretched price label and a missing town takeover call for different checks.',
      lore: 'One fragment of dialogue can explain a ruin and still leave a mystery. Here are two ways to check a story against what survives.',
      creatures: 'Watch what happens when a scout falls. A predator may start feeding, a machine may stand nearby and a Fogman may carry your scout away.'
    })[section] || '';
  }

  function directoryGuide(section) {
    return { cities: D.cityGuide, 'base-building': D.outpostGuide, creatures: D.creatureGuide, factions: D.factionGuide, races: D.raceGuide, lore: D.loreGuide, guides: D.survivalGuide, mods: D.modGuide, regions: D.regionGuide, skills: D.skillGuide, weapons: D.weaponGuide }[section];
  }

  function cardTag(section, e) {
    if (section === 'regions') return ' ' + tag(e.danger, dangerClass(e.danger));
    if (section === 'cities') return ' ' + tag(e.controlledBy);
    return '';
  }

  function renderList(section) {
    if (section === 'guides') return renderGuidesList();
    if (section === 'skills') return renderSkillsList();
    if (section === 'weapons') return renderWeaponsList();

    const arr = D[ARR[section]] || [];
    const guide = directoryGuide(section);
    const cards = arr.map((e) => `
      <a class="card" href="/${section}/${esc(e.id)}">
        <h4>${esc(e.name)}${cardTag(section, e)}</h4>
        <p>${esc(guide?.cards[e.id] || e.summary || e.intro || '')}</p>
      </a>`).join('');
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>${esc(LABEL[section])}</h1>
        <div class="breadcrumb">Home / ${esc(LABEL[section])}</div>
        <p>${esc(listIntro(section))}</p>${guide ? guide.body : ''}${section === 'armor' ? `
          <h2>Why did that stomach hit get through?</h2>
          <p>Check the body part first. Coverage is the chance that this piece protects the part that was hit. Resistance determines how much of a damage type it can stop when it covers the hit. Read the two lines separately.</p>
          <figure style="margin:1em 0;padding:1em;border:1px solid #8b795a;border-radius:6px">
            <figcaption>Stomach coverage · Standard grade</figcaption>
            <div style="margin:0.7em 0"><strong>Samurai Armour · 85%</strong><div aria-hidden="true" style="background:#4b4740;height:10px;border-radius:3px;overflow:hidden"><div style="width:85%;background:#d3a861;height:100%"></div></div></div><div style="margin:0.7em 0"><strong>Crab Armour · 100%</strong><div aria-hidden="true" style="background:#4b4740;height:10px;border-radius:3px;overflow:hidden"><div style="width:100%;background:#d3a861;height:100%"></div></div></div>
            <p>Both cover the chest at 100%. Switching to Crab Armour adds 15 percentage points of stomach coverage and zero points of chest coverage.</p>
          </figure>
          <p>Imagine 20 hits have already landed on the stomach. At 85% coverage, expect this Samurai piece to protect against about 17 of them on average. The other three can pass that layer. The actual count varies, and another layer may still protect you.</p>
          <p>Now look at a hit the armour covers. Standard Samurai Armour lists 26% blunt resistance and Standard Crab Armour lists 28%. Even with complete stomach coverage, the Crab piece can still let damage through. If chest hits are your problem, compare those resistance lines before paying for extra stomach coverage.</p>
          <p>For unmodded PC play, see the <a href="https://kenshi.wiki/damage">damage rules</a> and the tables for <a href="https://kenshi.wiki/samurai-armour">Samurai Armour</a> and <a href="https://kenshi.wiki/crab-armour">Crab Armour</a>.</p>
          <h2>Which comparison helps?</h2>
          <ul>
              <li><strong>Lower Crossbows skill.</strong> Start with Medium Armor if you changed jackets. If you also changed headgear, put the old helmet back on for the comparison so only one item changes.</li>
            <li><strong>Right arm injuries.</strong> Open Light Armor to compare the coverage of Ninja Rags and Assassin’s Rags. Check what you give up at the chest before switching.</li>
          </ul>
          <p>The armour comparisons use Standard grade. The replacement leg example uses Masterwork. Each guide links to its equipment tables.</p>
          <h2>Equipment guides</h2>` : ''}
        <div class="cards">${cards}</div>${guide ? sourceNotes(guide) : ''}
      </div>
      ${adSlot('in-article')}
    `;
  }

  function renderGuidesList() {
    const guide = D.survivalGuide;
    const cats = [
      { key: 'survival', label: 'Survival Guides' },
      { key: 'economy', label: 'Economy Guides' },
      { key: 'combat', label: 'Combat Guides' },
      { key: 'base', label: 'Base Building Guides' },
      { key: 'squad', label: 'Squad Guides' },
      { key: 'advanced', label: 'Advanced Guides' }
    ];
    const cardFor = (g) => `
      <a class="card" href="/guides/${esc(g.id)}/">
        <h4>${esc(g.title)}</h4>
        <p>${esc(guide.cards[g.id])}</p>
      </a>`;
    const blocks = cats.map((c) => {
      const list = D.guides.filter((g) => g.category === c.key);
      if (!list.length) return '';
      return `<h3>${esc(c.label)}</h3><div class="cards">${list.map(cardFor).join('')}</div>`;
    }).join('');
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Survival Guides</h1>
        <div class="breadcrumb">Home / Survival Guides</div>
        <p>${esc(listIntro('guides'))}</p>
        ${guide.body}
        ${blocks}
        ${sourceNotes(guide)}
      </div>
      ${adSlot('in-article')}
    `;
  }

  function filterText(value) {
    return String(value).trim().toLowerCase().replace(/[’']/g, '').replace(/defense/g, 'defence');
  }

  function renderSkillsList() {
    const cats = ['all', 'Combat', 'Weapon', 'Utility'];
    const initialState = loadState('skills-filters', { cat: 'all', search: '' });
    const initialRows = D.skills.slice();
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Skills &amp; Stats</h1>
        <div class="breadcrumb">Home / Skills &amp; Stats</div>
        <p>${esc(listIntro('skills'))}</p>
        ${D.skillGuide.body}
        <div class="toolbar" hidden id="skTb">
          <div class="filter-group">
            <span class="filter-label">Guide group</span>
            ${cats.map((t) => `<button data-f="cat" data-v="${t}">${titleCase(t)}</button>`).join('')}
          </div>
          <input type="text" class="filter-search" aria-label="Filter skills by name" placeholder="Filter by name…" data-f="search" value="${esc(initialState.search)}">
          <span class="result-count" role="status" id="skCount">${D.skills.length} of ${D.skills.length}</span>
        </div>
        <div class="table-wrap directory-results">
          <table class="data" aria-label="Skills guides">
            <thead><tr><th>Skill</th><th>Guide group</th><th>What it affects</th></tr></thead>
            <tbody id="skBody">${skillRowsHTML(initialRows)}</tbody>
          </table>
        </div>
        ${sourceNotes(D.skillGuide, true)}
      </div>
      ${adSlot('in-article')}
    `;
    bindSkillsTable();
  }

  function bindSkillsTable() {
    if (!D.skills || !D.skills.length) return;
    const toolbar = $('#skTb');
    const body = $('#skBody');
    const count = $('#skCount');
    const search = toolbar && toolbar.querySelector('input.filter-search');
    if (!toolbar || !body || !count || !search) return;
    const stateKey = 'skills-filters';
    const state = loadState(stateKey, { cat: 'all', search: search.value || '' });
    state.cat = ['all', 'Combat', 'Weapon', 'Utility'].includes(state.cat) ? state.cat : 'all';
    if (state.search) search.value = state.search;
    function applyAndRender() {
      saveState(stateKey, state);
      let rows = D.skills.slice();
      if (state.cat !== 'all') rows = rows.filter((s) => s.category === state.cat);
      if (state.search) {
        const q = filterText(state.search);
        rows = rows.filter((s) => [s.name, s.id, D.skillGuide.names[s.id]].some(name => name && filterText(name).includes(q)));
      }
      $('#skBody').innerHTML = skillRowsHTML(rows);
      $('#skCount').textContent = `${rows.length} of ${D.skills.length}`;
      document.querySelectorAll('#skTb [data-f="cat"]').forEach((b) => {
        const active = b.dataset.v === state.cat;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
    }
    toolbar.querySelectorAll('[data-f="cat"]').forEach((b) => {
      b.addEventListener('click', () => { state.cat = b.dataset.v; applyAndRender(); });
    });
    search.addEventListener('input', () => { state.search = search.value; applyAndRender(); });
    applyAndRender();
    toolbar.hidden = false;
  }

  function skillRowsHTML(rows) {
    return rows.length === 0
      ? `<tr><td colspan="3"><div class="empty-result">No skills match.</div></td></tr>`
      : rows.map((s) => `
        <tr>
          <td><a href="/skills/${esc(s.id)}/" class="row-link">${esc(D.skillGuide.names[s.id] || s.name)}</a></td>
          <td>${tag(s.category)}</td>
          <td>${esc(D.skillGuide.governs[s.id])}</td>
        </tr>`).join('');
  }

  function renderWeaponsList() {
    const initialState = loadState('weapons-filters', { type: 'all', search: '' });
    const initialRows = D.weapons.slice();
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Weapons</h1>
        <div class="breadcrumb">Home / Weapons</div>
        <p>${esc(listIntro('weapons'))}</p>
        ${D.weaponGuide.body}
        <div class="toolbar" hidden id="wpnTb">
          <div class="filter-group">
            <span class="filter-label">Type</span>
            ${['all', 'Melee', 'Ranged'].map((t) => `<button data-f="type" data-v="${t}">${titleCase(t)}</button>`).join('')}
          </div>
          <input type="text" class="filter-search" aria-label="Filter weapons by name" placeholder="Filter by name…" data-f="search" value="${esc(initialState.search)}">
          <span class="result-count" role="status" id="wpnCount">${D.weapons.length} of ${D.weapons.length}</span>
        </div>
        <div class="table-wrap directory-results">
          <table class="data" aria-label="Weapons guides">
            <thead><tr><th>Weapon</th><th>Category</th><th>Type</th><th>What to check</th></tr></thead>
            <tbody id="wpnBody">${weaponRowsHTML(initialRows)}</tbody>
          </table>
        </div>
        ${sourceNotes(D.weaponGuide, true)}
      </div>
      ${adSlot('in-article')}
    `;
    bindWeaponsTable();
  }

  function bindWeaponsTable() {
    if (!D.weapons || !D.weapons.length) return;
    const toolbar = $('#wpnTb');
    const body = $('#wpnBody');
    const count = $('#wpnCount');
    const search = toolbar && toolbar.querySelector('input.filter-search');
    if (!toolbar || !body || !count || !search) return;
    const stateKey = 'weapons-filters';
    const state = loadState(stateKey, { type: 'all', search: search.value || '' });
    state.type = ['all', 'Melee', 'Ranged'].includes(state.type) ? state.type : 'all';
    if (state.search) search.value = state.search;
    function applyAndRender() {
      saveState(stateKey, state);
      let rows = D.weapons.slice();
      if (state.type !== 'all') rows = rows.filter((w) => w.weaponType === state.type);
      if (state.search) {
        const q = filterText(state.search);
        rows = rows.filter((w) => filterText(w.name).includes(q));
      }
      $('#wpnBody').innerHTML = weaponRowsHTML(rows);
      $('#wpnCount').textContent = `${rows.length} of ${D.weapons.length}`;
      document.querySelectorAll('#wpnTb [data-f="type"]').forEach((b) => {
        const active = b.dataset.v === state.type;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
    }
    toolbar.querySelectorAll('[data-f="type"]').forEach((b) => {
      b.addEventListener('click', () => { state.type = b.dataset.v; applyAndRender(); });
    });
    search.addEventListener('input', () => { state.search = search.value; applyAndRender(); });
    applyAndRender();
    toolbar.hidden = false;
  }

  function weaponRowsHTML(rows) {
    return rows.length === 0
      ? `<tr><td colspan="4"><div class="empty-result">No weapons match.</div></td></tr>`
      : rows.map((w) => `
        <tr>
          <td><a href="/weapons/${esc(w.id)}/" class="row-link">${esc(w.name)}</a></td>
          <td>${tag(w.cat)}</td>
          <td>${tag(w.weaponType, w.weaponType === 'Ranged' ? 'bad' : '')}</td>
          <td>${esc(w.bestFor)}</td>
        </tr>`).join('');
  }

  /* ============================================================
     DETAIL PAGES
     ============================================================ */
  function renderDetail(section, id) {
    const arr = D[ARR[section]] || [];
    const e = byId(arr, id);
    if (!e) return render404(section + '/' + id);

    if (section === 'guides') return renderGuideDetail(e);

    let headClass = '';
    let titleTag = '';
    if (section === 'factions') { headClass = dispoClass(e.disposition) === 'good' ? 'pos' : (dispoClass(e.disposition) === 'bad' ? 'neg' : ''); titleTag = ' ' + tag(e.disposition, dispoClass(e.disposition)); }
    if ((section === 'regions' || section === 'creatures') && e.danger) { headClass = dangerClass(e.danger) === 'bad' ? 'neg' : 'pos'; titleTag = ' ' + tag(e.danger, dangerClass(e.danger)); }

    const modList = (section === 'mods' && e.modList && e.modList.length) ? `
      <h3>Recommended Mods</h3>
      <div class="mod-list">
        ${e.modList.map((x) => `
          <div class="mod-row">
            <div class="mod-name">${esc(x.name)}</div>
            <div class="mod-why">${esc(x.why)}</div>
          </div>`).join('')}
      </div>` : '';

    let topCallout = '';
    if (e.warn) topCallout += calloutBlock('warn', 'Beginner Warning', e.warn);
    if (e.tip) topCallout += calloutBlock('tip', "Wanderer's Tip", e.tip);

    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <div class="breadcrumb"><a href="/${section}">${esc(LABEL[section])}</a> / ${esc(e.name)}</div>
        <div class="detail-grid">
          <div class="article">
            <h1>${esc(e.headline || e.name)}${titleTag}</h1>
            ${heroBlock(section, e)}
            ${e.intro ? `<p class="lore">${esc(e.intro)}</p>` : ''}
            ${e.summary ? `<p>${esc(e.summary)}</p>` : ''}
            ${topCallout}
            ${sectionsHTML(e.sections)}
            ${modList}
            ${e.fieldNote ? '' : wandererTip()}
            ${relatedBlock(e)}
            ${sourceNotes(e, e.articleReferences || (section === 'creatures' && e.sources?.some(s => s.url)))}
          </div>
          <div>
            ${infoboxBlock(e, headClass)}
          </div>
        </div>
      </div>
      ${adSlot('in-article')}
    `;
  }

  function renderGuideDetail(g) {
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page article">
        <div class="breadcrumb"><a href="/guides">Survival Guides</a> / ${esc(g.title)}</div>
        <h1>${esc(g.title)} ${tag(g.difficulty, g.difficulty === 'Beginner' ? 'good' : '')}</h1>
        ${heroBlock('guides', g)}
        <p class="lore">${esc(g.tagline)}</p>
        <p>${esc(g.summary)}</p>
        ${sectionsHTML(g.sections)}
        ${g.fieldNote ? '' : wandererTip()}
        ${relatedBlock(g)}
        ${sourceNotes(g, g.articleReferences)}
      </div>
      ${adSlot('in-article')}
    `;
  }

  /* ============================================================
     TIPS / PATCHES
     ============================================================ */
  function renderTips() {
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Wanderer's Notes</h1>
        <div class="breadcrumb">Home / Wanderer's Notes</div>
        <p>If an injured scout falls behind after a fight, check the wound before moving the loot. A bad leg and a heavy pack can both slow a character. They need different fixes.</p>
        <h2>Should the medic get up?</h2>
        <p>Suppose your medic is playing dead beside a wounded scout. Check the area before giving an order. An ongoing Medic job can make a character stand up to help a nearby ally while enemies are still close.</p>
        <p>Once you decide it is safe to move, select the medic and click <strong>Medic</strong> for nearby casualties. Shift-click assigns an ongoing job. If you want to decide when the medic moves again, use the single click.</p>
        <h2>Can the scout walk out?</h2>
        <p>Use a First Aid Kit on organic cuts. Check the leg after bandaging. A Splint Kit can temporarily support a badly injured organic limb with bandaged damage. It cannot fix a leg that only has stun damage.</p>
        <p>Try a short walk back along the cleared path. If the scout still lags, give the heavy goods to another traveller and repeat the same walk. If that changes the pace, keep the load split. A splint does not guarantee full running speed.</p>
        <h2>Who carries the scout?</h2>
        <p>If the scout cannot walk, try a lightly loaded companion as the carrier. Picking someone up adds weight. Check how fast the carrier can move with the scout before you give them the scout’s pack as well. If the carrier now falls behind, move the goods to a third squad member or leave them for another trip.</p>
        <p>For the next outing, <a href="/guides/injury-recovery/">pack for injuries</a> and <a href="/guides/why-running-away-matters/">test your retreat route</a> before committing the whole squad.</p>
        ${sourceNotes({
          "lastUpdated": "2026-12-21",
          "buildStatus": "Unmodded Kenshi on PC. Example with organic squad members. The route test is a suggestion.",
          "sources": [
            {
              "label": "Kenshi Wiki · Guide to Health",
              "url": "https://kenshi.wiki/guide-to-health",
              "note": "Medic orders, playing dead, bandaging and leg splints."
            },
            {
              "label": "Kenshi Wiki · Medical Items",
              "url": "https://kenshi.wiki/medical-items",
              "note": "Organic first aid, temporary splints and the bandaging requirement."
            },
            {
              "label": "Kenshi Wiki · Encumbrance",
              "url": "https://kenshi.wiki/encumbrance",
              "note": "Carrying a body adds weight. Overloading a character reduces movement speed."
            }
          ]
        })}
      </div>
      ${adSlot('in-article')}
    `;
  }

  function renderPatches() {
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page">
        <h1>Patch Notes</h1>
        <div class="breadcrumb">Home / Patch Notes</div>
        <p><a class="btn" href="https://gamewikihub.com/news/#kenshi">Kenshi news &amp; updates &rarr;</a></p>
        <p>For a camera shortcut, check the Kenshi version. For a change to a mod, check the Forgotten Construction Set (FCS) version. Lo-Fi Games sometimes covers both in a single announcement.</p>
        <h2>April 1, 2024 · Kenshi 1.0.68</h2>
        <p>Press the <strong>semicolon key</strong> to toggle Free Camera Mode. For a portrait, try framing a squad member against the skyline with the rule-of-thirds grid. If the face is in shadow, try a different angle. The camera update did not add a time-of-day control.</p>
        <p>The announcement also includes a look at Kenshi 2. The camera feature is for the original game. Follow the prequel separately through the developer links below.</p>
        <h2>February 6, 2024 · Kenshi 1.0.64 and FCS 2.14</h2>
        <p>Lo-Fi moved both releases onto the main branch. Here is how to find the relevant change in the combined notes.</p>
        <ul>
          <li><strong>The new game window looks wrong with large text.</strong> Check the game changes under 1.0.62. That fix is part of the combined 1.0.64 release. Try the same text size when comparing builds.</li>
          <li><strong>A mod changed an item value.</strong> Check the FCS 2.14 section. Its detective feature shows which mods changed a value. Pick a single unexpected value and list the mods that touched it before changing your setup.</li>
        </ul>
        <p>Returning to the original game? <a href="/getting-started/">Compare starts</a> or <a href="/guides/surviving-first-week/">plan your first week</a>.</p>
        ${sourceNotes({
          "lastUpdated": "2026-12-21",
          "buildStatus": "Kenshi for PC. Selected historical releases and editor changes. Check the version you have installed.",
          "sources": [
            {
              "label": "Lo-Fi Games · Free Camera Mode",
              "url": "https://lofigames.com/kenshi-free-camera-mode-unreal-kenshi-2-news-qa-plus-a-brand-new-screenshot/",
              "note": "April 1, 2024. Framing grid, camera limits and separate Kenshi 2 news."
            },
            {
              "label": "Kenshi Wiki · Changelog",
              "url": "https://kenshi.wiki/changelog",
              "note": "Free camera toggle in 1.0.68."
            },
            {
              "label": "Lo-Fi Games · Kenshi 1.0.64 and FCS 2.14",
              "url": "https://lofigames.com/kenshi-1-0-64-fcs-2-14-patch-notes/",
              "note": "February 6, 2024. Main branch, start window fix and mod inspection tool."
            },
            {
              "label": "Lo-Fi Games · Kenshi 2",
              "url": "https://kenshi2when.com/",
              "note": "Prequel updates from the developer."
            }
          ]
        })}
      </div>
      ${adSlot('in-article')}
    `;
  }

  /* ============================================================
     INFO PAGES (about / privacy / contact)
     ============================================================ */
  function renderInfoPage(slug) {
    const pages = {
      'about': {
        title: 'About Kenshi Wiki',
        crumb: 'About',
        body: `
          <p>Kenshi Wiki is an unofficial fan guide on GameWikiHub, a personal project. Use the <a href="/guides/">survival guides</a> to plan what to do next or the <a href="/skills/">skill directory</a> to look up a particular skill.</p>
          <h3>How to read a guide</h3>
          <p>Look for the conditions behind an answer. For instance, the <a href="/skills/lockpicking/">Lockpicking guide</a> separates a normal attempt from the case of a prisoner trying to get out of a cage. If a number looks different in your game, check which situation the example describes.</p>
          <p>We use AI to help find source material, draft articles and flag claims for review. A suggested test is a way to check your own game. The <a href="/mods/">mod directory</a> points to author descriptions and suggests comparisons you can run on a separate save.</p>
          <h3>Report a correction</h3>
          <p>Use the <a href="/contact/">contact page</a> to report what you saw. Include the page address, your game version, any relevant mods and the result you expected. A screenshot or link to a patch note can help. Leave out private details.</p>
          <h3>Advertising and privacy</h3>
          <p>Some guide pages include advertising code. Read our <a href="/privacy-policy/">privacy policy</a> for information about cookies and your choices.</p>
        `
      },
      'privacy-policy': {
        title: 'Privacy Policy',
        crumb: 'Privacy Policy',
        body: `
          <p><strong>Effective date:</strong> December 18, 2026. Contact, storage and analytics details updated December 28, 2026.</p>
          <p>This Privacy Policy explains how Kenshi Wiki handles information when you visit this website.</p>
          <h3>Information we collect</h3>
          <p>Reading guides requires no account. If you email us, the contact address forwards your message and email address to a private QQ Mail inbox so the site operator can respond. Only the operator currently has access to the inbox. The operator has no routine deletion schedule. Messages may remain indefinitely, subject to the provider’s retention practices. Please leave out sensitive details.</p>
          <p>Basic technical information may be processed automatically by hosting, security, analytics and advertising providers. This can include IP address, browser type, device type, pages visited, referring pages, approximate location and timestamps.</p>
          <h3>Cookies and local storage</h3>
          <p>The <a href="/skills/">Skills</a> and <a href="/weapons/">Weapons</a> directories use <code>localStorage</code> when available to remember your filter selections and filter text in this browser. On a shared browser, clear the text and choose All before leaving the directory to reset those filters. Third-party services such as analytics or advertising providers may use cookies or similar technologies according to their own policies.</p>
          <h3>Analytics</h3>
          <p>GameWikiHub uses Cloudflare’s default services and Google AdSense. We have no separate visitor tracking tool. The search box at the top of the page matches text in your browser. Following a result requests the selected page. This site also requests styles from Google Fonts, which tailors the stylesheet to your browser.</p>
          <h3>Advertising</h3>
          <p>Pages on this network load Google AdSense code. Google and other vendors use advertising cookies where permitted. These let Google and its partners show ads based on previous visits to this site or other websites. They may also process IP addresses and device identifiers to measure ads and detect fraud.</p><p>You can turn off personalized ads in <a href="https://www.google.com/settings/ads">Google Ads Settings</a>. This does not turn off all ads. See <a href="https://policies.google.com/technologies/partner-sites">how Google uses site data</a> and <a href="https://optout.aboutads.info/">choices for participating third parties</a>.</p><p>See the <a href="https://gamewikihub.com/privacy-policy">GameWikiHub privacy policy</a> for network-wide data practices and privacy choices.</p><p>You can block cookies or clear site data in your browser. Clearing data may remove saved preferences and consent choices for that site.</p>
          <h3>Third-party links</h3>
          <p>This wiki may link to external websites, stores, social platforms, developer posts or community resources. We are not responsible for the privacy practices or content of third-party websites.</p>
          <h3>Children&rsquo;s privacy</h3>
          <p>This site is intended as a general game-information resource. It is not designed to knowingly collect personal information from children.</p>
          <h3>Changes to this policy</h3>
          <p>We may update this Privacy Policy as the site grows, especially when new analytics, advertising, contact or community features are added.</p>
          <h3>Contact</h3>
          <p>Questions about this policy can be sent through the <a href="/contact">Contact page</a>.</p>
        `
      },
      'contact': {
        title: 'Contact',
        crumb: 'Contact',
        body: `
          <p>Use this page to report incorrect wiki information, request removals, suggest new pages, or ask questions about Kenshi Wiki.</p>
          <h3>Email</h3>
          <p><a href="mailto:contact@gamewikihub.com?subject=Kenshi%20wiki">contact@gamewikihub.com</a></p>
          <h3>What to include</h3>
          <ul>
            <li>The page URL and your Kenshi version. Mention any mods that affect the result.</li>
            <li>What information is wrong, missing or outdated.</li>
            <li>A source, screenshot, patch note or clear explanation when available.</li>
          </ul>
          <h3>Unofficial site notice</h3>
          <p>This is an unofficial fan wiki. For official support, purchasing issues or bug reports, contact Lo-Fi Games or the relevant platform support channel.</p>
        `
      }
    };
    const p = pages[slug];
    if (!p) return render404(slug);
    main.innerHTML = `
      ${adSlot('banner')}
      <div class="page legal-page">
        <h1>${p.title}</h1>
        <div class="breadcrumb">Home / ${p.crumb}</div>
        ${p.body}
      </div>
    `;
  }

  function render404(slug) {
    main.innerHTML = `
      <div class="page">
        <h1>Trail Gone Cold</h1>
        <p>No survival record found for <code>${esc(slug)}</code>. The wind has buried the trail.</p>
        <p><a href="/">&larr; Back to safe ground</a></p>
      </div>
    `;
  }

  /* ============================================================
     SEARCH
     ============================================================ */
  function buildSearchIndex() {
    if (Array.isArray(D.searchIndex)) return D.searchIndex;
    const index = [];
    const add = (arr, section, sub, nameKey) => {
      (D[arr] || []).forEach((e) => index.push({
        title: e.headline || e[nameKey || 'name'], sub: sub, href: '/' + section + '/' + e.id
      }));
    };
    add('guides', 'guides', 'Guide', 'title');
    add('factions', 'factions', 'Faction');
    add('regions', 'regions', 'Region');
    add('cities', 'cities', 'City');
    add('skills', 'skills', 'Skill');
    add('weapons', 'weapons', 'Weapon');
    add('armor', 'armor', 'Armor');
    add('races', 'races', 'Race');
    add('baseBuilding', 'base-building', 'Base Building');
    add('mods', 'mods', 'Mod');
    add('lore', 'lore', 'Lore');
    add('creatures', 'creatures', 'Creature');
    index.push({ title: 'Getting Started', sub: 'Page', href: '/getting-started' });
    index.push({ title: "Wanderer's Notes", sub: 'Page', href: '/tips' });
    index.push({ title: 'Patch Notes', sub: 'Page', href: '/patches' });
    index.push({ title: 'About Kenshi Wiki', sub: 'Site Info', href: '/about' });
    index.push({ title: 'Privacy Policy', sub: 'Site Info', href: '/privacy-policy' });
    index.push({ title: 'Contact', sub: 'Site Info', href: '/contact' });
    return index;
  }

  const searchIndex = buildSearchIndex();

  // Use directory URLs in live search and filter results as well as in static pages.
  function pageHref(href) {
    return href.replace(/^(\/[\w-]+(?:\/[\w-]+)*)(?=[?#]|$)/, '$1/');
  }

  function runSearch(q) {
    if (!q) { searchResults.classList.remove('open'); return; }
    const ql = q.toLowerCase();
    const matches = searchIndex
      .filter((it) => {
        const haystack = [
          it.title,
          it.sub,
          it.desc,
          it.summary,
          Array.isArray(it.keywords) ? it.keywords.join(' ') : ''
        ].filter(Boolean).join(' ').toLowerCase();
        return haystack.includes(ql);
      })
      .sort((a, b) => {
        const ax = a.title.toLowerCase().indexOf(ql);
        const bx = b.title.toLowerCase().indexOf(ql);
        if (ax === -1 && bx === -1) return a.title.localeCompare(b.title);
        if (ax === -1) return 1;
        if (bx === -1) return -1;
        return ax - bx;
      })
      .slice(0, 12);
    searchResults.innerHTML = matches.length
      ? matches.map((m) => `<a href="${esc(pageHref(m.href))}">${esc(m.title)}<span class="cat">${esc(m.sub)}</span></a>`).join('')
      : '<div class="empty">No survival records match.</div>';
    searchResults.classList.add('open');
  }

  searchInput.addEventListener('input', () => runSearch(searchInput.value.trim()));
  searchInput.addEventListener('focus', () => { if (searchInput.value.trim()) runSearch(searchInput.value.trim()); });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search')) searchResults.classList.remove('open');
  });
  searchResults.addEventListener('click', () => {
    setTimeout(() => {
      searchInput.value = '';
      searchResults.classList.remove('open');
    }, 50);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
    } else if (e.key === 'Escape' && document.activeElement === searchInput) {
      searchInput.value = '';
      searchResults.classList.remove('open');
      searchInput.blur();
    }
  });

  if (menuToggle) menuToggle.onclick = () => leftNav.classList.toggle('open');

  function loadState(key, defaults) {
    try {
      const raw = localStorage.getItem('kw:' + key);
      if (!raw) return Object.assign({}, defaults);
      return Object.assign({}, defaults, JSON.parse(raw));
    } catch (e) { return Object.assign({}, defaults); }
  }
  function saveState(key, state) {
    try { localStorage.setItem('kw:' + key, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  // Static pages are fully prerendered. Let normal links load their matching
  // files so local servers, crawlers and deployed hosting all behave the same.

  function hydrateStaticPage() {
    const route = parseRoute();
    if (route === '/skills') bindSkillsTable();
    if (route === '/weapons') bindWeaponsTable();
    loadAds();
  }

  function releaseLoadingBuffer() {
    const body = document.body;
    if (!body || !body.classList.contains('is-loading')) return;
    body.classList.add('chrome-ready');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setTimeout(() => {
          body.classList.add('content-ready');
          body.classList.remove('is-loading');
          const buffer = document.getElementById('pageLoadBuffer');
          if (buffer) {
            setTimeout(() => buffer.remove(), 360);
          }
        }, 260);
      });
    });
  }

  if (window.__KW_PRERENDER__) {
    window.addEventListener('popstate', () => {
      leftNav.classList.remove('open');
      navigate();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    navigate();
  } else {
    hydrateStaticPage();
    releaseLoadingBuffer();
  }
  if (document.documentElement?.hasAttribute?.('data-gwh-static')) document.documentElement.classList.add('gwh-bound');
})();
