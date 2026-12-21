/* Auto-generated lightweight Kenshi data chunk. */
(function () {
  const root = typeof window !== 'undefined' ? window : globalThis;
  root.WikiData = root.WikiData || {};
  Object.assign(root.WikiData, {
  "creatureGuide": {
    "lastUpdated": "2026-12-21",
    "buildStatus": "Unmodded Kenshi on PC. Includes animals, machines and Fogmen.",
    "fieldNote": "Pick a dry escape route before approaching water in the Swamp.",
    "body": "<h2>Who needs help first?</h2>\n <p>Imagine two scouts are down at the edge of a lake in <a href=\"/regions/the-swamp/\">the Swamp</a>. One is lying clear of the fight. A Blood Spider is feeding on the other. Send help to the second scout first if the injuries are otherwise similar. Keep the rescue route on land. Blood Spiders can walk along the bottom and attack swimmers.</p>\n <p>Inside an Ancient Lab, watch the doorway before you send anyone in. A Security Spider can stay close to the fallen scout and there may be more inside. The machines won’t eat your scout, so check for a clear approach before risking another casualty.</p>\n <p>Near <a href=\"/cities/mongrel/\">Mongrel</a>, watch for a different problem. <a href=\"/factions/fogmen/\">Fogmen</a> are Hivers who can carry fallen non-Skeletons away to a pole in camp. If you see someone being carried, keep the captor in sight. Returning to the spot where your scout fell could cost you the trail.</p>\n <h2>What is eating the harvest?</h2>\n <p>If River Raptors approach a field near a corpse, check where they stop. They’ll eat either. Leave them room if they’re scavenging the body. If they move into the crops, decide whether saving the harvest warrants a fight before ordering an attack.</p>\n <h2>Encounter guides</h2>",
    "cards": {
      "beak-things": "Watch for Gutters in Gut or Vain. They can start eating a victim who is still alive.",
      "leviathans": "Hunting pearls on the Leviathan Coast? Spread out before a single attack catches several fighters.",
      "bonedogs": "Give wild packs a wide berth. Even walking close to a nest can provoke them.",
      "blood-spiders": "In the Swamp, keep a route back over land. These predators can follow a swimmer underwater.",
      "gorillos": "Spot a lone white ape in Vain or Greyshelf? A Gorillo can attack even when it travels alone.",
      "river-raptors": "Check the fields in Okran’s Pride. These scavengers eat crops and will fight back if attacked.",
      "security-spiders": "Scout Ancient Labs and Lost Armouries for more than one robot before sending a rescuer inside.",
      "fogmen": "On the road to Mongrel, follow the captor if a squadmate disappears from the fight."
    },
    "sources": [
      {
        "label": "Beak Thing",
        "url": "https://kenshi.wiki/beak-thing",
        "note": "Gutter name, range and feeding."
      },
      {
        "label": "Leviathan",
        "url": "https://kenshi.wiki/leviathan",
        "note": "Northwest range, pearl drops and area attacks."
      },
      {
        "label": "Bonedog",
        "url": "https://kenshi.wiki/bonedog",
        "note": "Territorial behaviour around nests and patrols."
      },
      {
        "label": "Blood Spider",
        "url": "https://kenshi.wiki/blood-spider",
        "note": "Habitat, attacks on swimmers and feeding on incapacitated victims."
      },
      {
        "label": "Gorillo",
        "url": "https://kenshi.wiki/gorillo",
        "note": "Colour, territory, solitary travel and aggression."
      },
      {
        "label": "River Raptor",
        "url": "https://kenshi.wiki/river-raptor",
        "note": "Region, crop and corpse scavenging, defensive behaviour."
      },
      {
        "label": "Security Spider",
        "url": "https://kenshi.wiki/security-spider",
        "note": "Robot groups in ruins, proximity after a knockout and lack of feeding."
      },
      {
        "label": "Fogmen",
        "url": "https://kenshi.wiki/fogmen",
        "note": "Fog Islands, abduction of fallen non-Skeletons and camp poles."
      },
      {
        "label": "Mongrel",
        "url": "https://kenshi.wiki/mongrel",
        "note": "Fog Islands setting, local faction, shops and recruits."
      }
    ]
  },
  "creatures": [
    {
      "id": "beak-things",
      "name": "Beak Things",
      "danger": "Extreme",
      "summary": "The wasteland's apex predator — fast, huge and merciless. The creature that teaches new players to check the horizon.",
      "intro": "There is a moment every Kenshi player remembers: the first Beak Thing, and the realisation that running was always the plan.",
      "sections": [
        {
          "h": "Danger Level",
          "body": "<p>Beak Things are among the deadliest creatures in the game. A single one can wipe an unprepared squad; a den of them ends runs.</p>"
        },
        {
          "h": "Behaviour & Speed",
          "body": "<p>They are aggressive, fast — faster than a low-Athletics character — and they hunt. They den in regions like Vain and the Gut and will chase prey relentlessly.</p>"
        },
        {
          "h": "Loot",
          "body": "<p>Beak Thing corpses yield meat and valuable materials, making them lucrative to hunt — for squads strong enough to win.</p>"
        },
        {
          "h": "Weaknesses & Counters",
          "body": "<p>Beak Things are vulnerable to ranged fire and to being fought one at a time. Crossbow support, polearms and a strong front line are the standard counter; never fight a den in the open.</p>"
        }
      ],
      "warn": "If you see a Beak Thing and your squad is not built for it, leave immediately. They are fast — a head start is the only safe margin.",
      "infobox": [
        [
          "Danger",
          "Extreme"
        ],
        [
          "Speed",
          "Very fast"
        ],
        [
          "Found in",
          "Vain, the Gut"
        ],
        [
          "Counter",
          "Ranged + chokepoint"
        ]
      ],
      "related": [
        {
          "href": "/guides/avoiding-beak-things",
          "label": "How To Avoid Beak Things"
        },
        {
          "href": "/regions/vain",
          "label": "Vain"
        },
        {
          "href": "/weapons/polearms",
          "label": "Polearms"
        }
      ],
      "sources": [
        "kenshiWiki",
        "redditCommunity"
      ]
    },
    {
      "id": "leviathans",
      "name": "Leviathans",
      "danger": "High",
      "summary": "Colossal creatures of the Leviathan Coast — slow, peaceful, and catastrophic if you pick a fight.",
      "intro": "A Leviathan will not chase you. It does not have to. Anything that gets close enough to matter is already too close.",
      "sections": [
        {
          "h": "Danger Level",
          "body": "<p>Leviathans are not aggressive, but they are enormous and hit with devastating force. A squad that provokes one and lingers in melee will be flattened.</p>"
        },
        {
          "h": "Behaviour & Speed",
          "body": "<p>Leviathans are slow and largely passive, roaming the forested Leviathan Coast. They become dangerous only when attacked or crowded.</p>"
        },
        {
          "h": "Loot",
          "body": "<p>Leviathans drop Leviathan Pearls — among the single most valuable items in the game — making a successful hunt extremely profitable.</p>"
        },
        {
          "h": "Weaknesses & Counters",
          "body": "<p>Their slowness is the key. Hunt them with ranged fire and hit-and-retreat tactics, never standing in melee. Whittle them down from range with an escape route open.</p>"
        }
      ],
      "tip": "Hunt Leviathans with crossbows and kiting. Their slowness lets a careful squad win without ever standing still.",
      "infobox": [
        [
          "Danger",
          "High"
        ],
        [
          "Speed",
          "Slow"
        ],
        [
          "Found in",
          "Leviathan Coast"
        ],
        [
          "Loot",
          "Leviathan Pearls"
        ]
      ],
      "related": [
        {
          "href": "/regions/leviathan-coast",
          "label": "Leviathan Coast"
        },
        {
          "href": "/factions/crab-raiders",
          "label": "Crab Raiders"
        },
        {
          "href": "/guides/ranged-combat",
          "label": "Ranged Combat Guide"
        }
      ],
      "sources": [
        "kenshiWiki",
        "redditCommunity"
      ]
    },
    {
      "id": "bonedogs",
      "name": "Bonedogs",
      "danger": "Low",
      "summary": "Loyal, hardy wasteland dogs — manageable as a threat and excellent as squad members.",
      "intro": "Wild Bonedogs are a minor danger. A tamed Bonedog is one of the best decisions a young squad ever makes.",
      "sections": [
        {
          "h": "Danger Level",
          "body": "<p>Wild Bonedog packs can trouble a fresh, weak squad but are a low threat to any developed group. They are far more notable as recruits than as enemies.</p>"
        },
        {
          "h": "As Squad Members",
          "body": "<p>Bonedogs can be bought as puppies and raised into capable combat animals — fast, durable, and loyal additions to a squad.</p>"
        },
        {
          "h": "Loot",
          "body": "<p>Wild Bonedogs yield meat and skins, useful for early food and trade income.</p>"
        },
        {
          "h": "Weaknesses & Counters",
          "body": "<p>As enemies, wild Bonedogs fall easily to a formed-up squad. As allies, raise them young and let them train through your squad's fights.</p>"
        }
      ],
      "tip": "Buy a Bonedog puppy early. Raised through your squad's fights, it grows into a strong, loyal combatant.",
      "infobox": [
        [
          "Danger",
          "Low"
        ],
        [
          "Role",
          "Recruitable animal"
        ],
        [
          "Drops",
          "Meat, skins"
        ],
        [
          "Best use",
          "Squad member"
        ]
      ],
      "related": [
        {
          "href": "/guides/animal-squad",
          "label": "Animal Squad Guide"
        },
        {
          "href": "/factions/nomads",
          "label": "The Nomads"
        },
        {
          "href": "/guides/best-squad-roles",
          "label": "Best Squad Roles"
        }
      ],
      "sources": [
        "kenshiWiki",
        "redditCommunity"
      ]
    },
    {
      "id": "blood-spiders",
      "name": "Blood Spiders",
      "danger": "High",
      "summary": "Fast pack hunters of the swamp — dangerous in numbers, and a hard lesson for unprepared travellers.",
      "intro": "Blood Spiders do not announce themselves. By the time you have counted them, they are already on your squad.",
      "sections": [
        {
          "h": "Danger Level",
          "body": "<p>Blood Spiders are a serious threat in the Swamp, especially to small or weak squads. Their danger scales sharply with pack size.</p>"
        },
        {
          "h": "Behaviour & Speed",
          "body": "<p>They hunt in fast-moving packs through the swamp's poor visibility, swarming prey before it can react or retreat.</p>"
        },
        {
          "h": "Loot",
          "body": "<p>Blood Spiders yield meat and materials, but most travellers fight them out of necessity rather than profit.</p>"
        },
        {
          "h": "Weaknesses & Counters",
          "body": "<p>Fight Blood Spiders in formation at a chokepoint so the pack cannot surround you, and bring numbers — a lone traveller in the swamp is exactly their prey.</p>"
        }
      ],
      "warn": "Never cross the Swamp solo or with a weak squad. Blood Spider packs are built to overwhelm small groups.",
      "infobox": [
        [
          "Danger",
          "High"
        ],
        [
          "Tactic",
          "Pack swarm"
        ],
        [
          "Found in",
          "The Swamp"
        ],
        [
          "Counter",
          "Formation, chokepoint"
        ]
      ],
      "related": [
        {
          "href": "/regions/the-swamp",
          "label": "The Swamp"
        },
        {
          "href": "/guides/squad-formation",
          "label": "Squad Formation Guide"
        },
        {
          "href": "/guides/anti-bandit-strategies",
          "label": "Anti-Bandit Strategies"
        }
      ],
      "sources": [
        "kenshiWiki",
        "redditCommunity"
      ]
    },
    {
      "id": "gorillos",
      "name": "Gorillos",
      "danger": "High",
      "summary": "Powerful ape-like creatures that hit hard up close. Dangerous individually, not just in numbers.",
      "intro": "A Gorillo does not need a pack. One of them, in melee, is already a problem worth respecting.",
      "sections": [
        {
          "h": "Danger Level",
          "body": "<p>Gorillos are strong, hard-hitting creatures that pose a real melee threat even one at a time — unusual among Kenshi's wildlife.</p>"
        },
        {
          "h": "Behaviour & Speed",
          "body": "<p>They are aggressive when provoked and powerful in close combat, capable of staggering and downing fighters quickly.</p>"
        },
        {
          "h": "Loot",
          "body": "<p>Gorillo corpses yield meat and materials, making them a worthwhile hunt for a capable squad.</p>"
        },
        {
          "h": "Weaknesses & Counters",
          "body": "<p>Gorillos commit to melee, so ranged support and a strong, well-armoured front line counter them well. Avoid letting them isolate a weak character.</p>"
        }
      ],
      "infobox": [
        [
          "Danger",
          "High"
        ],
        [
          "Threat",
          "Strong melee"
        ],
        [
          "Drops",
          "Meat, materials"
        ],
        [
          "Counter",
          "Ranged + armoured front"
        ]
      ],
      "related": [
        {
          "href": "/guides/anti-bandit-strategies",
          "label": "Anti-Bandit Strategies"
        },
        {
          "href": "/armor/heavy-armor",
          "label": "Heavy Armor"
        },
        {
          "href": "/guides/ranged-combat",
          "label": "Ranged Combat Guide"
        }
      ],
      "sources": [
        "kenshiWiki",
        "redditCommunity"
      ]
    },
    {
      "id": "river-raptors",
      "name": "River Raptors",
      "danger": "Moderate",
      "summary": "Fast reptilian predators of wetlands and coasts — quick, persistent, and dangerous to stragglers.",
      "intro": "River Raptors hunt the edges — the slow squadmate, the lone traveller, the one who fell behind.",
      "sections": [
        {
          "h": "Danger Level",
          "body": "<p>River Raptors are a moderate threat — manageable for a formed squad but genuinely dangerous to isolated or slow characters.</p>"
        },
        {
          "h": "Behaviour & Speed",
          "body": "<p>They are fast and persistent predators of wet and coastal terrain, picking off stragglers and pursuing fleeing prey.</p>"
        },
        {
          "h": "Loot",
          "body": "<p>River Raptors yield meat and skins, providing food and modest trade income.</p>"
        },
        {
          "h": "Weaknesses & Counters",
          "body": "<p>Keep the squad together — Raptors prey on stragglers. A formed group with even modest combat skill handles them without much trouble.</p>"
        }
      ],
      "tip": "River Raptors target the slowest member of your group. Keep low-Athletics characters inside the formation.",
      "infobox": [
        [
          "Danger",
          "Moderate"
        ],
        [
          "Speed",
          "Fast"
        ],
        [
          "Targets",
          "Stragglers"
        ],
        [
          "Drops",
          "Meat, skins"
        ]
      ],
      "related": [
        {
          "href": "/skills/athletics",
          "label": "Athletics"
        },
        {
          "href": "/guides/squad-formation",
          "label": "Squad Formation Guide"
        },
        {
          "href": "/regions/leviathan-coast",
          "label": "Leviathan Coast"
        }
      ],
      "sources": [
        "kenshiWiki",
        "redditCommunity"
      ]
    },
    {
      "id": "security-spiders",
      "name": "Security Spiders",
      "danger": "High",
      "summary": "Ancient robotic guardians that still patrol ruins, executing security protocols for an empire long gone.",
      "intro": "The Security Spiders never got the order to stand down. They are still defending doors no one has knocked on for centuries.",
      "sections": [
        {
          "h": "Danger Level",
          "body": "<p>Security Spiders are dangerous robotic creatures guarding Ancient ruins. As mechanical foes they can be a hard fight for squads expecting ordinary wildlife.</p>"
        },
        {
          "h": "Behaviour",
          "body": "<p>They patrol and defend ruin sites, attacking intruders as part of long-defunct Ancient security systems.</p>"
        },
        {
          "h": "Loot",
          "body": "<p>Security Spiders drop robotics components and Ancient salvage, valuable to Tech Hunters and for research.</p>"
        },
        {
          "h": "Weaknesses & Counters",
          "body": "<p>As mechanical enemies they resist some damage types and favour blunt counters, similar to Skeletons. Bring blunt or heavy weapons to ruin runs where they patrol.</p>"
        }
      ],
      "infobox": [
        [
          "Danger",
          "High"
        ],
        [
          "Type",
          "Ancient robot"
        ],
        [
          "Found in",
          "Ruins"
        ],
        [
          "Drops",
          "Robotics salvage"
        ]
      ],
      "related": [
        {
          "href": "/lore/ancient-empire",
          "label": "The Ancient Empire"
        },
        {
          "href": "/skills/robotics",
          "label": "Robotics"
        },
        {
          "href": "/guides/robotics-economy",
          "label": "Robotics Economy"
        }
      ],
      "sources": [
        "kenshiWiki",
        "redditCommunity"
      ]
    },
    {
      "id": "fogmen",
      "name": "Fogmen",
      "danger": "Extreme",
      "summary": "Feral Hivers of the Fog Islands who attack in endless waves and devour the downed. A creature-threat as much as a faction.",
      "intro": "Fogmen are not an ambush. They are a tide, and the only way to beat a tide is to not be standing in it.",
      "sections": [
        {
          "h": "Danger Level",
          "body": "<p>Fogmen are an extreme threat — not through individual strength but through relentless, endless numbers in the Fog Islands.</p>"
        },
        {
          "h": "Behaviour",
          "body": "<p>They attack without fear or pause, swarming any squad in the fog and dragging the unconscious back to be eaten. There is no recovering an eaten character.</p>"
        },
        {
          "h": "Loot",
          "body": "<p>Individually they carry little, but the Fog Islands' ruins — accessible only by getting past the Fogmen — hold valuable Ancient tech.</p>"
        },
        {
          "h": "Weaknesses & Counters",
          "body": "<p>Fogmen are individually weak — fight them at a wall or chokepoint so only a few engage at once, with ranged support thinning the rest. Never get surrounded in open fog.</p>"
        }
      ],
      "warn": "Fogmen eat the downed. A character lost in the Fog Islands is usually lost permanently. Fight only from a controlled chokepoint.",
      "infobox": [
        [
          "Danger",
          "Extreme"
        ],
        [
          "Threat",
          "Endless waves"
        ],
        [
          "Found in",
          "Fog Islands"
        ],
        [
          "Counter",
          "Chokepoint + ranged"
        ]
      ],
      "related": [
        {
          "href": "/factions/fogmen",
          "label": "The Fogmen (Faction)"
        },
        {
          "href": "/regions/fog-islands",
          "label": "Fog Islands"
        },
        {
          "href": "/cities/mongrel",
          "label": "Mongrel"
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
