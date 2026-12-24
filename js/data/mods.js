/* Auto-generated lightweight Kenshi data chunk. */
(function () {
  const root = typeof window !== 'undefined' ? window : globalThis;
  root.WikiData = root.WikiData || {};
  Object.assign(root.WikiData, {
  "mods": [
    {
      "name": "Essential Mods",
      "id": "essential-mods",
      "headline": "Essential Mods for a first Kenshi setup",
      "seo": {
        "title": "Essential Mods for a first Kenshi setup | Kenshi Wiki",
        "description": "Decide whether you need an interface change or a combat change, then use Attack Slots x3 to check which mod should load last."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "Start with one problem you can describe. If you want larger or clearer text, try an interface change first. If you want more fighters to engage one target at once, examine the combat rules.",
      "summary": "Keep one unchanged save and use a separate copy for comparisons. Enable a single candidate in the launcher’s Mods tab.",
      "infobox": [
        [
          "First test",
          "One change"
        ],
        [
          "Combat example",
          "Attack Slots x3"
        ],
        [
          "Check in",
          "Launcher Mods tab"
        ]
      ],
      "sections": [
        {
          "h": "Would you keep the original fight?",
          "body": "<p>The Attack Slots x3 author describes a change from one attack slot to three on the same target. If you want the original limit, leave this mod out even if it appears in a recommended collection.</p>"
        },
        {
          "h": "Count attackers, not the whole squad",
          "body": "<p>Picture four fighters facing a single enemy. Under a three-slot limit, at most three can use those slots at once. A fourth fighter does not add another slot. The setting alone says nothing about how many attacks will land.</p>"
        },
        {
          "h": "Resolve a disagreement",
          "body": "<p>Suppose another mod sets two slots. If you want three, the Attack Slots x3 author recommends placing it at the bottom so its value wins. Apply that advice to this setting. A different conflict may need a different order.</p>"
        },
        {
          "h": "Keep a short change log",
          "body": "<p>Write down the original setting, the one change you made and what you expected to see. If the change was for readability, check the same inventory screen instead of starting a new fight. Keep only changes you can explain.</p>"
        }
      ],
      "fieldNote": "An entry on a recommended list is a candidate. Decide what you want to change before enabling it.",
      "related": [
        {
          "href": "/mods/qol-mods",
          "label": "Compare interface changes"
        },
        {
          "href": "/mods/combat-mods",
          "label": "Combat modifications"
        },
        {
          "href": "/mods/overhaul-mods",
          "label": "Check larger bundles"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/mods",
          "label": "Kenshi launcher",
          "note": "Where to enable mods and arrange the list."
        },
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=1257514584",
          "label": "Attack Slots x3",
          "note": "Original and replacement slot limits and the author’s placement advice."
        },
        {
          "url": "https://kenshi.wiki/why-load-order-matters-and-other-faq-about-using-mods",
          "label": "Mod load order",
          "note": "Later changes to a shared value win. A patch follows its parent mods."
        }
      ],
      "lastUpdated": "2026-12-24",
      "buildStatus": "Kenshi on PC. Mod author descriptions only. Check dependencies and current Workshop warnings first."
    },
    {
      "name": "QoL Mods",
      "id": "qol-mods",
      "headline": "QoL Mods for readable menus and clearer routes",
      "seo": {
        "title": "QoL Mods for readable menus and clearer routes | Kenshi Wiki",
        "description": "Compare Dark UI with a labelled map, test text at your own resolution and decide how much route information you want before exploring."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "If item names are hard to read, test the interface. If you can read them but lose your route between towns, compare map labels instead.",
      "summary": "Use the same save, camera position and display settings for the first comparison. Change just one thing so you can tell what helped.",
      "infobox": [
        [
          "Text test",
          "Dark UI"
        ],
        [
          "Route test",
          "Nice Map"
        ],
        [
          "Compare",
          "Same display settings"
        ]
      ],
      "sections": [
        {
          "h": "Read a crowded panel",
          "body": "<p>Open an inventory with several similar items. Pick a name, a quantity and a description to read before and after the interface change. If you can distinguish the items but lose the smallest text, record that separately.</p>"
        },
        {
          "h": "Try the author’s display setting",
          "body": "<p>The Dark UI author suggests 1920 × 1080 in a borderless window and recommends trying another resolution if text is hard to read. If your display supports it, compare that setup with your usual one. Keep the setting that makes the smallest labels legible.</p>"
        },
        {
          "h": "Choose how much the map reveals",
          "body": "<p>The Zones, Zone names and Roads edition of Nice Map draws region boundaries and adds names and roads. Try tracing a route you already know. If you want to discover roads yourself, a labelled road map may give away more than you want.</p>"
        },
        {
          "h": "Check the version before keeping it",
          "body": "<p>The Nice Map author names Kenshi 1.0.9. Treat that as the documented version. Check current warnings and inspect the map on your own build before relying on the roads for a longer trip.</p>"
        }
      ],
      "fieldNote": "Test menu contrast and route information separately. A clearer map cannot tell you whether the inventory font improved.",
      "related": [
        {
          "href": "/mods/dark-ui",
          "label": "Dark UI"
        },
        {
          "href": "/mods/essential-mods",
          "label": "Plan a first mod list"
        },
        {
          "href": "/mods/genesis",
          "label": "Consider a map-only download"
        }
      ],
      "sources": [
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=1200632417",
          "label": "Dark UI",
          "note": "Display recommendations and resolution troubleshooting."
        },
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=1613829988",
          "label": "Nice Map",
          "note": "Specific edition, visual additions and version stated by the author."
        }
      ],
      "lastUpdated": "2026-12-24",
      "buildStatus": "Kenshi on PC. Mod author descriptions only. Readability depends on the display. No current compatibility claim."
    },
    {
      "id": "graphics-mods",
      "name": "Graphics Mods",
      "summary": "Visual mods that sharpen Kenshi's sand-worn world — at a performance cost worth measuring.",
      "intro": "Kenshi's art holds up, but graphics mods can make the wasteland genuinely striking. Just watch your frame rate.",
      "sections": [
        {
          "h": "What This Covers",
          "body": "<p>Graphics mods improve textures, lighting, weather and environmental detail, sharpening Kenshi's desolate atmosphere.</p>"
        },
        {
          "h": "Performance Impact",
          "body": "<p>Higher-resolution textures and richer effects raise memory and GPU load. Kenshi is already heavy in large battles — test graphics mods before committing a long run.</p>"
        },
        {
          "h": "Compatibility & Order",
          "body": "<p>Visual mods rarely conflict with gameplay overhauls but can conflict with each other. Pick one texture overhaul, not three.</p>"
        }
      ],
      "modList": [
        {
          "name": "Kenshi HD textures packs",
          "why": "Higher-resolution environment and character textures."
        },
        {
          "name": "Reactive World (visual side)",
          "why": "Visibly changes towns as the world state shifts."
        },
        {
          "name": "Weather and lighting tweaks",
          "why": "Richer dust storms, skies and ambient lighting."
        }
      ],
      "infobox": [
        [
          "Category",
          "Visual"
        ],
        [
          "Risk",
          "Low (gameplay)"
        ],
        [
          "Cost",
          "Performance"
        ],
        [
          "Beginner",
          "Optional"
        ]
      ],
      "related": [
        {
          "href": "/mods/performance-mods",
          "label": "Performance Mods"
        },
        {
          "href": "/mods/reactive-world",
          "label": "Reactive World"
        },
        {
          "href": "/mods/essential-mods",
          "label": "Essential Mods"
        }
      ],
      "sources": [
        "kenshiWiki",
        "redditCommunity"
      ]
    },
    {
      "id": "combat-mods",
      "name": "Combat Mods",
      "summary": "Mods that retune fighting — animations, attack slots, damage and AI — for a sharper, fairer brawl.",
      "intro": "Vanilla Kenshi combat is good but clunky. Combat mods file down the clunk and, sometimes, raise the stakes.",
      "sections": [
        {
          "h": "What This Covers",
          "body": "<p>Combat mods adjust attack slots, animation speed, damage values, weapon balance and enemy AI to make fights flow better or hit harder.</p>"
        },
        {
          "h": "Compatibility",
          "body": "<p>Combat mods that change core values can conflict with overhauls like Genesis or Kaizo, which already retune combat. Do not stack competing combat mods.</p>"
        },
        {
          "h": "Beginner Friendliness",
          "body": "<p>QoL-style combat mods (more attack slots, smoother animations) are beginner-safe. Difficulty-raising combat mods are not — learn vanilla first.</p>"
        }
      ],
      "modList": [
        {
          "name": "Attack Slots +",
          "why": "Allows more attackers per target — fixes vanilla’s combat queue."
        },
        {
          "name": "Combat animation overhauls",
          "why": "Smoother, more readable attack and block animations."
        },
        {
          "name": "Smarter combat AI mods",
          "why": "Makes enemies position and target more intelligently."
        }
      ],
      "infobox": [
        [
          "Category",
          "Combat"
        ],
        [
          "Risk",
          "Medium"
        ],
        [
          "Conflicts with",
          "Combat overhauls"
        ],
        [
          "Beginner",
          "Mixed"
        ]
      ],
      "related": [
        {
          "href": "/mods/overhaul-mods",
          "label": "Overhaul Mods"
        },
        {
          "href": "/mods/difficulty-mods",
          "label": "Difficulty Mods"
        },
        {
          "href": "/guides/melee-combat-basics",
          "label": "Melee Combat Basics"
        }
      ],
      "sources": [
        "kenshiWiki",
        "redditCommunity"
      ]
    },
    {
      "name": "Overhaul Mods",
      "id": "overhaul-mods",
      "headline": "Overhaul Mods and conflicting town changes",
      "seo": {
        "title": "Overhaul Mods and conflicting town changes | Kenshi Wiki",
        "description": "Read a town override patch, check which parent mods it needs and compare a documented patch with an explicitly incompatible pair."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "Before combining overhauls, pick a town that both projects change. Check which event changes its owner and whether a patch covers that exact overlap.",
      "summary": "Universal Wasteland Expansion describes towns changing hands after leaders are captured or killed. A normal visit before that event can miss the conflict.",
      "infobox": [
        [
          "Example",
          "UWE and Kenshi Kaizo"
        ],
        [
          "Patch scope",
          "Town overrides"
        ],
        [
          "Placement",
          "After both parents"
        ]
      ],
      "sections": [
        {
          "h": "Read the requirements first",
          "body": "<p>The UWE and Kenshi Kaizo compatibility patch lists both projects as required items. If you use only UWE, leave the two-project patch out. If you use both, compare your installed versions with the current requirements.</p>"
        },
        {
          "h": "Put the patch where it can work",
          "body": "<p>For an ordinary shared setting, the later edit wins. A patch intended to reconcile two mods should follow both. That tells you where the patch belongs relative to its parents. Check their instructions separately before deciding which parent goes first.</p>"
        },
        {
          "h": "Test the event you care about",
          "body": "<p>In a disposable save, record the town owner and the leader’s status. Check again after the intended event and after reloading. If the expected owner never appears, check the event conditions and patch coverage before reordering unrelated mods.</p>"
        },
        {
          "h": "When to use separate saves",
          "body": "<p>The Reactive World listing explicitly flags Project Genesis as incompatible. The UWE and Kaizo patch addresses a different pair. Keep Genesis and Reactive World in separate campaigns.</p>"
        }
      ],
      "fieldNote": "Write the two parent names beside each patch. Recheck the list whenever one parent changes.",
      "related": [
        {
          "href": "/mods/universal-wasteland-expansion",
          "label": "Universal Wasteland Expansion"
        },
        {
          "href": "/mods/kaizo",
          "label": "Kenshi Kaizo"
        },
        {
          "href": "/mods/reactive-world",
          "label": "Reactive World"
        }
      ],
      "sources": [
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2142406806",
          "label": "Universal Wasteland Expansion",
          "note": "Leadership changes and town ownership."
        },
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2294357535",
          "label": "UWE and Kenshi Kaizo patch",
          "note": "Required items and scope of the town overrides."
        },
        {
          "url": "https://kenshi.wiki/why-load-order-matters-and-other-faq-about-using-mods",
          "label": "Mod load order",
          "note": "Later changes to a shared value win. A patch follows its parent mods."
        },
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=1358096888",
          "label": "Reactive World",
          "note": "Shidan’s description of world states, imports, placement and incompatible mods."
        }
      ],
      "lastUpdated": "2026-12-24",
      "buildStatus": "Kenshi on PC. Mod author descriptions only. The example does not certify compatibility with a current build."
    },
    {
      "id": "base-building-mods",
      "name": "Base Building Mods",
      "summary": "Mods that expand and smooth base construction — more buildings, better placement, deeper production.",
      "intro": "Base building is one of Kenshi's deepest systems and one of its fiddliest. These mods keep the depth and lose the fiddle.",
      "sections": [
        {
          "h": "What This Covers",
          "body": "<p>Base-building mods add new structures, improve placement and snapping, expand production chains, and refine the construction interface.</p>"
        },
        {
          "h": "Compatibility",
          "body": "<p>Building mods that add structures are usually safe; those that rework production can conflict with overhauls. Check notes before mixing.</p>"
        },
        {
          "h": "Beginner Friendliness",
          "body": "<p>Placement and interface improvements are beginner-friendly. Mods that add complex new production chains are better saved for experienced builders.</p>"
        }
      ],
      "modList": [
        {
          "name": "Better building placement mods",
          "why": "Easier, more forgiving structure placement and snapping."
        },
        {
          "name": "More buildings / furniture packs",
          "why": "Expands the structures and decorations available."
        },
        {
          "name": "Expanded production mods",
          "why": "Adds new crafting and production options for self-sufficiency."
        }
      ],
      "infobox": [
        [
          "Category",
          "Base building"
        ],
        [
          "Risk",
          "Low–medium"
        ],
        [
          "Adds",
          "Structures, production"
        ],
        [
          "Beginner",
          "Mostly safe"
        ]
      ],
      "related": [
        {
          "href": "/base-building/best-base-locations",
          "label": "Best Base Locations"
        },
        {
          "href": "/mods/qol-mods",
          "label": "QoL Mods"
        },
        {
          "href": "/base-building/automated-production",
          "label": "Automated Production"
        }
      ],
      "sources": [
        "kenshiWiki",
        "redditCommunity"
      ]
    },
    {
      "id": "performance-mods",
      "name": "Performance Mods",
      "summary": "Mods that fight Kenshi's stutter — texture compression, optimisation tweaks and memory fixes.",
      "intro": "Kenshi can struggle in big battles and busy towns. Performance mods are how you keep it smooth.",
      "sections": [
        {
          "h": "What This Covers",
          "body": "<p>Performance mods reduce stutter and crashes through texture compression, optimisation tweaks and memory-handling fixes.</p>"
        },
        {
          "h": "Why You Need Them",
          "body": "<p>Large battles, populated cities and long sessions strain Kenshi's engine. Performance mods are among the highest-value installs for many players.</p>"
        },
        {
          "h": "Compatibility",
          "body": "<p>Performance mods are generally safe and compatible. Texture-compression mods pair well with graphics mods to offset their cost.</p>"
        }
      ],
      "modList": [
        {
          "name": "Compressed Textures Project",
          "why": "Major memory reduction with minimal visual loss."
        },
        {
          "name": "Optimisation / clutter-reduction mods",
          "why": "Reduce world clutter and draw load for steadier frame rates."
        },
        {
          "name": "Memory and stability tweaks",
          "why": "Reduce crashes in long sessions and large fights."
        }
      ],
      "infobox": [
        [
          "Category",
          "Performance"
        ],
        [
          "Risk",
          "Very low"
        ],
        [
          "Helps",
          "Stutter, crashes"
        ],
        [
          "Beginner",
          "Recommended"
        ]
      ],
      "related": [
        {
          "href": "/mods/essential-mods",
          "label": "Essential Mods"
        },
        {
          "href": "/mods/graphics-mods",
          "label": "Graphics Mods"
        },
        {
          "href": "/guides/hardcore-settings",
          "label": "Hardcore Survival Settings"
        }
      ],
      "sources": [
        "kenshiWiki",
        "redditCommunity"
      ]
    },
    {
      "id": "difficulty-mods",
      "name": "Difficulty Mods",
      "summary": "Mods for players who found vanilla Kenshi too soft — harsher economies, deadlier enemies, scarcer resources.",
      "intro": "Some players finish Kenshi and want it to hurt more. Difficulty mods oblige them, thoroughly.",
      "sections": [
        {
          "h": "What This Covers",
          "body": "<p>Difficulty mods raise the challenge — stronger enemies, harsher economies, scarcer food and water, and reduced player advantages.</p>"
        },
        {
          "h": "Compatibility",
          "body": "<p>Difficulty mods often overlap with overhauls and combat mods. Stacking several can produce a brutally unbalanced game — add them one at a time.</p>"
        },
        {
          "h": "Beginner Friendliness",
          "body": "<p>Strictly for experienced players. Vanilla Kenshi is already punishing; difficulty mods are a second-playthrough choice, not a first.</p>"
        }
      ],
      "modList": [
        {
          "name": "Harder enemies / scaling mods",
          "why": "Strengthens bandits, raiders and creatures."
        },
        {
          "name": "Harsher survival mods",
          "why": "Tightens food, water and environmental pressure."
        },
        {
          "name": "Reduced player advantage mods",
          "why": "Cuts XP rates and economic margins for a slower grind."
        }
      ],
      "infobox": [
        [
          "Category",
          "Difficulty"
        ],
        [
          "Risk",
          "High (balance)"
        ],
        [
          "Audience",
          "Veterans"
        ],
        [
          "Beginner",
          "Not recommended"
        ]
      ],
      "related": [
        {
          "href": "/mods/overhaul-mods",
          "label": "Overhaul Mods"
        },
        {
          "href": "/guides/hardcore-settings",
          "label": "Hardcore Survival Settings"
        },
        {
          "href": "/guides/ironman-challenge",
          "label": "Ironman Challenge"
        }
      ],
      "sources": [
        "kenshiWiki",
        "redditCommunity"
      ]
    },
    {
      "name": "Reactive World",
      "id": "reactive-world",
      "headline": "Reactive World after the Dust King falls",
      "seo": {
        "title": "Reactive World after the Dust King falls | Kenshi Wiki",
        "description": "Trace the Dust Bandit succession, check an existing save import and find the Waystation world state checker before repeating a fight."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "If the Dust King is down and Dust Bandits still appear, check the succession first. Shidan describes rival leaders taking over after the king falls.",
      "summary": "Adding Reactive World to an existing save requires an import according to the author. Preserve a separate copy of the original save before testing.",
      "infobox": [
        [
          "Author",
          "Shidan"
        ],
        [
          "Existing save",
          "Import required"
        ],
        [
          "World state check",
          "Waystations"
        ]
      ],
      "sections": [
        {
          "h": "What should change?",
          "body": "<p>The Dust King’s fall starts a struggle for leadership. The rival groups can use nearby ruins as bases and fight each other in the wilderness. Removing the successor leaders is the further condition Shidan gives for disbanding the Dust Bandits.</p>"
        },
        {
          "h": "Check the transition",
          "body": "<p>If you see two rival groups fighting, record which leaders you have dealt with. Visit the world state checker at a Waystation. Compare its result with that list before deciding that a town or faction change failed.</p>"
        },
        {
          "h": "If the old state persists",
          "body": "<p>Confirm that you loaded the imported save. Then review other mods that change the same towns. Shidan recommends placing Reactive World near the bottom of the list so that it loads late. Keep any test changes away from the original save.</p>"
        },
        {
          "h": "Already playing Genesis?",
          "body": "<p>The Reactive World author lists Project Genesis as incompatible. Keep these campaigns separate. A change in load order cannot establish that both sets of world changes work together.</p>"
        }
      ],
      "fieldNote": "Write down the last leader removed and the world state you expect before revisiting a town.",
      "related": [
        {
          "href": "/mods/genesis",
          "label": "Check the scope of Genesis"
        },
        {
          "href": "/mods/overhaul-mods",
          "label": "Compare town overrides"
        },
        {
          "href": "/mods/essential-mods",
          "label": "Build a small test list"
        }
      ],
      "sources": [
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=1358096888",
          "label": "Reactive World",
          "note": "Shidan’s description of world states, imports, placement and incompatible mods."
        },
        {
          "url": "https://steamcommunity.com/workshop/filedetails/discussion/1358096888/1751275426754338654/",
          "label": "Genesis compatibility discussion",
          "note": "Atlas explains the conflict between the two projects."
        }
      ],
      "lastUpdated": "2026-12-24",
      "buildStatus": "Kenshi on PC. Mod author descriptions only. Check current Workshop warnings before changing a save."
    },
    {
      "name": "Genesis",
      "id": "genesis",
      "headline": "Genesis squad limits and the standalone map option",
      "seo": {
        "title": "Genesis squad limits and the standalone map option | Kenshi Wiki",
        "description": "Decide whether you want the Genesis overhaul or just its map, then check the advertised squad and faction limits with a 53-person roster."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "If you only want the map, start with the separate Genesis map listing. The full project bundles a custom map with changes that also affect how you organise a large faction.",
      "summary": "The Workshop description labels the overhaul a beta. Use the listed settings as a starting point and check the version you actually run.",
      "infobox": [
        [
          "Listed squad limit",
          "50"
        ],
        [
          "Listed faction limit",
          "256"
        ],
        [
          "Map alone",
          "Separate listing"
        ]
      ],
      "sections": [
        {
          "h": "Why a squad can fill up early",
          "body": "<p>A squad is one group inside the faction. With the listed limits, a roster of 53 fits under the faction ceiling but exceeds a single squad by three. Split it into 50 and three, or make two patrols of 27 and 26. Both arrangements keep every squad at or below 50.</p>"
        },
        {
          "h": "Diagnose the limit you reached",
          "body": "<p>If a squad already has 50 members, check whether another squad can take the next recruit. If the entire faction has reached 256, moving a member between squads leaves the total unchanged. These are capacity checks only. Individual recruitment conditions still matter.</p>"
        },
        {
          "h": "When the map is enough",
          "body": "<p>Compare the same stretch of your usual route on the original map and the standalone Genesis map. If the second one solves your navigation problem, you have a reason to stop there.</p>"
        },
        {
          "h": "Protect an existing campaign",
          "body": "<p>Keep a separate save for an overhaul trial. If your current game uses Reactive World, start a separate test without it. The authors describe a conflict between these projects.</p>"
        }
      ],
      "fieldNote": "Count everyone in the faction once, then count the members of the particular squad you want to expand.",
      "related": [
        {
          "href": "/mods/reactive-world",
          "label": "Reactive World conflicts"
        },
        {
          "href": "/mods/qol-mods",
          "label": "Compare interface and map changes"
        },
        {
          "href": "/mods/overhaul-mods",
          "label": "Check overhaul dependencies"
        }
      ],
      "sources": [
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2228579107",
          "label": "Kenshi: Genesis",
          "note": "The project’s beta scope, map and squad settings."
        },
        {
          "url": "https://steamcommunity.com/workshop/filedetails/?id=1990529172",
          "label": "Genesis map",
          "note": "Separate map-only release."
        },
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=1358096888",
          "label": "Reactive World",
          "note": "Shidan’s description of world states, imports, placement and incompatible mods."
        }
      ],
      "lastUpdated": "2026-12-24",
      "buildStatus": "Kenshi on PC. Mod author descriptions only. Other mods can change the effective limits. Check Workshop notices for your installation."
    },
    {
      "id": "kaizo",
      "name": "Kaizo",
      "summary": "An overhaul focused on a coherent, expanded and more challenging wasteland.",
      "intro": "Kaizo rebuilds Kenshi with an eye for consistency — a wasteland that expands without losing its grim logic.",
      "sections": [
        {
          "h": "What It Changes",
          "body": "<p>Kaizo is a large overhaul that expands content and rebalances the world with an emphasis on coherence and a measured increase in challenge.</p>"
        },
        {
          "h": "Compatibility",
          "body": "<p>Like other overhauls, Kaizo is a dominant mod. Run it alone among overhauls, load it low, and use only compatible small additions.</p>"
        },
        {
          "h": "Performance",
          "body": "<p>Expanded content adds engine load; pair with performance mods for stability over a long campaign.</p>"
        },
        {
          "h": "Beginner Friendliness",
          "body": "<p>Best for players who have completed a vanilla run and want a deeper, harder world.</p>"
        }
      ],
      "infobox": [
        [
          "Type",
          "Major overhaul"
        ],
        [
          "Focus",
          "Coherence, challenge"
        ],
        [
          "Load order",
          "Low / dominant"
        ],
        [
          "Beginner",
          "Not recommended"
        ]
      ],
      "related": [
        {
          "href": "/mods/overhaul-mods",
          "label": "Overhaul Mods"
        },
        {
          "href": "/mods/genesis",
          "label": "Genesis"
        },
        {
          "href": "/mods/difficulty-mods",
          "label": "Difficulty Mods"
        }
      ],
      "sources": [
        "kenshiWiki",
        "redditCommunity"
      ]
    },
    {
      "id": "universal-wasteland-expansion",
      "name": "Universal Wasteland Expansion",
      "summary": "UWE — an overhaul that sharpens Kenshi's survival edge with deeper systems and a harsher economy.",
      "intro": "Universal Wasteland Expansion leans into the part of Kenshi that hurts, and makes the survival real.",
      "sections": [
        {
          "h": "What It Changes",
          "body": "<p>UWE deepens survival systems, reworks the economy toward scarcity, and adds content and challenge while keeping Kenshi's harsh, grounded tone.</p>"
        },
        {
          "h": "Compatibility",
          "body": "<p>UWE is a substantial overhaul and should be run as the dominant mod, low in the order, without competing overhauls.</p>"
        },
        {
          "h": "Performance",
          "body": "<p>Additional systems and content raise load; pair with performance mods for a stable experience.</p>"
        },
        {
          "h": "Beginner Friendliness",
          "body": "<p>UWE is harsher than vanilla and aimed at players who already know the base game well.</p>"
        }
      ],
      "infobox": [
        [
          "Type",
          "Major overhaul"
        ],
        [
          "Focus",
          "Survival depth, scarcity"
        ],
        [
          "Load order",
          "Low / dominant"
        ],
        [
          "Beginner",
          "Not recommended"
        ]
      ],
      "related": [
        {
          "href": "/mods/overhaul-mods",
          "label": "Overhaul Mods"
        },
        {
          "href": "/mods/difficulty-mods",
          "label": "Difficulty Mods"
        },
        {
          "href": "/guides/hardcore-settings",
          "label": "Hardcore Survival Settings"
        }
      ],
      "sources": [
        "kenshiWiki",
        "redditCommunity"
      ]
    },
    {
      "id": "dark-ui",
      "name": "Dark UI",
      "summary": "The near-universal interface mod — a darker, cleaner, more readable Kenshi UI.",
      "intro": "Dark UI is so widely installed that many players forget it is a mod at all.",
      "sections": [
        {
          "h": "What It Changes",
          "body": "<p>Dark UI replaces Kenshi's interface theme with a darker, higher-contrast, more readable design. It changes no gameplay — purely presentation.</p>"
        },
        {
          "h": "Why It Is So Common",
          "body": "<p>The vanilla UI can be hard to read for long sessions. Dark UI's clarity makes it one of the first installs for a huge share of the community.</p>"
        },
        {
          "h": "Compatibility",
          "body": "<p>As a pure interface mod, Dark UI is compatible with almost everything. Load it high in the order.</p>"
        },
        {
          "h": "Beginner Friendliness",
          "body": "<p>Completely beginner-safe — it improves readability without altering balance or content.</p>"
        }
      ],
      "infobox": [
        [
          "Type",
          "Interface mod"
        ],
        [
          "Changes",
          "UI theme only"
        ],
        [
          "Risk",
          "None"
        ],
        [
          "Beginner",
          "Recommended"
        ]
      ],
      "related": [
        {
          "href": "/mods/essential-mods",
          "label": "Essential Mods"
        },
        {
          "href": "/mods/qol-mods",
          "label": "QoL Mods"
        },
        {
          "href": "/mods/performance-mods",
          "label": "Performance Mods"
        }
      ],
      "sources": [
        "kenshiWiki",
        "redditCommunity"
      ]
    }
  ]
});
})();
