/* Auto-generated lightweight Kenshi data chunk. */
(function () {
  const root = typeof window !== 'undefined' ? window : globalThis;
  root.WikiData = root.WikiData || {};
  Object.assign(root.WikiData, {
  "modGuide": {
    "lastUpdated": "2026-12-31",
    "buildStatus": "Kenshi on PC. Workshop author descriptions and suggested checks. Verify current availability and warnings before installing.",
    "fieldNote": "Record your save name, enabled mods and their order before making a comparison.",
    "body": "<h2>What changed on screen?</h2><p>If a price looks stretched after adding Dark UI, keep the same item open for each comparison. The author suggests trying a different resolution. Check the shape of the digits before changing the rest of the mod list.</p><h2>Which of two mods changed the label?</h2>\n<p>Imagine the last digit of an item price disappears after you add two interface mods. Call them A and B. Start a throwaway game for this check. Keep a backup of the campaign, and record the original list and order before changing anything.</p>\n<ol><li><strong>Neither enabled.</strong> Open the same shop screen at the same resolution. If the digit is already missing, check the display settings first.</li>\n<li><strong>A alone, then B alone.</strong> Compare the same item each time. If only one test clips the price, investigate that mod on its own before changing the order.</li>\n<li><strong>Both together.</strong> If each worked alone but the pair clips the price, save a screenshot and the exact order for the authors. You have a reproducible combination to investigate, even if the cause is still unclear.</li></ol>\n<p>Only run the separate checks if the mods work independently. Keep required dependencies enabled and follow the authors’ loading instructions. A missing dependency would change what you are testing.</p><h2>Did a town stay the same?</h2><p>In Universal Wasteland Expansion, the author describes changes in ownership that can follow a leader’s death or capture. Record the town and leader involved. Visiting the town before that event tells you little about what happens afterwards.</p><h2>Are you bringing an old save?</h2><p>Keep a separate copy and check the author’s instructions before loading it. For example, Shidan requires an import when adding Reactive World to an existing game. Check the launcher’s Mods tab and write down which files are enabled.</p><h2>Choose a guide</h2>",
    "cards": {
      "essential-mods": "Plan your first comparison with one change.",
      "qol-mods": "Decide whether to change a menu or the map.",
      "graphics-mods": "Review graphics changes and performance considerations.",
      "combat-mods": "Compare approaches to changing combat.",
      "overhaul-mods": "Check a patch against the overhauls it names.",
      "base-building-mods": "Check the route upstairs on uneven terrain.",
      "performance-mods": "Explore performance changes and compatibility.",
      "difficulty-mods": "Decide which part of a campaign to make harder.",
      "reactive-world": "Follow the rivals who appear after the Dust King falls.",
      "genesis": "Compare squad layouts for a large group.",
      "kaizo": "Plan a rescue in a bandit town.",
      "universal-wasteland-expansion": "Explore the scope of this overhaul.",
      "dark-ui": "Compare the same price label at different resolutions."
    },
    "sources": [
      {
        "url": "https://steamcommunity.com/workshop/filedetails/?id=1200632417",
        "label": "Dark UI",
        "note": "The author’s advice for stretched or illegible text."
      },
      {
        "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2142406806",
        "label": "Universal Wasteland Expansion",
        "note": "Leader deaths, captures and changes in town ownership."
      },
      {
        "url": "https://steamcommunity.com/workshop/filedetails/?id=1358096888",
        "label": "Reactive World",
        "note": "Import instructions for old saves and the Dust Bandit succession."
      },
      {
        "url": "https://kenshi.wiki/mods",
        "label": "Mods",
        "note": "Enabling mods in the Kenshi launcher."
      }
    ]
  },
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
      "name": "Graphics Mods",
      "id": "graphics-mods",
      "headline": "Graphics Mods",
      "seo": {
        "title": "Graphics Mods | Kenshi Wiki",
        "description": "Compare three Darker Nights settings in Kenshi and decide when to brighten lamps instead. Use a town gate and an unlit road to check visibility."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "Before you darken a Kenshi night, choose two things you still want to see. I use the bend in an unlit road and the doorway of a lit building. They help separate two different lighting problems.",
      "summary": "If the road looks washed out, try a darker night setting. If the road already looks right but you can barely pick out the doorway, keep the night setting fixed and try changing the lights.",
      "infobox": [
        [
          "Night setting",
          "Darker Nights + to +++"
        ],
        [
          "Local lights",
          "Lights for Dark Nights"
        ],
        [
          "Comparison time",
          "Midnight"
        ]
      ],
      "sections": [
        {
          "h": "Choose one Darker Nights file",
          "body": "<p>AntiCheatBot offers three alternatives that adjust the same value. The author lists 0.35 as the default, 0.50 for Darker Nights +, 0.80 for ++ and 1.10 for +++. Start with + for the smallest change. Those numbers describe a setting. They do not tell you what percentage of the road will still be visible.</p>"
        },
        {
          "h": "Make the road easy to compare",
          "body": "<p>Keep a separate midnight save by a town gate with a view down the road. Take a screenshot at your usual zoom. Return to that view after enabling one variant. Can you trace the road past the first bend and pick out the gateposts without moving the camera? If you can only find the bend by zooming in, I would step back to the previous setting.</p>"
        },
        {
          "h": "Check the light by the door",
          "body": "<p>If the road passes your test, move to the lit doorway. CloudsInTheSky’s Lights for Dark Nights brightens lights. The author advises putting it last when another mod changes global light values. Take a second shot of the doorway before and after the change. Look for detail on the door as well as the patch of light on the ground.</p>"
        },
        {
          "h": "Decide which change to keep",
          "body": "<p>Suppose the new lights make the doorway clear but the road still disappears as soon as you leave town. Try a milder night variant before making the lamps brighter again. If you like the road but the doorway now looks featureless in the glare, compare the same night setting with the light mod off.</p>"
        }
      ],
      "fieldNote": "Compare the same scene at the same hour. A noon view of the gate will tell you little about the road home at midnight.",
      "related": [
        {
          "href": "/guides/night-travel",
          "label": "Plan a journey after dark"
        },
        {
          "href": "/mods/performance-mods",
          "label": "Measure pauses on a route"
        },
        {
          "href": "/mods/essential-mods",
          "label": "Choose a smaller mod list"
        },
        {
          "href": "/mods/reactive-world",
          "label": "Explore changes to the world itself"
        }
      ],
      "sources": [
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=1669854129",
          "label": "Darker Nights +",
          "note": "AntiCheatBot lists the three settings and the original value."
        },
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=1670367029",
          "label": "Darker Nights ++",
          "note": "The middle option in the same series."
        },
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=1670368376",
          "label": "Darker Nights +++",
          "note": "The third alternative for the night setting."
        },
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=1342903737",
          "label": "Lights for Dark Nights",
          "note": "CloudsInTheSky describes the brighter lights and conditional load order."
        }
      ],
      "lastUpdated": "2026-12-30",
      "buildStatus": "Kenshi on PC. Mod author descriptions only. Proposed visual comparison. No brightness, performance or gameplay measurements."
    },
    {
      "name": "Combat Mods",
      "id": "combat-mods",
      "headline": "Combat Mods",
      "seo": {
        "title": "Combat Mods | Kenshi Wiki",
        "description": "Compare Attack Slots x1 and x3 for solo and squad fights in Kenshi. Check weapon skill and custom race support when More Combat Animation moves are missing."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "If fighters wait their turn around a single target, look at attack slots. If your fighter attacks but never uses the move you expected, start with the animation mod and the weapon.",
      "summary": "Keep a copy of your save and write down the enabled mods in order before changing anything. Pick one fight you can repeat. Decide whether you are counting attackers or looking for a particular move.",
      "infobox": [
        [
          "Solo play",
          "Attack Slots x1"
        ],
        [
          "Group pressure",
          "Attack Slots x3"
        ],
        [
          "New moves",
          "More Combat Animation"
        ]
      ],
      "sections": [
        {
          "h": "How many fighters can attack one opponent?",
          "body": "<p>Suppose four melee fighters surround a single opponent. At the vanilla setting of one attack slot, only one can use a slot against that target at a time. Attack Slots x3 raises the ceiling to three. With all three occupied, the fourth fighter still has to wait. Even if three fighters can attack, each still has to land a hit.</p>"
        },
        {
          "h": "When the lone fighter is yours",
          "body": "<p>Reverse the example. A solo traveller gains no extra squadmates, but three enemies can now attack the same traveller. I would keep one slot for a solo run and try three if I wanted the size of a squad to matter more when it surrounds an opponent.</p>"
        },
        {
          "h": "Which file should go last?",
          "body": "<p>If an overhaul raised the limit and you want to keep its other changes, Shidan’s Attack Slots x1 restores the original value. For three slots, choose Hatsune Neko Gaming’s Attack Slots x3 instead. Both authors advise putting their file at the bottom of the load order. Pick one. Both files change the same setting, so their slot counts never add up to four.</p>"
        },
        {
          "h": "Why is a new move missing?",
          "body": "<p>AGO’s More Combat Animation ties moves to weapon skill. For a missing katana move, check the katana skill first. The author lists a change to the move set at skill 75. A fighter at 74 is still below that threshold. If the move works on a base game race but disappears on a race added by a mod, check for a patch for that race. AGO says added races need one.</p>"
        }
      ],
      "fieldNote": "Use a group against one opponent to check slots. With only one attacker, both settings have room for everyone.",
      "related": [
        {
          "href": "/guides/solo-vs-squad",
          "label": "Choose your party size"
        },
        {
          "href": "/guides/melee-combat-basics",
          "label": "Review melee basics"
        },
        {
          "href": "/mods/overhaul-mods",
          "label": "Compare larger overhauls"
        },
        {
          "href": "/mods/difficulty-mods",
          "label": "Choose another difficulty change"
        }
      ],
      "sources": [
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=1257514584",
          "label": "Attack Slots x3",
          "note": "Hatsune Neko Gaming describes the vanilla limit, three attackers per target for either side and load order."
        },
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2052452187",
          "label": "Attack Slots x1",
          "note": "Shidan explains how to restore the vanilla value while keeping a larger mod enabled."
        },
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=1691422256",
          "label": "More Combat Animation",
          "note": "AGO lists katana changes at skill 75, skill progression and patch requirements for added races."
        }
      ],
      "lastUpdated": "2026-12-30",
      "buildStatus": "Kenshi on PC. Mod author descriptions only. Illustrative fights. No installed mod combination was tested."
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
      "name": "Base Building Mods",
      "id": "base-building-mods",
      "headline": "Base Building Mods for slopes in Kenshi",
      "seo": {
        "title": "Base Building Mods for slopes in Kenshi | Kenshi Wiki",
        "description": "Use Slopeless as a placement example. Check the foundation, doorway and upper floor before committing an outpost to a hillside."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "A building can fit on the hillside and still have a bad route upstairs. With Slopeless, test one structure before laying out the rest of the settlement.",
      "summary": "The mod relaxes slope limits and lets you adjust building height while the foundation still supports the structure. The author also reports problems when balconies intersect the hillside.",
      "infobox": [
        [
          "Example",
          "Slopeless"
        ],
        [
          "Placement",
          "Uneven terrain"
        ],
        [
          "Watch for",
          "Buried balconies"
        ]
      ],
      "sections": [
        {
          "h": "Choose a test site",
          "body": "<p>On a separate save, try a slope with a clear approach from the road. Put the entrance on the open side. Leave enough space to walk around the building so you can compare a direct approach with a trip from behind the hill.</p>"
        },
        {
          "h": "If the preview still tilts",
          "body": "<p>The author says a building can still follow the slope. Hold the slope adjustment key to level it. The Workshop page lists the right bracket key as the default. Check your bindings if the preview does not change.</p>"
        },
        {
          "h": "Walk the route upstairs",
          "body": "<p>Once the test structure is built, send a character from the road through the door and upstairs, then back out. Watch the balcony. The author reports that an upper floor embedded in the hill can move a character onto the ground above and disrupt pathfinding. Move the planned footprint farther out before repeating the test.</p>"
        },
        {
          "h": "Check the edition",
          "body": "<p>The Workshop author describes a bug fix in the Nexus edition that could not be pushed to Steam. Record which copy you tried. If your gate menu shows two versions, the same notes say the extra Single Mode entry became redundant after an update.</p>"
        }
      ],
      "fieldNote": "Photograph the hill from the side before committing to the site. A top view can hide the point where a balcony enters the ground.",
      "related": [
        {
          "href": "/base-building/best-base-locations",
          "label": "Compare outpost locations"
        },
        {
          "href": "/mods/kaizo",
          "label": "Buying an existing building in Kaizo"
        },
        {
          "href": "/base-building/automated-production",
          "label": "Plan work routes after placement"
        }
      ],
      "sources": [
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=1740462542",
          "label": "Slopeless",
          "note": "Placement limits, adjustment key, gate entries, version note and balcony pathfinding issue."
        }
      ],
      "lastUpdated": "2026-12-24",
      "buildStatus": "Kenshi on PC. Mod author descriptions only. Workshop description only. The route is a proposed test. Check the listing for current availability."
    },
    {
      "name": "Performance Mods",
      "id": "performance-mods",
      "headline": "Performance Mods",
      "seo": {
        "title": "Performance Mods | Kenshi Wiki",
        "description": "Compare Compressed Textures Project with Less Foliage and Rocks x2 in Kenshi. Time loading pauses and check resource locations before keeping either mod."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "If travel keeps stalling, I would try Compressed Textures Project first on a route that passes a resource your base relies on. The alternative, Less Foliage and Rocks x2, can change where you find some resources.",
      "summary": "Before you change anything, copy the save and pick a short route you know well. Mark the start and finish, take a picture of the resource and write down your current mod order.",
      "infobox": [
        [
          "Texture option",
          "Compressed Textures Project"
        ],
        [
          "Density option",
          "Less Foliage and Rocks x2"
        ],
        [
          "Check before keeping",
          "Resource location"
        ]
      ],
      "sections": [
        {
          "h": "What the texture mod changes",
          "body": "<p>FG’s Compressed Textures Project uses DXT5 compression and reduces the resolution of selected textures. The author gives a landscape example of 2,048 down to 1,024. Inspect the ground at your normal camera distance before deciding whether the loss of detail matters. FG says no import is needed and recommends placing this mod above the others.</p>"
        },
        {
          "h": "What the density mod changes",
          "body": "<p>Bookhorse’s Less Foliage and Rocks x2 halves the density of foliage, rocks and some other scenery. The author explicitly leaves grass alone and warns that resources tied to rusted junk can shift or occasionally disappear. Try this option separately. Walk to the spot in your picture and check that your worker can still use the resource.</p>"
        },
        {
          "h": "Measure pauses on the same trip",
          "body": "<p>Keep the squad, travel speed and camera view the same. Record three trips with the original setup and three with one change. Count the total seconds spent stalled on each trip. Sort each group of three and compare the middle values. Keep the first load of the save separate from these travel times.</p>"
        },
        {
          "h": "When a better time is a bad trade",
          "body": "<p>Suppose your original trips lose 4, 6 and 11 seconds to pauses. The changed setup loses 3, 4 and 9. The middle result improves from 6 seconds to 4, saving 2 seconds on that measure. If a worker can no longer reach a resource, I would keep the old setup despite the shorter pause time.</p>"
        }
      ],
      "fieldNote": "Use the same starting save for each comparison. A shorter pause on one stretch says little about a battle in another region.",
      "related": [
        {
          "href": "/mods/graphics-mods",
          "label": "Check detail and visibility"
        },
        {
          "href": "/mods/essential-mods",
          "label": "Review your mod list"
        },
        {
          "href": "/guides/base-economy",
          "label": "Assess the cost of losing a resource"
        },
        {
          "href": "/guides/hardcore-settings",
          "label": "Review campaign settings"
        }
      ],
      "sources": [
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=1649794243",
          "label": "Compressed Textures Project",
          "note": "FG describes the texture changes, import advice and suggested load order."
        },
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2384808457",
          "label": "Less Foliage and Rocks x2",
          "note": "Bookhorse lists the density change, grass exception and possible effects on resources."
        }
      ],
      "lastUpdated": "2026-12-30",
      "buildStatus": "Kenshi on PC. Mod author descriptions only. Illustrative timings only. No installed mod, frame rate or stability tests."
    },
    {
      "name": "Difficulty Mods",
      "id": "difficulty-mods",
      "headline": "Difficulty Mods",
      "seo": {
        "title": "Difficulty Mods | Kenshi Wiki",
        "description": "Compare two Kenshi difficulty mods with one shopping trip. See how higher book prices and lower loot offers change the number of trips you need."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "If you can afford every book you want after a single fight, decide which part of the trip feels too easy. Mandalf has separate mods for what you spend on books and what a trader pays for loot.",
      "summary": "I would change book prices first if I wanted research purchases to take longer. I would change loot prices first if I wanted to reconsider which spoils were worth hauling home.",
      "infobox": [
        [
          "Book price",
          "300 to 600 Cats"
        ],
        [
          "Loot offer",
          "Half for affected loot"
        ],
        [
          "Example goal",
          "Four books"
        ]
      ],
      "sections": [
        {
          "h": "Set a target before changing prices",
          "body": "<p>Imagine a trader has four ordinary Books in stock. You start with no cash and bring in a haul that sells for 1,200 Cats. Assume every trip earns the same amount and you spend nothing along the way. At the listed starting price of 300 Cats each, one trip pays for all four.</p>"
        },
        {
          "h": "Raise the cost of the shopping list",
          "body": "<p>Book prices 100% higher sets the listed price to 600 Cats. Four books now cost 2,400. Your first haul covers two books. A second haul covers the other two. If you already had money saved, you would see the change as soon as you tried to spend it.</p>"
        },
        {
          "h": "Cut the return on a haul",
          "body": "<p>For a separate trial, restore the original book price and try Loot prices 50% lower. Suppose every item in your haul receives the full cut. You now earn 600 Cats per trip. Four books still cost 1,200, so you need two trips again. This time you also have less money coming in for other purchases.</p>"
        },
        {
          "h": "Check both numbers at the counter",
          "body": "<p>If you see both a 600 Cat book and a 600 Cat offer for the whole haul, each trip buys just one book. That makes four trips. Before committing to that pace, check the actual offers for the items you sell most. Mandalf’s notes distinguish loot categories, so applying one discount to everything in your inventory can give the wrong budget.</p>"
        }
      ],
      "fieldNote": "Write down the shop’s offer for the same item before and after a change. A price on an item and the money you take home can differ.",
      "related": [
        {
          "href": "/guides/base-economy",
          "label": "Budget for a trader with limited cash"
        },
        {
          "href": "/mods/combat-mods",
          "label": "Change pressure in a fight"
        },
        {
          "href": "/mods/overhaul-mods",
          "label": "Compare larger changes"
        },
        {
          "href": "/guides/hardcore-settings",
          "label": "Adjust the challenge without mods"
        },
        {
          "href": "/guides/ironman-challenge",
          "label": "Set your own save rules"
        }
      ],
      "sources": [
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3207126832",
          "label": "Book prices 100% higher",
          "note": "Mandalf lists the original and adjusted book prices."
        },
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3207144771",
          "label": "Loot prices 50% lower",
          "note": "Mandalf describes the sale multipliers and discusses item categories in the comments."
        }
      ],
      "lastUpdated": "2026-12-30",
      "buildStatus": "Kenshi on PC. Mod author descriptions only. Illustrative shop offers. Check prices in your game. No combined mod setup was tested."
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
      "name": "Kaizo",
      "id": "kaizo",
      "headline": "Kenshi Kaizo and the risk of a town fight",
      "seo": {
        "title": "Kenshi Kaizo and the risk of a town fight | Kenshi Wiki",
        "description": "Plan a rescue in a bandit town, check property after a change of control and prepare an old save for Kenshi Kaizo."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "If a scout falls in a bandit town, send the rest of the squad somewhere safe before you plan a rescue. Kaizo lets bandits there take an unconscious visitor captive.",
      "summary": "The author describes changes to how characters react to injuries, hunger and defeat. Those changes can matter before you notice anything different on the map.",
      "infobox": [
        [
          "Type",
          "Overhaul"
        ],
        [
          "Old save",
          "Import required"
        ],
        [
          "Encounter",
          "Bandit town"
        ]
      ],
      "sections": [
        {
          "h": "Before a fight",
          "body": "<p>Hungry Bandits may ask for food more often before they attack. Pause to read the demand. If your goal is to pass through with a wounded companion, decide in advance how much food you can spare. A demand is no guarantee of safe passage.</p>"
        },
        {
          "h": "When a scout goes down",
          "body": "<p>Imagine your scout is inside the town and a medic is waiting outside. Check whether the scout is still where they fell. The author describes both kidnapping in bandit towns and more frequent looting of unconscious opponents. Locate the scout and check what supplies remain before exposing the medic.</p>"
        },
        {
          "h": "Buying a building later",
          "body": "<p>Kaizo makes more buildings available to buy. Some purchases depend on the state of the world. If you return after a faction change, inspect the property again before spending your building budget elsewhere. For a new outpost on a slope, the placement problem is different. See the Slopeless example below.</p>"
        },
        {
          "h": "Bringing an old squad",
          "body": "<p>The author requires an import for old saves. Keep a copy with the original mod list. Check any patch against the exact overhauls it names. An import requirement alone tells you nothing about whether two overhauls can run together.</p>"
        }
      ],
      "fieldNote": "For a rescue, write down where the scout fell, where they are now and who still carries medical supplies.",
      "related": [
        {
          "href": "/mods/base-building-mods",
          "label": "Placing a new building with Slopeless"
        },
        {
          "href": "/mods/overhaul-mods",
          "label": "Check the UWE and Kaizo patch"
        },
        {
          "href": "/guides/reactive-world-mod",
          "label": "Compare setup for a separate Reactive World campaign"
        }
      ],
      "sources": [
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=1880985984",
          "label": "Kenshi Kaizo",
          "note": "Old saves, Hungry Bandits, kidnapping, looting and property changes."
        },
        {
          "url": "https://kenshi.wiki/why-load-order-matters-and-other-faq-about-using-mods",
          "label": "Mod load order",
          "note": "Later changes to a shared value win. A patch follows its parent mods."
        }
      ],
      "lastUpdated": "2026-12-24",
      "buildStatus": "Kenshi on PC. Mod author descriptions only. The encounter is a planning example. No measured probabilities or compatibility claims."
    },
    {
      "name": "Universal Wasteland Expansion",
      "id": "universal-wasteland-expansion",
      "headline": "Universal Wasteland Expansion",
      "seo": {
        "title": "Universal Wasteland Expansion | Kenshi Wiki",
        "description": "Decide whether to start fresh with UWE in Kenshi. Check shop stealth, town ownership and the separate patches for Reactive World and More Combat Animation."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "If your first trader attacks you in Universal Wasteland Expansion, check whether you entered the shop sneaking. TreadLightly77 lists a hostile response from shopkeepers and guards as one of the overhaul’s changes.",
      "summary": "For a first run, I would try UWE on its own in a new game. That gives you a reference for what changes before another mod touches the same town or character.",
      "infobox": [
        [
          "Author",
          "TreadLightly77"
        ],
        [
          "First trial",
          "New game"
        ],
        [
          "Town patch",
          "Reactive World"
        ],
        [
          "Animation patch",
          "More Combat Animation"
        ]
      ],
      "sections": [
        {
          "h": "Try a purchase before a theft",
          "body": "<p>Enter a shop normally, buy something and leave. On a separate save you can try approaching the same counter while sneaking. Compare when the guards react. If they turn hostile before you touch the stock, you have a reason to investigate the approach itself.</p>"
        },
        {
          "h": "Why did a different town change hands?",
          "body": "<p>The author describes linked changes to town ownership after the death or kidnapping of a leader. Before going after a target, write down who holds the nearby towns. When you return, compare those names with your notes. The town where you found the leader may be only part of the story.</p>"
        },
        {
          "h": "Pick a patch by what it changes",
          "body": "<p>Suppose you use UWE and Reactive World. The author’s patch for that pair addresses town overrides. If your concern is a missing move on a race added by UWE, check whether you also use More Combat Animation. That pairing has a separate patch to extend animations to the relevant races.</p>"
        },
        {
          "h": "Check the required items",
          "body": "<p>Open the Workshop listing for the patch you chose. Each of these two patches lists UWE and its partner as required items. If you only use UWE, neither pairing applies. A town patch cannot stand in for the animation mod.</p>"
        },
        {
          "h": "Moving an existing squad",
          "body": "<p>The author recommends starting fresh and placing UWE at the bottom of the load order. For an existing game, keep a backup before trying the import option. When adding a patch, read its own instructions and check the required files before loading a copy of the save.</p>"
        }
      ],
      "fieldNote": "Record the town owners before targeting a leader. That gives you something concrete to compare when you come back.",
      "related": [
        {
          "href": "/mods/reactive-world",
          "label": "Read about Reactive World"
        },
        {
          "href": "/mods/combat-mods",
          "label": "Diagnose a missing combat move"
        },
        {
          "href": "/mods/overhaul-mods",
          "label": "Compare other overhauls"
        },
        {
          "href": "/mods/difficulty-mods",
          "label": "Change one difficulty setting"
        },
        {
          "href": "/guides/hardcore-settings",
          "label": "Review survival settings"
        }
      ],
      "sources": [
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2142406806",
          "label": "Universal Wasteland Expansion",
          "note": "TreadLightly77 describes shop reactions, linked changes to towns, starting fresh, import precautions and base load order."
        },
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2321174222",
          "label": "UWE Compatibility Patches",
          "note": "The author’s collection groups patches by their partner mod."
        },
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2294351886",
          "label": "UWE and Reactive World",
          "note": "Required items and town overrides."
        },
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2284894273",
          "label": "UWE and More Combat Animations",
          "note": "Required items and animation support for UWE races."
        }
      ],
      "lastUpdated": "2026-12-30",
      "buildStatus": "Kenshi on PC. Mod author descriptions only. The shop visits are proposed checks. No mod combination or import was tested."
    },
    {
      "name": "Dark UI",
      "id": "dark-ui",
      "headline": "Dark UI text looks stretched in Kenshi",
      "seo": {
        "title": "Dark UI text looks stretched in Kenshi | Kenshi Wiki",
        "description": "Troubleshoot stretched inventory labels with the Dark UI author’s recommended display mode and a repeatable comparison at your own resolution."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "Start with the same inventory open each time. If the letters look wider than usual or a price is hard to read, check the display settings before changing the rest of your mod list.",
      "summary": "The author recommends a borderless window at 1920 × 1080 and suggests trying a different resolution for stretched or illegible text. Treat that size as a starting point if your display supports it.",
      "infobox": [
        [
          "Change",
          "Darker interface"
        ],
        [
          "Suggested size",
          "1920 × 1080"
        ],
        [
          "Window",
          "Borderless"
        ]
      ],
      "sections": [
        {
          "h": "Pick a label you can compare",
          "body": "<p>Choose an item with a long name and a visible price. Take a screenshot at your current resolution and note the window mode. Look at the shape of the letters, whether the name fits, and how easy it is to tell the digits apart.</p>"
        },
        {
          "h": "Change one setting at a time",
          "body": "<p>If you normally play full screen, try borderless at the same resolution first. Then try the author’s suggested resolution if available. Return to the same item after each change. Keep the rest of the interface mods unchanged during this comparison.</p>"
        },
        {
          "h": "Separate contrast from stretching",
          "body": "<p>Suppose the darker panel makes the price stand out but the digits still look squashed. Keep the theme fixed and try another supported resolution. If that makes the price readable, save both settings alongside the screenshot.</p>"
        },
        {
          "h": "If the label still fails",
          "body": "<p>For a separate check, use the launcher’s Mods tab to compare the same screen with Dark UI disabled on a test setup. Restore your original settings afterwards. If both views have the same problem, include both screenshots and the window settings in any report.</p>"
        }
      ],
      "fieldNote": "Compare each screenshot at its original size. A resized preview can make a clear label look blurry.",
      "related": [
        {
          "href": "/mods/qol-mods",
          "label": "Choose between a menu and a map change"
        },
        {
          "href": "/mods/essential-mods",
          "label": "Test one change at a time"
        }
      ],
      "sources": [
        {
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=1200632417",
          "label": "Dark UI",
          "note": "Author’s suggested resolution, window mode and known display issue."
        },
        {
          "url": "https://kenshi.wiki/mods",
          "label": "Kenshi launcher",
          "note": "Where to enable mods and arrange the list."
        }
      ],
      "lastUpdated": "2026-12-24",
      "buildStatus": "Kenshi on PC. Mod author descriptions only. Display comparison only. Check Workshop warnings. No universal resolution or compatibility guarantee."
    }
  ]
});
})();
