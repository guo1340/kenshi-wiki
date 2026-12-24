/* ============================================================
   Kenshi Wiki — Meta
   Shared SEO + JSON-LD resolution. Used by app.js (dynamic
   meta on client navigation) and build.js (static prerender).
   Depends on window.WikiData. No DOM access.
   ============================================================ */

(function () {
  const root = typeof window !== 'undefined' ? window : globalThis;
  const D = root.WikiData;
  if (!D) return;

  const S = D.site;

  /* url segment -> { arr: data array name, label } */
  const SECTIONS = {
    guides: { arr: 'guides', label: 'Survival Guides' },
    factions: { arr: 'factions', label: 'Factions' },
    regions: { arr: 'regions', label: 'Regions & Map' },
    cities: { arr: 'cities', label: 'Cities & Settlements' },
    skills: { arr: 'skills', label: 'Skills & Stats' },
    weapons: { arr: 'weapons', label: 'Weapons' },
    armor: { arr: 'armor', label: 'Armor' },
    races: { arr: 'races', label: 'Races' },
    'base-building': { arr: 'baseBuilding', label: 'Base Building' },
    mods: { arr: 'mods', label: 'Mods' },
    lore: { arr: 'lore', label: 'Lore' },
    creatures: { arr: 'creatures', label: 'Creatures' }
  };

  /* sections that carry a hero image */
  const HERO_SECTIONS = [
    'guides', 'regions', 'cities', 'factions', 'creatures', 'lore',
    'skills', 'weapons', 'armor', 'races', 'base-building', 'mods'
  ];

  const LIST_DESC = {
    guides: 'Choose the right kit for an injured scout in Kenshi and find guides to survival, trading, combat, settlements, squad roles and challenge runs.',
    factions: 'Check Kenshi faction alliances before meeting Grey in Spring, plan a supply stop with a Hiver and tell the Skeleton Bandits from the Skin Bandits.',
    regions: 'Find Black Desert City in the Deadlands, compare acid and gas hazards and choose a Kenshi travel guide for the next part of your route.',
    cities: 'Find Beep, budget for Green and locate the Great Library. Compare the starting factions and destinations of twelve Kenshi towns.',
    skills: 'Compare 18 Kenshi skills and stats. Find the right skill for landing a hit, improving weapon damage, carrying supplies or repairing a squad member.',
    weapons: 'Compare Kenshi weapons by class, reach, indoor modifiers and slot size. Check which blades fit beside a crossbow or heavy weapon.',
    armor: 'Compare Kenshi armour by body coverage, weather protection and skill modifiers. Learn how to fit a robotic limb and check it for wear.',
    races: 'Compare Kenshi race choices for Farming, Cooking, smithing and repairs. Check which recruit can wear your spare Crab Helmet.',
    'base-building': 'Trace water from a Kenshi well to the farm, check job order and compare iron plate production with hauling before adding another refinery.',
    mods: 'Kenshi mod guides — essential, QoL, graphics, combat, overhaul, performance and difficulty mods, with compatibility and load-order notes.',
    lore: 'Follow the evidence for Stobe and the Behemoths at Obedience, then place Cat-Lon and the Exiles on a Kenshi timeline.',
    creatures: 'Plan a rescue in Kenshi when Blood Spiders, Security Spiders or Fogmen strike. Check what River Raptors eat and where to watch for wild packs.',
    tips: "Choose a Medic order, check whether a leg can take a splint and test which Kenshi squad member can carry an injured scout home.",
    patches: 'Find the Kenshi 1.0.68 free camera key, the large text fix in the 1.0.64 release and the mod detective feature in FCS 2.14.'
  };

  const STATIC_SEO = {
    'getting-started': {
      title: 'Getting Started | ' + S.titleSuffix,
      description: 'Start as a Wanderer in The Hub, check the bar for food and budget your first 1,000 Cats before travelling toward Squin.'
    },
    about: {
      title: 'About | ' + S.titleSuffix,
      description: 'About the Kenshi Survival Wiki — an unofficial, practical fan guide to surviving the wasteland of Kenshi.'
    },
    'privacy-policy': {
      title: 'Privacy Policy | ' + S.titleSuffix,
      description: 'Privacy policy for the Kenshi Survival Wiki, covering analytics, advertising, cookies and local storage.'
    },
    contact: {
      title: 'Contact | ' + S.titleSuffix,
      description: 'Contact the Kenshi Survival Wiki to report corrections, request removals or suggest new wiki pages.'
    }
  };

  function clean(route) {
    route = (route || '/').replace(/\/+$/, '');
    return route === '' ? '/' : route;
  }

  function entityName(e) {
    return e ? (e.name || e.title || '') : '';
  }

  function plain(s) {
    return String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  }

  function clip(s, max) {
    s = plain(s);
    max = max || 158;
    if (s.length <= max) return s;
    const cut = s.slice(0, max);
    const sp = cut.lastIndexOf(' ');
    return (sp > 60 ? cut.slice(0, sp) : cut).replace(/[,;:.\s]+$/, '') + '…';
  }

  /* resolve a route string to {kind, section, entity, slug} */
  function routeInfo(route) {
    route = clean(route);
    if (route === '/' || route === '/index.html') return { kind: 'home', route: '/' };
    const seg = route.split('/').filter(Boolean);
    if (seg.length === 1) {
      const k = seg[0];
      if (SECTIONS[k]) return { kind: 'list', section: k, route: route };
      if (k === 'tips' || k === 'patches') return { kind: 'list', section: k, route: route };
      if (STATIC_SEO[k]) {
        return { kind: (k === 'getting-started' ? 'static' : 'info'), slug: k, route: route };
      }
      return { kind: 'unknown', route: route };
    }
    if (seg.length === 2 && SECTIONS[seg[0]]) {
      const arr = D[SECTIONS[seg[0]].arr] || [];
      const entity = arr.find((x) => x.id === seg[1]);
      if (entity) return { kind: 'detail', section: seg[0], entity: entity, route: route };
    }
    return { kind: 'unknown', route: route };
  }

  /* hero image {src, alt} for a detail entity, or null */
  function heroFor(section, entity) {
    if (!entity || entity.omitHero || HERO_SECTIONS.indexOf(section) === -1) return null;
    const name = entityName(entity);
    return {
      src: '/assets/images/' + section + '/' + entity.id + '.jpg',
      alt: entity.heroAlt || (name + ' — Kenshi ' + (SECTIONS[section].label) + ' reference image')
    };
  }

  function abs(path) {
    if (!path) return S.baseUrl + S.defaultOgImage;
    if (/^https?:/.test(path)) return path;
    return S.baseUrl + path;
  }

  function deriveDescription(entity) {
    const src = entity.intro || entity.summary || entity.tagline || entity.governs ||
      entity.bestFor || '';
    return clip(src);
  }

  function deriveKeywords(section, entity) {
    const base = ['kenshi', 'kenshi wiki'];
    const n = entityName(entity).toLowerCase();
    if (n) base.push('kenshi ' + n.replace(/\s*\([^)]*\)\s*/g, '').trim());
    base.push('kenshi ' + (SECTIONS[section] ? SECTIONS[section].label.toLowerCase() : section));
    return base;
  }

  /* full SEO object for a route */
  function seoFor(route) {
    const info = routeInfo(route);
    const canonical = S.baseUrl + (info.route.endsWith('/') || info.route.endsWith('.html') ? info.route : info.route + '/');
    let title, description, ogImage, keywords, ogType = 'website';

    if (info.kind === 'home') {
      title = S.shortName + ' — Wasteland Survival Manual';
      description = 'Compare two Kenshi starts at The Hub, budget your first purchases, recover after fights and scout an outpost with this unofficial player guide.';
      ogImage = abs('/assets/images/hero/homepage-hero.jpg');
      keywords = ['kenshi wiki', 'kenshi guide', 'kenshi factions', 'kenshi map', 'kenshi survival'];
    } else if (info.kind === 'list') {
      const label = (SECTIONS[info.section] && SECTIONS[info.section].label) ||
        (info.section === 'tips' ? "Wanderer's Notes" : 'Patch Notes');
      title = label + ' | ' + S.titleSuffix;
      description = LIST_DESC[info.section] || S.defaultDescription;
      ogImage = abs(S.defaultOgImage);
      keywords = ['kenshi', 'kenshi ' + label.toLowerCase()];
    } else if (info.kind === 'static' || info.kind === 'info') {
      const st = STATIC_SEO[info.slug];
      title = st.title;
      description = st.description;
      ogImage = abs(S.defaultOgImage);
      keywords = ['kenshi', 'kenshi wiki'];
    } else if (info.kind === 'detail') {
      const e = info.entity;
      const seo = e.seo || {};
      title = seo.title || (entityName(e) + ' | ' + S.titleSuffix);
      description = seo.description || deriveDescription(e);
      keywords = seo.keywords || deriveKeywords(info.section, e);
      const hero = heroFor(info.section, e);
      ogImage = abs(seo.ogImage || (hero ? hero.src : S.defaultOgImage));
      ogType = 'article';
    } else {
      title = 'Trail Gone Cold | ' + S.titleSuffix;
      description = S.defaultDescription;
      ogImage = abs(S.defaultOgImage);
      keywords = ['kenshi', 'kenshi wiki'];
    }

    return {
      title: title,
      description: description,
      canonical: canonical,
      ogTitle: title,
      ogDescription: description,
      ogImage: ogImage,
      ogType: ogType,
      keywords: keywords
    };
  }

  /* JSON-LD structured data for a route */
  function jsonLdFor(route) {
    const info = routeInfo(route);
    const seo = seoFor(route);
    const publisher = {
      '@type': 'Organization',
      name: S.name,
      url: S.baseUrl
    };

    if (info.kind === 'home') {
      return {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: S.name,
        url: S.baseUrl,
        description: seo.description,
        dateModified: '2026-12-18',
        publisher: publisher
      };
    }
    if (info.kind === 'list') {
      return {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: seo.title,
        description: seo.description,
        url: seo.canonical,
        isPartOf: { '@type': 'WebSite', name: S.name, url: S.baseUrl },
        publisher: publisher
      };
    }
    if (info.kind === 'detail') {
      const e = info.entity;
      return {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: e.headline || entityName(e),
        description: seo.description,
        image: seo.ogImage,
        url: seo.canonical,
        datePublished: '2026-05-23',
        dateModified: (e.lastUpdated || S.lastUpdated),
        author: { '@type': 'Organization', name: S.name },
        publisher: publisher,
        mainEntityOfPage: { '@type': 'WebPage', '@id': seo.canonical }
      };
    }
    return {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: seo.title,
      description: seo.description,
      url: seo.canonical,
      publisher: publisher
    };
  }

  root.WikiMeta = {
    routeInfo: routeInfo,
    seoFor: seoFor,
    jsonLdFor: jsonLdFor,
    heroFor: heroFor,
    sections: SECTIONS,
    heroSections: HERO_SECTIONS
  };
})();
