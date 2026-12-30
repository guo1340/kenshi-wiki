/* Auto-generated lightweight Kenshi data chunk. */
(function () {
  const root = typeof window !== 'undefined' ? window : globalThis;
  root.WikiData = root.WikiData || {};
  Object.assign(root.WikiData, {
  "raceGuide": {
    "lastUpdated": "2026-12-21",
    "buildStatus": "Kenshi on PC. Unmodded character creation. Some starts restrict the choices.",
    "fieldNote": "Write down the job you want to train and one item the recruit must wear. Check both before buying equipment.",
    "body": "<h2>Who should tend the farm?</h2>\n<p>A Greenlander and a Hive Worker Drone both learn Farming faster than the standard rate. If your farm also needs a cook, give the Greenlander the kitchen shift. If the next job is hauling materials to a construction site and doing the building work, the Worker Drone has an Engineer training bonus.</p>\n<p>Check the equipment budget before you choose. Suppose you already have a Crab Helmet for the recruit. A Greenlander can wear it. A Worker Drone cannot. If you pick the drone, set that helmet aside for someone else and check compatible <a href=\"/armor/helmets/\">headgear</a>.</p>\n<h2>What if the farm is covered?</h2>\n<p>For a smith, compare the Scorchlander’s Armour Smith and Weapon Smith bonuses. For a fighter, consider the Shek bonus to Toughness. For a new repair specialist, a Skeleton learns Robotics faster than the standard rate. Experience bonuses affect training. Check current skill levels as well when assigning work today.</p>\n<h2>Which options share a guide?</h2>\n<p>Greenlanders and Scorchlanders are both human. The Hiver guide groups the Prince, Soldier Drone and Worker Drone. The farming and helmet example applies specifically to the Worker Drone.</p>",
    "cards": {
      "greenlanders": "Compare Cooking, Farming and Science training.",
      "scorchlanders": "Consider smithing or Stealth training.",
      "shek": "Compare Strength and Toughness growth.",
      "hivers": "Check the drone type before choosing equipment.",
      "skeletons": "Plan for Robotics training and repairs."
    },
    "sources": [
      {
        "url": "https://kenshi.wiki/races",
        "label": "Races",
        "note": "Starting options and restrictions."
      },
      {
        "url": "https://kenshi.wiki/greenlander",
        "label": "Greenlander",
        "note": "Cooking, Farming, Science and unrestricted headgear."
      },
      {
        "url": "https://kenshi.wiki/hive-worker-drone",
        "label": "Hive Worker Drone",
        "note": "Farming, Engineer and the Crab Helmet exclusion."
      },
      {
        "url": "https://kenshi.wiki/scorchlander",
        "label": "Scorchlander",
        "note": "Smithing and Stealth experience."
      },
      {
        "url": "https://kenshi.wiki/shek",
        "label": "Shek",
        "note": "Strength and Toughness experience."
      },
      {
        "url": "https://kenshi.wiki/skeleton-race",
        "label": "Skeleton",
        "note": "Robotics experience."
      },
      {
        "url": "https://kenshi.wiki/robotics",
        "label": "Robotics",
        "note": "Repairs to Skeletons and mechanical limbs."
      }
    ]
  },
  "races": [
    {
      "name": "Greenlanders",
      "id": "greenlanders",
      "headline": "Greenlanders for farming, cooking and research",
      "seo": {
        "title": "Greenlanders for farming, cooking and research | Kenshi Wiki",
        "description": "Compare a Greenlander’s training bonuses across three jobs and decide when to keep a more experienced worker on the kitchen shift."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "A Greenlander earns 1.2 times the standard experience for Farming, Cooking and Science. Those three bonuses make a useful combination when one recruit has to rotate between jobs.",
      "summary": "Check who already knows each job before moving anyone. Faster learning tells you how a recruit develops and cannot tell you who is ready to cook tonight.",
      "infobox": [
        [
          "Group",
          "Human"
        ],
        [
          "Farming XP",
          "1.2×"
        ],
        [
          "Cooking XP",
          "1.2×"
        ],
        [
          "Science XP",
          "1.2×"
        ]
      ],
      "sections": [
        {
          "h": "One recruit and two gaps",
          "body": "<p>Suppose your usual cook is available but you need a farmer. Train the Greenlander on the farm first. When food stocks are comfortable, let the recruit take a kitchen shift so someone else can cover the cook’s next absence.</p>"
        },
        {
          "h": "What the bonus buys",
          "body": "<p>For an activity that would give 50 units of Cooking experience at the standard rate, a Greenlander would receive 60 under otherwise equal conditions. A Scorchlander at 0.8 times the standard rate would receive 40. These are example experience units, not meals produced.</p>"
        },
        {
          "h": "When the kitchen is covered",
          "body": "<p>If both food jobs have experienced workers, consider Science as the next assignment. For a vacancy at a weapon bench, compare the Scorchlander’s smithing bonus instead.</p>"
        }
      ],
      "fieldNote": "List today’s highest skill beside each job, then choose a second worker to train as cover.",
      "related": [
        {
          "href": "/races/scorchlanders",
          "label": "Compare a smithing recruit"
        },
        {
          "href": "/skills/science",
          "label": "Read the Science guide"
        },
        {
          "href": "/guides/best-squad-roles",
          "label": "Plan other squad roles"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/greenlander",
          "label": "Greenlander",
          "note": "Human group and the three training bonuses."
        },
        {
          "url": "https://kenshi.wiki/races",
          "label": "Race comparison",
          "note": "Cooking, Farming, Science and smithing multipliers."
        }
      ],
      "lastUpdated": "2026-12-24",
      "buildStatus": "Unmodded Kenshi on PC. Experience examples hold all other factors equal."
    },
    {
      "name": "Scorchlanders",
      "id": "scorchlanders",
      "headline": "Scorchlanders at the weapon bench",
      "seo": {
        "title": "Scorchlanders at the weapon bench | Kenshi Wiki",
        "description": "Check a Scorchlander’s smithing bonuses, a workshop’s quality limits and which jobs to choose when you already have an experienced smith."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "Scorchlanders gain Weapon Smith and Armour Smith experience at 1.2 times the standard rate. If the next weapon still comes out below the grade you want, inspect the workshop before replacing the smith.",
      "summary": "Research and bench tier can limit weapon quality. Darkness and injuries can also hinder a weapon smith. A training bonus cannot unlock a higher grade by itself.",
      "infobox": [
        [
          "Group",
          "Human"
        ],
        [
          "Weapon Smith XP",
          "1.2×"
        ],
        [
          "Armour Smith XP",
          "1.2×"
        ],
        [
          "Stealth XP",
          "1.2×"
        ]
      ],
      "sections": [
        {
          "h": "Why did the night shift make worse weapons?",
          "body": "<p>Keep the weapon design and worker the same for the comparison. Check for injuries, light the bench and compare the next result. If the desired grade still seems out of reach, check the bench tier and research before buying more materials.</p>"
        },
        {
          "h": "When another recruit is already smithing",
          "body": "<p>If you need a scout, compare Stealth and Athletics. Both have a 1.2× experience multiplier for Scorchlanders. Cooking and Farming each have a 0.8× multiplier. Put the experienced cook on urgent meals while the new recruit trains.</p>"
        },
        {
          "h": "Before travelling",
          "body": "<p>Scorchlanders share the human race check with Greenlanders in the Holy Nation. Other circumstances can still affect a visit. They also lack special weather immunity, so check the route before sending your new scout through acid rain.</p>"
        }
      ],
      "fieldNote": "Record the bench, research and light level alongside the smith’s skill when comparing two weapons.",
      "related": [
        {
          "href": "/races/greenlanders",
          "label": "Compare Cooking and Farming"
        },
        {
          "href": "/skills/athletics",
          "label": "Check the scout’s load"
        },
        {
          "href": "/skills/stealth",
          "label": "Plan Stealth practice"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/scorchlander",
          "label": "Scorchlander",
          "note": "Human race checks, weather and skill bonuses."
        },
        {
          "url": "https://kenshi.wiki/races",
          "label": "Race comparison",
          "note": "Smithing, scouting and food production training rates."
        },
        {
          "url": "https://kenshi.wiki/weapon-smith",
          "label": "Weapon Smith",
          "note": "Research, benches, light and injury effects."
        }
      ],
      "lastUpdated": "2026-12-24",
      "buildStatus": "Unmodded Kenshi on PC. A comparison to try on your own bench. Weapon grades can vary."
    },
    {
      "name": "Shek",
      "id": "shek",
      "headline": "Shek recruits and squad food planning",
      "seo": {
        "title": "Shek recruits and squad food planning | Kenshi Wiki",
        "description": "Estimate the hunger change when two Shek join a four-person squad, then compare Strength, Toughness and Heavy Weapons training."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "For a long trip, budget for a Shek hunger rate of 1.25 times the Greenlander rate. Check the new recruit’s actual Strength before handing over a heavy weapon.",
      "summary": "Shek learn Strength at 1.1 times the standard rate and Toughness at 1.2 times. Heavy Weapons experience has the standard multiplier.",
      "infobox": [
        [
          "Hunger rate",
          "1.25×"
        ],
        [
          "Strength XP",
          "1.1×"
        ],
        [
          "Toughness XP",
          "1.2×"
        ],
        [
          "Heavy Weapons XP",
          "1×"
        ]
      ],
      "sections": [
        {
          "h": "Replacing two travellers",
          "body": "<p>Start with four Greenlanders. Count each as one unit of hunger for the comparison. Replacing two with Shek brings the total to 2 + 2 × 1.25 = 4.5. That is half a unit more than four, or 12.5% more for the group under the same conditions.</p>"
        },
        {
          "h": "Turning that into a packing decision",
          "body": "<p>If the old trip took 80 nutrition units in your own records, the same estimate gives 90 for the new group. Add a separate margin for delays. The calculation assumes the same trip length, hunger settings and activities.</p>"
        },
        {
          "h": "Before choosing a weapon",
          "body": "<p>Check whether the recruit has the Strength to use the weapon at normal speed. Insufficient Strength or encumbrance can slow combat. If the recruit is also hauling food, move the cargo first and check the result before switching weapons.</p>"
        }
      ],
      "fieldNote": "A faster Strength training rate can help a future weapon choice. Use the current skill for today’s fight.",
      "related": [
        {
          "href": "/skills/strength",
          "label": "Check weapon requirements"
        },
        {
          "href": "/skills/toughness",
          "label": "Compare injury thresholds"
        },
        {
          "href": "/weapons/heavy-weapons",
          "label": "Choose a heavy weapon"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/shek",
          "label": "Shek",
          "note": "Strength and Toughness bonuses."
        },
        {
          "url": "https://kenshi.wiki/races",
          "label": "Race comparison",
          "note": "Relative hunger and Heavy Weapons experience."
        },
        {
          "url": "https://kenshi.wiki/strength",
          "label": "Strength",
          "note": "Combat speed penalties under load and with insufficient Strength."
        }
      ],
      "lastUpdated": "2026-12-24",
      "buildStatus": "Unmodded Kenshi on PC. Hunger example compares identical conditions. The 80 units are a hypothetical trip log."
    },
    {
      "name": "Hivers",
      "id": "hivers",
      "headline": "Hivers",
      "seo": {
        "title": "Hivers | Kenshi Wiki",
        "description": "Choose a Hiver for farming, research or melee in Kenshi. Compare Drone and Prince health, check which slots take armour and plan a second trading stop."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "Pick a Hive Worker Drone if you need a farmer, a Hive Prince for a research bench or a Hive Soldier Drone for melee training. Before spending Cats on armour, check the recruit’s headgear slot.",
      "summary": "Lo-Fi Games describes three roles in a colony serving a queen. Once you recruit a Hiver, you can assign a different job. The useful distinction is how quickly each one learns the work and which equipment fits.",
      "infobox": [
        [
          "Worker Drone",
          "125 head HP, 75 chest HP"
        ],
        [
          "Prince",
          "80 head HP, 80 chest HP"
        ],
        [
          "Soldier Drone",
          "200 head HP, 100 chest HP"
        ],
        [
          "Footwear",
          "Unavailable to all three"
        ]
      ],
      "sections": [
        {
          "h": "Who gets the research bench?",
          "body": "<p>Suppose a Prince and a Worker arrive with equal Science and Farming skills. Put the Prince on research and the Worker in the fields. The Prince gains Science experience faster than normal, while the Worker gains it more slowly. The Worker learns Farming and Labouring faster than normal. These rates affect training. Compare current skills first if the harvest is urgent.</p>"
        },
        {
          "h": "Which head can you protect?",
          "body": "<p>The Soldier learns Melee Attack quickly and has 200 head HP, but cannot wear headgear. A Worker has 75 fewer head HP and can wear some headgear. A Prince also has a restricted choice. If a helmet is the reason you are buying a set, check that exact piece on the intended recruit.</p>"
        },
        {
          "h": "Read the chest line separately",
          "body": "<p>A Worker has 45 more head HP than a Prince but five fewer chest HP. The Worker’s arms and legs also have just 75 HP each. A big head health bar can be misleading when you are deciding who should keep fighting. Check each injured part before sending someone back.</p>"
        },
        {
          "h": "Where will you buy supplies?",
          "body": "<p>Some Western Hive traders turn away squads that include a Hiver. Keep enough supplies to reach another shop. Going through Holy Nation land creates a different problem. Its patrols can detain unescorted Hivers. I would take a human escort or choose a route outside that territory.</p>"
        }
      ],
      "fieldNote": "A spare helmet is useful only if the wearer can equip it. Check the slot before buying a matching set for the squad.",
      "related": [
        {
          "href": "/factions/hivers",
          "label": "Plan a Western Hive trade stop"
        },
        {
          "href": "/factions/holy-nation",
          "label": "Check Holy Nation travel risks"
        },
        {
          "href": "/skills/science",
          "label": "Train a researcher"
        },
        {
          "href": "/skills/athletics",
          "label": "Plan a courier’s training"
        },
        {
          "href": "/factions/fogmen",
          "label": "Read about the Fogmen"
        }
      ],
      "sources": [
        {
          "url": "https://lofigames.com/lore-of-kenshi-2-the-hive-people/",
          "label": "Lo-Fi Games · The Hive People",
          "note": "Developer account of Workers, Soldiers and Princes in the Hive."
        },
        {
          "url": "https://kenshi.wiki/hive-worker-drone",
          "label": "Hive Worker Drone",
          "note": "Farming, Labouring and Science experience rates, health and equipment."
        },
        {
          "url": "https://kenshi.wiki/hive-prince",
          "label": "Hive Prince",
          "note": "Science experience, health and equipment slots."
        },
        {
          "url": "https://kenshi.wiki/hive-soldier-drone",
          "label": "Hive Soldier Drone",
          "note": "Melee Attack training, head health and helmet restriction."
        },
        {
          "url": "https://kenshi.wiki/western-hive",
          "label": "Western Hive",
          "note": "Trading refusals affecting some squads with Hivers."
        },
        {
          "url": "https://kenshi.wiki/the-holy-nation",
          "label": "The Holy Nation",
          "note": "Escort requirement for nonhuman visitors."
        }
      ],
      "lastUpdated": "2026-12-30",
      "buildStatus": "Unmodded Kenshi on PC. Standard Hive Worker Drone, Hive Prince and Hive Soldier Drone with natural limbs. The staffing example assumes equal starting skills."
    },
    {
      "name": "Skeletons",
      "id": "skeletons",
      "headline": "Skeletons and repairs away from town",
      "seo": {
        "title": "Skeletons and repairs away from town | Kenshi Wiki",
        "description": "Tell ordinary damage from lost maximum health on a Kenshi Skeleton, choose a repair kit or powered repair bed and plan a mixed squad’s supplies."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "When a Skeleton’s arm still looks short of health after a repair, hover over the condition bar and check for wear. Wear lowers the maximum health of the affected part.",
      "summary": "The standard playable Skeleton starts with 200 health per arm. A repair kit handles ordinary robotic injuries. Plan a stop at a powered Skeleton Repair Bed to restore wear.",
      "infobox": [
        [
          "Food",
          "None"
        ],
        [
          "Repair skill",
          "Robotics"
        ],
        [
          "Arm health",
          "200 before wear"
        ],
        [
          "Wear treatment",
          "Skeleton Repair Bed"
        ]
      ],
      "sections": [
        {
          "h": "Why the kit appears to stop",
          "body": "<p>Suppose the arm now reads 188 out of 188 and the condition display confirms wear. The missing 12 points are the difference between the original maximum of 200 and the current limit. A second kit cannot restore that lost capacity.</p>"
        },
        {
          "h": "At the repair bed",
          "body": "<p>Check the power supply if the bed refuses to operate. A bed can be present in a building without being usable. Confirm the arm’s maximum again before you leave.</p>"
        },
        {
          "h": "Packing for a human companion",
          "body": "<p>The Skeleton needs no food and is immune to weather effects, but it can lose oil. Bring robotic repair supplies for it and pack food and first aid for the human. A companion who can handle the rain still needs a way to repair damage after a fight.</p>"
        }
      ],
      "fieldNote": "Read both numbers on the condition bar. A full bar can hide a reduced maximum.",
      "related": [
        {
          "href": "/skills/robotics",
          "label": "Use the Robotics skill"
        },
        {
          "href": "/regions/sonorous-dark",
          "label": "Prepare for acid rain"
        },
        {
          "href": "/races/greenlanders",
          "label": "Plan work for a human companion"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/skeleton-race",
          "label": "Skeleton",
          "note": "Standard model arm health, hunger, oil loss and weather immunity."
        },
        {
          "url": "https://kenshi.wiki/damage",
          "label": "Damage",
          "note": "Checking wear on the condition bar and reduced maximum health."
        },
        {
          "url": "https://kenshi.wiki/robotics",
          "label": "Robotics",
          "note": "Repair kits and organic first aid."
        },
        {
          "url": "https://kenshi.wiki/skeleton-repair-bed",
          "label": "Skeleton Repair Bed",
          "note": "Restoring wear and power requirements."
        }
      ],
      "lastUpdated": "2026-12-24",
      "buildStatus": "Unmodded Kenshi on PC. Applies to standard playable Skeletons. The damaged arm is a hypothetical example."
    }
  ]
});
})();
