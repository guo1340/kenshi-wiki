/* Auto-generated lightweight Kenshi data chunk. */
(function () {
  const root = typeof window !== 'undefined' ? window : globalThis;
  root.WikiData = root.WikiData || {};
  Object.assign(root.WikiData, {
  "skillGuide": {
    "lastUpdated": "2026-12-24",
    "buildStatus": "Kenshi on PC without mods. This directory groups selected skills by the jobs they help with.",
    "fieldNote": "Select the recruit and hover over a skill in the Stats window to see the description and progress towards the next level.",
    "body": "<h2>Why check two skills for one sword?</h2><p>Suppose a recruit switches from a Longsword to a Short-Cleaver as a backup. Both fit the secondary slot. If opponents keep blocking, check Melee Attack first. If hits land but the damage looks low, check the skill for the blade being used.</p><p>The Longsword uses Sabres. The Short-Cleaver uses Hackers. Compare the recruit’s levels in those two skills before choosing a backup. Other factors can change damage too, so the higher skill alone cannot tell you which weapon will hit harder.</p><h2>Which repair skill helps?</h2><p>For a damaged structure, look up Engineer. For a damaged robotic arm, look up Robotics and check for a repair kit. If the job is researching a technology at a bench, look up Science.</p><h2>Find a skill guide</h2>",
    "names": {
      "attack": "Melee Attack",
      "defense": "Melee Defence",
      "engineering": "Engineer"
    },
    "governs": {
      "attack": "The chance to land a melee hit with a weapon.",
      "defense": "The chance to block an incoming melee attack.",
      "toughness": "Damage resistance, wound deterioration and the knockout point.",
      "martial-arts": "Unarmed hits, damage and access to fighting techniques.",
      "dodge": "Evasion while unarmed or recovering from a stagger.",
      "heavy-weapons": "Damage with heavy weapons.",
      "katanas": "Damage with katana-class weapons.",
      "sabres": "Damage with sabres, including the Longsword.",
      "polearms": "Damage with polearm-class weapons.",
      "hackers": "Damage with hackers, including the Short-Cleaver.",
      "athletics": "Running speed on land.",
      "strength": "Carrying capacity, blunt damage and handling heavy weapons.",
      "stealth": "Avoiding detection while sneaking.",
      "lockpicking": "The chance to pick a lock on a door, container or cage.",
      "assassination": "The chance and duration of a stealth knockout.",
      "science": "Research speed and prospecting.",
      "engineering": "How quickly you build and repair structures.",
      "robotics": "Repairing Skeletons and robotic limbs with a repair kit."
    },
    "sources": [
      {
        "url": "https://kenshi.wiki/statistics",
        "label": "Statistics",
        "note": "Stats window, weapon damage, combat, attributes and work skills."
      },
      {
        "url": "https://kenshi.wiki/melee-attack",
        "label": "Melee Attack",
        "note": "How an opponent’s ability to block interacts with an attack."
      },
      {
        "url": "https://kenshi.wiki/longsword",
        "label": "Longsword",
        "note": "Sabre class and secondary slot."
      },
      {
        "url": "https://kenshi.wiki/short-cleaver",
        "label": "Short-Cleaver",
        "note": "Hacker class and secondary slot."
      },
      {
        "url": "https://kenshi.wiki/engineer",
        "label": "Engineer",
        "note": "Building and repairing structures."
      },
      {
        "url": "https://kenshi.wiki/robotics",
        "label": "Robotics",
        "note": "Repair kits for Skeletons and robotic limbs."
      },
      {
        "url": "https://kenshi.wiki/lockpicking",
        "label": "Lockpicking",
        "note": "Doors, containers and cages."
      }
    ]
  },
  "skills": [
    {
      "name": "Attack",
      "category": "Combat",
      "governs": "How often an armed fighter attacks and gets past a block.",
      "id": "attack",
      "headline": "Melee Attack training after the dummy cap",
      "seo": {
        "title": "Melee Attack training after the dummy cap | Kenshi Wiki",
        "description": "Find out why Melee Attack stalls at 15 in Kenshi. Compare two armed opponents and see why the one with higher Attack can give less practice per hit."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "Once a recruit has Melee Attack 15, even a Mark III training dummy has taught them all it can. For the next level, look at the Melee Defence of the opponent they fight.",
      "summary": "Melee Attack affects how often a fighter gets to swing and whether the opponent blocks. A higher level helps you land blows, but a hard opponent to survive can still be an easy opponent to hit.",
      "infobox": [
        [
          "Skill",
          "Melee Attack"
        ],
        [
          "Mark I limit",
          "5"
        ],
        [
          "Mark II limit",
          "10"
        ],
        [
          "Mark III limit",
          "15"
        ]
      ],
      "sections": [
        {
          "h": "Read the other fighter’s second number",
          "body": "<p>Imagine a recruit with effective Attack 20 facing two possible opponents, both carrying melee weapons. The first has Attack 35 and Defence 10. The second has Attack 15 and Defence 30. Which one gives more Attack experience for a comparable hit?</p>"
        },
        {
          "h": "The harder opponent to hit",
          "body": "<p>Against the first fighter, your Attack is ten levels above their Defence. That lowers your experience per hit. Against the second, your Attack is ten below their Defence. That raises it. The second fighter gives better practice per hit even though their own Attack is lower.</p>"
        },
        {
          "h": "Why a bigger reward can still mean slower practice",
          "body": "<p>The second opponent can also block more often. A blocked swing still gives Melee Attack experience, but less than a hit under the same conditions. Watch how many swings your recruit gets before needing help. I would stop a fight that leaves the recruit too hurt to continue, even if the skill comparison looks promising.</p>"
        },
        {
          "h": "Check a stalled training order",
          "body": "<p>If your recruit is still at the dummy, compare their level with the limits in the table. A different Mark III cannot teach level 16. For a recruit who keeps getting hit before they can swing, check their Defence as well.</p>"
        }
      ],
      "fieldNote": "Compare the same recruit with the same gear. Use the opponent’s Defence when judging practice for Melee Attack.",
      "related": [
        {
          "href": "/skills/defense",
          "label": "Check incoming attacks"
        },
        {
          "href": "/guides/training-safely",
          "label": "Choose a dummy for a recruit"
        },
        {
          "href": "/guides/best-squad-roles",
          "label": "Plan who can help"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/melee-attack",
          "label": "Melee Attack",
          "note": "Attack frequency, blocking, dummy limits and experience against an armed opponent."
        },
        {
          "url": "https://kenshi.wiki/stronger-opponent-logic",
          "label": "Stronger Opponent Logic",
          "note": "Modified skill comparisons and the reduced Attack experience of a blocked swing."
        },
        {
          "url": "https://kenshi.wiki/training-dummy",
          "label": "Training Dummy",
          "note": "Maximum Melee Attack level for each model."
        },
        {
          "url": "https://kenshi.wiki/melee-defense",
          "label": "Melee Defense",
          "note": "How the defender’s skill affects a block."
        }
      ],
      "lastUpdated": "2026-12-26",
      "buildStatus": "Unmodded Kenshi on PC. The comparison uses two hypothetical armed opponents. It covers experience per hit, with other factors held equal."
    },
    {
      "name": "Defence",
      "category": "Combat",
      "governs": "The chance to block an incoming melee attack.",
      "id": "defense",
      "headline": "Melee Defence, Dodge and backpack penalties",
      "seo": {
        "title": "Melee Defence, Dodge and backpack penalties | Kenshi Wiki",
        "description": "Check why an armed fighter dodges in Kenshi, how a Large Backpack changes Melee Defence and which enemy skill matters for defensive practice."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "Check the weapon first. A fighter using a melee weapon normally blocks with Melee Defence. An unarmed fighter relies on Dodge. Even an armed character can try to dodge a follow-up while stumbling.",
      "summary": "If a reliable guard suddenly struggles after a supply run, compare the equipment used on the road with the equipment used back at base.",
      "infobox": [
        [
          "Armed",
          "Melee Defence"
        ],
        [
          "Unarmed",
          "Dodge"
        ],
        [
          "While stumbling",
          "Dodge can apply"
        ],
        [
          "Large Backpack",
          "−10 Defence"
        ]
      ],
      "sections": [
        {
          "h": "The guard who came back with supplies",
          "body": "<p>Suppose your guard has 32 Melee Defence before equipment and the next armed opponent has 27 Melee Attack. With no other modifiers, the guard starts five levels ahead. Wearing a Large Backpack takes Defence down to 22, five behind. Those gaps are skill levels, not percentages.</p>"
        },
        {
          "h": "Why emptying the bag can disappoint",
          "body": "<p>The Large Backpack has its own combat penalty. Compare the guard’s effective Defence with the empty pack equipped and then unequipped. Keep the weapon and armour the same. If the number still looks low without the pack, check the rest of the equipment for penalties.</p>"
        },
        {
          "h": "When blocking gives experience",
          "body": "<p>Against an armed opponent, defensive practice compares your modified Melee Defence with their Melee Attack. Both a block and a hit that gets through can train the skill. A lower effective rating can increase the experience from an exchange, at the cost of making it harder to block. I would take the pack off a guard who has to keep the carrier safe.</p>"
        },
        {
          "h": "If Dodge is the skill going up",
          "body": "<p>Watch the start of the next exchange. Did the recruit enter it unarmed, or was the recruit still stumbling from an earlier hit? Either can explain Dodge practice. Check those two cases before changing your training opponent.</p>"
        }
      ],
      "fieldNote": "The pack has a penalty of its own. Emptying it and taking it off are two different equipment tests.",
      "related": [
        {
          "href": "/skills/dodge",
          "label": "Check when Dodge applies"
        },
        {
          "href": "/skills/attack",
          "label": "Compare outgoing attacks"
        },
        {
          "href": "/guides/armor-penalties",
          "label": "Inspect armour penalties"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/melee-defense",
          "label": "Melee Defense",
          "note": "Blocking, equipment penalties and defensive experience."
        },
        {
          "url": "https://kenshi.wiki/dodge",
          "label": "Dodge",
          "note": "Unarmed combat and the stumbling exception."
        },
        {
          "url": "https://kenshi.wiki/large-backpack",
          "label": "Large Backpack",
          "note": "The equipped pack carries a ten-point combat skill penalty."
        },
        {
          "url": "https://kenshi.wiki/stronger-opponent-logic",
          "label": "Stronger Opponent Logic",
          "note": "The Large Backpack affects Defence. The experience check uses modified Defence against an armed opponent’s Attack."
        }
      ],
      "lastUpdated": "2026-12-26",
      "buildStatus": "Unmodded Kenshi on PC. The worked example isolates one pack and compares skill levels. It does not predict block odds."
    },
    {
      "name": "Toughness",
      "category": "Combat",
      "governs": "Damage resistance, wound deterioration and the knockout point.",
      "id": "toughness",
      "headline": "Toughness and the knockout point",
      "seo": {
        "title": "Toughness and the knockout point | Kenshi Wiki",
        "description": "Work out the KO point and damage resistance from Toughness in Kenshi, then compare two fighters with the same chest injury."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "Toughness changes how much damage gets through after armour and how far a vital body part can drop before a recovery coma. Check those two effects separately.",
      "summary": "A hit that pushes the head, chest or stomach below zero knocks the fighter out. Falling below the KO point also changes what has to happen before they can get up.",
      "infobox": [
        [
          "Vital parts",
          "Head, chest, stomach"
        ],
        [
          "Resistance at 50",
          "0%"
        ],
        [
          "KO point at 40",
          "−40"
        ]
      ],
      "sections": [
        {
          "h": "Two fighters at −30 chest health",
          "body": "<p>Calculate the KO point by starting at −10 and subtracting 0.75 per Toughness level. At 20 Toughness that gives −25. At 40 it gives −40. Assume both fighters have a healthy head and stomach and started with positive chest health.</p>"
        },
        {
          "h": "Which one can wake up?",
          "body": "<p>At −30 the first fighter has gone below −25 and needs the chest back above zero. The second is still above −40 and may wake when the knockout timer ends. Watch for further damage that moves the chest below that threshold.</p>"
        },
        {
          "h": "How much of a hit gets through?",
          "body": "<p>For levels 0 through 100, multiply Toughness by 1.3 and subtract 65 to get resistance as a percentage. At level 40 that is −13%. With the global damage multiplier at 1, a hypothetical 20 points of cut damage left after armour becomes 20 × 1.13 = 22.6 before rounding. At level 50 the same 20 stays 20.</p>"
        }
      ],
      "fieldNote": "The KO point is a health threshold. It does not tell you how many seconds a fighter will stay down.",
      "related": [
        {
          "href": "/guides/toughness-training",
          "label": "Decide when to stand up"
        },
        {
          "href": "/skills/defense",
          "label": "Avoid the next hit"
        },
        {
          "href": "/guides/injury-recovery",
          "label": "Treat an injured squad member"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/toughness",
          "label": "Toughness",
          "note": "KO point, resistance formula and wound deterioration."
        },
        {
          "url": "https://kenshi.wiki/damage",
          "label": "Damage",
          "note": "Vital injuries, recovery and the order of armour and resistance calculations."
        }
      ],
      "lastUpdated": "2026-12-24",
      "buildStatus": "Unmodded Kenshi on PC. Examples isolate one injury and one damage type. Other wounds can change the outcome."
    },
    {
      "name": "Martial Arts",
      "category": "Combat",
      "governs": "Unarmed techniques and striking effectiveness.",
      "id": "martial-arts",
      "headline": "Martial Arts moves and encumbrance limits",
      "seo": {
        "title": "Martial Arts moves and encumbrance limits | Kenshi Wiki",
        "description": "Check the level and load limits for Jump Kick, Mega Kick and Jump Knee Strike in Kenshi. Learn why a new technique may still be missing in combat."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "If your fighter has learned a kick but never seems to use it, check the load they are carrying. The move list has separate requirements for Martial Arts and encumbrance.",
      "summary": "Start with the weakest attack you still see. A low kick enters the move list at 5 Martial Arts, a straight palm strike at 15 and Double Strike at 25. Double Strike uses both arms. The move with a similar name, Double Punch High, is disabled.",
      "infobox": [
        [
          "Skill",
          "Martial Arts"
        ],
        [
          "Jump Kick",
          "30 or higher"
        ],
        [
          "Mega Kick",
          "45 or higher"
        ],
        [
          "Jump Knee Strike",
          "55 or higher"
        ]
      ],
      "sections": [
        {
          "h": "Read both limits",
          "body": "<p>Jump Kick requires at least 30 Martial Arts and lists a maximum encumbrance of 50%. Mega Kick starts at 45 with a 40% maximum. Jump Knee Strike starts at 55 and lists zero encumbrance. These are eligibility checks. The next swing can still be a different move.</p>"
        },
        {
          "h": "Why one kick disappears first",
          "body": "<p>Suppose a fighter has 48 effective Martial Arts and 45% encumbrance. Jump Kick meets both limits. Mega Kick clears the skill check by 3 points but exceeds the load limit by 5 percentage points. Hand a pack to a companion and check both readings again. At 35% encumbrance and a skill of at least 45, both kicks meet these two requirements.</p>"
        },
        {
          "h": "What to train next",
          "body": "<p>Fight unarmed to improve Martial Arts. If the technique is available but your blows feel weak, check Strength and Toughness as well. Both contribute to unarmed damage. If the problem is getting hit between attacks, check Dodge. The training guide covers how to protect the trainee’s hands.</p>"
        }
      ],
      "fieldNote": "Compare the loaded and unloaded skill readings. Carrying weight can lower Martial Arts as well as exclude a particular move.",
      "related": [
        {
          "href": "/guides/martial-arts-guide",
          "label": "Protect a trainee’s hands"
        },
        {
          "href": "/skills/strength",
          "label": "Check Strength"
        },
        {
          "href": "/skills/toughness",
          "label": "Check Toughness"
        },
        {
          "href": "/skills/dodge",
          "label": "Train unarmed defence"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/martial-arts",
          "label": "Martial Arts",
          "note": "Enabled techniques, minimum levels, encumbrance limits, training and damage attributes."
        },
        {
          "url": "https://kenshi.wiki/encumbrance",
          "label": "Encumbrance",
          "note": "Carried load can reduce Martial Arts."
        },
        {
          "url": "https://kenshi.wiki/dodge",
          "label": "Dodge",
          "note": "Unarmed evasion."
        }
      ],
      "lastUpdated": "2026-12-30",
      "buildStatus": "Unmodded Kenshi on PC. Unarmed humanoid combat. Skill readings are effective values. Examples check level and load only."
    },
    {
      "name": "Dodge",
      "category": "Combat",
      "governs": "Evasion while unarmed or recovering from a stagger.",
      "id": "dodge",
      "headline": "Dodge training and the cost of a heavy pack",
      "seo": {
        "title": "Dodge training and the cost of a heavy pack | Kenshi Wiki",
        "description": "Learn when armed Kenshi fighters can dodge, how to choose a practice partner and why a Large Backpack can hurt even when empty."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "For regular Dodge practice, fight unarmed and travel light. A sword user normally blocks with Melee Defence. If the next swing arrives while the fighter is still stumbling, even a swordsman can try to dodge.",
      "summary": "Watch the second blow in a fight. If your recruit takes a hit, reels and then evades a follow-up, the Dodge gain makes sense. For a recruit who spends most of the fight blocking, check Melee Defence for progress instead.",
      "infobox": [
        [
          "Unarmed defence",
          "Dodge"
        ],
        [
          "Armed defence",
          "Usually a block"
        ],
        [
          "During a stumble",
          "Dodge can apply"
        ],
        [
          "Large Backpack",
          "×0.25 Dodge"
        ]
      ],
      "sections": [
        {
          "h": "Check the bag even when it is empty",
          "body": "<p>Unloading a Large Backpack removes the cargo weight. The bag itself still has a ×0.25 Dodge modifier while worn. A Small Thieves Backpack has a ×1.00 modifier. Compare the two on the same character before heading out.</p>"
        },
        {
          "h": "What a pack swap buys you",
          "body": "<p>Take a fighter with 40 Dodge and isolate the pack multiplier. The large bag leaves 40 × 0.25 = 10 points. The small thieves bag leaves 40 × 1.00 = 40. That 30-point gap is a difference in skill, so you cannot read it as 30 extra dodges per hundred swings. Other equipment and the weight you carry can change the result.</p>"
        },
        {
          "h": "Choose an opponent for practice",
          "body": "<p>For Dodge experience, compare your modified Dodge with the attacker’s Melee Attack if they carry a weapon or Martial Arts if they fight barehanded. A stronger opponent can improve experience gain but may end the session early. Start with a single opponent and keep a rescuer nearby.</p>"
        },
        {
          "h": "If the skill barely moves",
          "body": "<p>First confirm that the trainee is fighting barehanded and can move freely. Check the bag and cargo separately. Then compare opponents. A hit during a stumble can give Dodge experience too, so counting only the visible evasions misses part of the practice.</p>"
        }
      ],
      "fieldNote": "Try handing the bag to a companion before the fight. Emptying it and taking it off change different things.",
      "related": [
        {
          "href": "/skills/martial-arts",
          "label": "Train unarmed attacks"
        },
        {
          "href": "/skills/defense",
          "label": "Check armed blocks"
        },
        {
          "href": "/skills/athletics",
          "label": "Travel with a pack"
        },
        {
          "href": "/guides/stealth-builds",
          "label": "Plan a light scouting kit"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/dodge",
          "label": "Dodge",
          "note": "Unarmed evasion, the stumble exception, encumbrance and training."
        },
        {
          "url": "https://kenshi.wiki/melee-defense",
          "label": "Melee Defense",
          "note": "When a weapon user blocks and when a dodge is possible."
        },
        {
          "url": "https://kenshi.wiki/stronger-opponent-logic",
          "label": "Stronger Opponent Logic",
          "note": "Modified skills and the opposing attack skill used for Dodge experience."
        },
        {
          "url": "https://kenshi.wiki/large-backpack",
          "label": "Large Backpack",
          "note": "The equipped bag’s Dodge multiplier is 0.25."
        },
        {
          "url": "https://kenshi.wiki/small-thieves-backpack",
          "label": "Small Thieves Backpack",
          "note": "The equipped bag’s Dodge multiplier is 1.00."
        }
      ],
      "lastUpdated": "2026-12-28",
      "buildStatus": "Unmodded Kenshi on PC. Humanoid melee combat. The pack comparison isolates one equipment effect."
    },
    {
      "id": "heavy-weapons",
      "name": "Heavy Weapons",
      "category": "Weapon",
      "governs": "Effectiveness with the largest, hardest-hitting weapon class.",
      "headline": "Heavy Weapons training and Strength checks",
      "seo": {
        "title": "Heavy Weapons training and Strength checks | Kenshi Wiki",
        "description": "Check the Strength needed for a heavy weapon, allow for injuries and identify which skill gains experience if your fighter switches to a sidearm."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "If a new axe makes a veteran swing and block slowly, check current Strength before spending another day on Heavy Weapons practice.",
      "summary": "Heavy Weapons skill contributes to damage and grows through combat with the class. Strength determines whether the fighter can handle the weapon at normal speed. A high score in one leaves room for a shortfall in the other.",
      "infobox": [
        [
          "Start with",
          "Unmodified weapon weight"
        ],
        [
          "Compare with",
          "40 × blunt damage"
        ],
        [
          "Strength needed",
          "Higher of the two"
        ]
      ],
      "sections": [
        {
          "h": "Check the exact weapon",
          "body": "<p>Use the blunt damage on the weapon you plan to equip. Multiply by 40 and compare that result with the weapon’s weight before weight modifiers. Use the higher number. Two weapons of the same type can call for different Strength levels.</p>"
        },
        {
          "h": "Budget for a drop in Strength",
          "body": "<p>Take an example with an unmodified weight of 10 and exactly 1.20 blunt damage. Multiplying 1.20 by 40 gives 48, which exceeds 10. A fighter with 52 Strength has 4 points to spare. If an injury brings Strength down to 45, the fighter is now 3 points short.</p>"
        },
        {
          "h": "What to train next",
          "body": "<p>For more Heavy Weapons practice, choose a weapon in this class that the fighter can handle now. If the fighter already meets the requirement, extra Strength provides a buffer against injury. Check Dexterity for another influence on both attack and block speed.</p>"
        },
        {
          "h": "When an arm goes down",
          "body": "<p>Heavy weapons need two hands. A disabled arm can force a switch to a secondary weapon. If the fighter draws a Short-Cleaver, those attacks now train Hackers. Check the active weapon before counting the rest of the battle as axe practice.</p>"
        }
      ],
      "fieldNote": "Repeat the Strength calculation after changing weapon grade, even if the name stays the same.",
      "related": [
        {
          "href": "/weapons/heavy-weapons",
          "label": "Compare three heavy weapons"
        },
        {
          "href": "/skills/strength",
          "label": "Strength training"
        },
        {
          "href": "/guides/tank-builds",
          "label": "Tank builds"
        },
        {
          "href": "/skills/hackers",
          "label": "Short-Cleaver practice"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/statistics",
          "label": "Statistics",
          "note": "Weapon class skills govern damage and improve through combat."
        },
        {
          "url": "https://kenshi.wiki/strength",
          "label": "Strength",
          "note": "Compare unmodified weight with 40 times blunt damage to check for a combat speed penalty."
        },
        {
          "url": "https://kenshi.wiki/heavy-weapons",
          "label": "Heavy Weapons",
          "note": "Two hands, injury fallback, skill effects, attack and block speed."
        },
        {
          "url": "https://kenshi.wiki/fragment-axe",
          "label": "Fragment Axe",
          "note": "Strength demands at higher grades."
        },
        {
          "url": "https://kenshi.wiki/short-cleaver",
          "label": "Short-Cleaver",
          "note": "Hacker usable in the secondary slot."
        }
      ],
      "lastUpdated": "2026-12-24",
      "buildStatus": "Unmodded Kenshi on PC. The weight, damage and injury values are hypothetical inputs."
    },
    {
      "id": "katanas",
      "name": "Katanas",
      "category": "Weapon",
      "governs": "Effectiveness with katana-class weapons — fast, sharp cutting blades.",
      "headline": "Katanas training and Dexterity gains",
      "seo": {
        "title": "Katanas training and Dexterity gains | Kenshi Wiki",
        "description": "Work out the cutting share used in Dexterity practice, spot a Topper’s blunt component and check why a Naginata Katana trains Polearms instead."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "To train Katanas and keep the full cutting share for Dexterity practice, use a regular Katana or Wakizashi. Both deal cutting damage with no blunt component.",
      "summary": "Two questions matter when you change blades. Which weapon skill gets the practice? How much of the weapon’s damage is cutting?",
      "infobox": [
        [
          "Weapon skill",
          "Check the class"
        ],
        [
          "Dexterity factor",
          "Cut ÷ (cut + blunt)"
        ],
        [
          "Mixed damage",
          "Topper"
        ]
      ],
      "sections": [
        {
          "h": "Pick the right practice blade",
          "body": "<p>A Katana, Wakizashi and Topper all train Katanas through combat. A Naginata Katana trains Polearms. If the Katanas bar stops moving after a new purchase, check that class first.</p>"
        },
        {
          "h": "Read the two damage values",
          "body": "<p>Dexterity affects attack and block speed as well as cutting damage. For the weapon part of Dexterity experience, divide the cut value by the sum of cut and blunt. Use the values for the particular weapon you plan to carry.</p>"
        },
        {
          "h": "Try two sample blades",
          "body": "<p>A blade with 0.60 cut and zero blunt gives 0.60 ÷ 0.60 = 1. Add 0.20 blunt while keeping cut at 0.60 and the fraction becomes 0.60 ÷ 0.80 = 0.75. The second blade has more total damage on paper but keeps only three quarters of this training factor.</p>"
        },
        {
          "h": "When practice slows down",
          "body": "<p>A Topper can introduce blunt damage even though you stayed within Katanas. If the cutting share stayed the same, check your opponent. Dexterity practice also depends on the attack matchup, while Katanas experience uses the weapon skill for its own comparison.</p>"
        }
      ],
      "fieldNote": "The class tells you which weapon skill improves. Read the cut and blunt values separately for Dexterity.",
      "related": [
        {
          "href": "/weapons/katanas",
          "label": "Pick blades for each slot"
        },
        {
          "href": "/weapons/nodachi",
          "label": "Nodachi"
        },
        {
          "href": "/skills/attack",
          "label": "Melee Attack"
        },
        {
          "href": "/skills/polearms",
          "label": "Naginata Katana training"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/statistics",
          "label": "Statistics",
          "note": "Weapon class skills govern damage and improve through combat."
        },
        {
          "url": "https://kenshi.wiki/katanas",
          "label": "Katanas",
          "note": "Cut and blunt multipliers for the Katana, Wakizashi and Topper."
        },
        {
          "url": "https://kenshi.wiki/polearms",
          "label": "Polearms",
          "note": "Naginata Katana classification."
        },
        {
          "url": "https://kenshi.wiki/dexterity",
          "label": "Dexterity",
          "note": "Cutting share calculation and opponent adjustment."
        },
        {
          "url": "https://kenshi.wiki/stronger-opponent-logic",
          "label": "Stronger Opponent Logic",
          "note": "Modified levels, armed and unarmed opponents, and XP for blocked strikes."
        }
      ],
      "lastUpdated": "2026-12-24",
      "buildStatus": "Unmodded Kenshi on PC. The two damage profiles are calculation examples."
    },
    {
      "id": "sabres",
      "name": "Sabres",
      "category": "Weapon",
      "governs": "Damage with sabre-class weapons, including the Longsword.",
      "headline": "Sabres training when Melee Attack is already high",
      "seo": {
        "title": "Sabres training when Melee Attack is already high | Kenshi Wiki",
        "description": "Learn why Sabres can improve at a different rate from Melee Attack, which opponent stat matters and how to check a Longsword switch."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "A swordsman with high Melee Attack can still be a beginner with Sabres. To train the weapon skill, fight with a sabre and compare your Sabres level with the opponent’s defensive skill.",
      "summary": "The Sabres skill affects damage with that class. The Longsword belongs to it, even though its name gives no hint.",
      "infobox": [
        [
          "Training action",
          "Fight with a sabre"
        ],
        [
          "Armed opponent",
          "Melee Defense"
        ],
        [
          "Unarmed opponent",
          "Martial Arts"
        ]
      ],
      "sections": [
        {
          "h": "Check the blade in use",
          "body": "<p>A Longsword fits the secondary slot. If your fighter carries a different weapon in the main slot, watch which blade actually comes out. For a simple test, give that fighter only a Longsword and record Sabres before the fight.</p>"
        },
        {
          "h": "Read the two comparisons",
          "body": "<p>Against an armed fighter, Sabres experience depends on the gap between your weapon skill and their Melee Defense. Melee Attack experience uses your Melee Attack against that same defence. Against an unarmed fighter, use their Martial Arts in both comparisons. Use modified levels.</p>"
        },
        {
          "h": "Work through a veteran’s first fight",
          "body": "<p>Imagine a veteran with 50 Melee Attack and 10 Sabres facing an armed opponent with 30 Melee Defense. The veteran is 20 levels ahead on the attack check but 20 behind on the weapon check. The opponent counts as stronger for Sabres training even though the veteran already has the higher attack.</p>"
        },
        {
          "h": "Check the result after a block",
          "body": "<p>A strike the opponent blocks awards less weapon experience than a hit. Before blaming the blade, compare two encounters with similar opponents and note how often your strikes connected. Record the change to Sabres separately from Melee Attack.</p>"
        }
      ],
      "fieldNote": "An enemy’s weapon tells you whether to look up Melee Defense or Martial Arts for this comparison.",
      "related": [
        {
          "href": "/weapons/sabres",
          "label": "Compare sabre models"
        },
        {
          "href": "/skills/attack",
          "label": "Melee Attack"
        },
        {
          "href": "/skills/martial-arts",
          "label": "Martial Arts"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/statistics",
          "label": "Statistics",
          "note": "Direct combat and weapon skill damage."
        },
        {
          "url": "https://kenshi.wiki/stronger-opponent-logic",
          "label": "Stronger Opponent Logic",
          "note": "Modified levels, armed and unarmed matchups and blocked attacks."
        },
        {
          "url": "https://kenshi.wiki/sabres",
          "label": "Sabres",
          "note": "Class membership, weapon skill effect and weapon comparison table."
        },
        {
          "url": "https://kenshi.wiki/longsword",
          "label": "Longsword",
          "note": "Weapon class, secondary slot and combat modifiers."
        }
      ],
      "lastUpdated": "2026-12-24",
      "buildStatus": "Unmodded Kenshi on PC. The example compares levels. The exact experience gain depends on the fight."
    },
    {
      "id": "polearms",
      "name": "Polearms",
      "category": "Weapon",
      "governs": "Effectiveness with long-reach polearm weapons.",
      "headline": "Polearms XP from hits and blocks",
      "seo": {
        "title": "Polearms XP from hits and blocks | Kenshi Wiki",
        "description": "See why a Naginata Katana trains Polearms, compare an armed opponent with an unarmed one and estimate how five strikes affect two different skills."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "Watch Polearms when you attack with a Staff, Heavy Polearm or Naginata Katana. If the enemy blocks your swing, you still earn 40% of the weapon XP a hit would have given you.",
      "summary": "Melee Attack earns half its own hit XP on that same block. To work out why your two skill bars move differently, check the weapon class, the opponent and the result of each swing.",
      "infobox": [
        [
          "Track",
          "Polearms"
        ],
        [
          "Armed opponent",
          "Melee Defence"
        ],
        [
          "Unarmed opponent",
          "Martial Arts"
        ]
      ],
      "sections": [
        {
          "h": "Did you switch skills?",
          "body": "<p>Switching from a Staff to a Naginata Katana keeps your training in Polearms. Switching from a regular Katana to a Naginata Katana moves it from Katanas to Polearms. Check the class before comparing the two fights.</p>"
        },
        {
          "h": "Why the same opponent can be harder for one skill",
          "body": "<p>Use the modified levels in effect during the fight. Suppose you have 10 Polearms and 28 Melee Attack. An armed opponent with 20 Melee Defence is 10 levels above your weapon skill but 8 below your attack skill. The matchup favours Polearms practice.</p><p>Now suppose the opponent puts the sword away and has 6 Martial Arts. Use that 6 in place of 20. Your Polearms skill is now 4 levels above the comparison stat. A rematch against the same person can give very different practice.</p>"
        },
        {
          "h": "Compare five swings that made contact",
          "body": "<p>Give a landed hit a value of 1 in each skill’s own column. For a swing the enemy blocks, count 0.4 under Polearms and 0.5 under Melee Attack. Hold levels and equipment fixed for this example.</p><table aria-label=\"XP expressed in equivalent hits per skill\" style=\"width:100%;border-collapse:collapse;text-align:left;font-size:0.94em\"><thead><tr><th scope=\"col\" style=\"padding:5px 3px;border-bottom:1px solid currentColor\">Hits / blocks</th><th scope=\"col\" style=\"padding:5px 3px;border-bottom:1px solid currentColor\">Polearms</th><th scope=\"col\" style=\"padding:5px 3px;border-bottom:1px solid currentColor\">Melee Attack</th></tr></thead><tbody><tr><th scope=\"row\" style=\"padding:5px 3px\">5 / 0</th><td style=\"padding:5px 3px\">5</td><td style=\"padding:5px 3px\">5</td></tr><tr><th scope=\"row\" style=\"padding:5px 3px\">3 / 2</th><td style=\"padding:5px 3px\">3.8</td><td style=\"padding:5px 3px\">4</td></tr><tr><th scope=\"row\" style=\"padding:5px 3px\">1 / 4</th><td style=\"padding:5px 3px\">2.6</td><td style=\"padding:5px 3px\">3</td></tr><tr><th scope=\"row\" style=\"padding:5px 3px\">0 / 5</th><td style=\"padding:5px 3px\">2</td><td style=\"padding:5px 3px\">2.5</td></tr></tbody></table><p>For the second row, three hits and two blocks give 3 + 2 × 0.4 = 3.8 hits’ worth of Polearms XP. In the attack column the same swings give 3 + 2 × 0.5 = 4. Each column has its own baseline. These figures do not predict skill levels or percentages of a progress bar.</p>"
        },
        {
          "h": "What to log on the next outing",
          "body": "<p>Mark H for a landed swing and B when the enemy blocks it. Leave out misses and swings you defended against. If two outings have similar contact counts but one has many more Bs, check that difference before changing your weapon again.</p>"
        }
      ],
      "fieldNote": "Five swings blocked by the enemy count for two landed hits of weapon XP if the matchup stays fixed.",
      "related": [
        {
          "href": "/weapons/polearms",
          "label": "Compare three polearms indoors and outside"
        },
        {
          "href": "/skills/attack",
          "label": "Melee Attack"
        },
        {
          "href": "/creatures/beak-things",
          "label": "Beak Things"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/statistics",
          "label": "Statistics",
          "note": "Weapon class skills govern damage and improve through combat."
        },
        {
          "url": "https://kenshi.wiki/polearms",
          "label": "Polearms",
          "note": "Class list including Staff, Heavy Polearm and Naginata Katana."
        },
        {
          "url": "https://kenshi.wiki/katanas",
          "label": "Katanas",
          "note": "The ordinary Katana belongs to the Katanas class."
        },
        {
          "url": "https://kenshi.wiki/stronger-opponent-logic",
          "label": "Stronger Opponent Logic",
          "note": "Weapon Skills and Attack explain the separate opponent checks and the 40% and 50% credit for blocked strikes."
        }
      ],
      "lastUpdated": "2026-12-30",
      "buildStatus": "Unmodded Kenshi on PC. The examples isolate opponent levels and XP from outgoing strikes. They are hypothetical."
    },
    {
      "id": "hackers",
      "name": "Hackers",
      "category": "Weapon",
      "governs": "Effectiveness with hacker-class weapons — heavy cleaving blades built to dismember.",
      "headline": "Hackers skill and sidearm training",
      "seo": {
        "title": "Hackers skill and sidearm training | Kenshi Wiki",
        "description": "Keep Hackers experience on the same skill when swapping to a sidearm. Learn why the Fragment Axe trains a different class and how blocked strikes count."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "A Fragment Axe trains Heavy Weapons. For Hackers practice, start with a cleaver and check which weapon your fighter actually draws when the fight changes.",
      "summary": "If you want to keep training Hackers after a switch to the secondary slot, pack a Short-Cleaver. It is the only Hacker that fits there.",
      "infobox": [
        [
          "Main example",
          "Long Cleaver"
        ],
        [
          "Secondary",
          "Short-Cleaver"
        ],
        [
          "Different skill",
          "Fragment Axe"
        ]
      ],
      "sections": [
        {
          "h": "Track both weapons",
          "body": "<p>Give the trainee a Long Cleaver and a Short-Cleaver. Strikes with either can improve the same weapon skill, which contributes to damage with Hackers. Replace the backup with a Wakizashi and those backup strikes will train Katanas instead.</p>"
        },
        {
          "h": "Count what made contact",
          "body": "<p>For one short exchange, mark a hit each time your attack lands and a block when the enemy stops it with a weapon. Leave out your own defensive actions. Those use different experience rules.</p>"
        },
        {
          "h": "What three blocked swings are worth",
          "body": "<p>Hold the opponent and skill levels fixed for this example. An enemy block gives 40% of the weapon experience of a hit. Two hits and three blocked swings give the equivalent of 2 + 3 × 0.4 = 3.2 hits for Hackers.</p>"
        },
        {
          "h": "Why the attack bar tells a different story",
          "body": "<p>For Melee Attack a blocked swing gives half credit, so those same attacks count as 3.5 hits on its own scale. The two skills also check different levels against the opponent. Use the Hackers bar itself to judge your progress.</p>"
        }
      ],
      "fieldNote": "Before replacing the backup, decide whether you want one weapon skill or practice in two.",
      "related": [
        {
          "href": "/weapons/hackers",
          "label": "Choose a Hacker for robots or humans"
        },
        {
          "href": "/weapons/fragment-axe",
          "label": "Fragment Axe"
        },
        {
          "href": "/skills/heavy-weapons",
          "label": "Heavy Weapons training"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/statistics",
          "label": "Statistics",
          "note": "Weapon class skills govern damage and improve through combat."
        },
        {
          "url": "https://kenshi.wiki/hackers",
          "label": "Hackers",
          "note": "Class members and the exception for the secondary slot."
        },
        {
          "url": "https://kenshi.wiki/short-cleaver",
          "label": "Short-Cleaver",
          "note": "Fits either weapon slot."
        },
        {
          "url": "https://kenshi.wiki/heavy-weapons",
          "label": "Heavy Weapons",
          "note": "Fragment Axe classification."
        },
        {
          "url": "https://kenshi.wiki/wakizashi",
          "label": "Wakizashi",
          "note": "Katana class and secondary slot eligibility."
        },
        {
          "url": "https://kenshi.wiki/stronger-opponent-logic",
          "label": "Stronger Opponent Logic",
          "note": "Modified levels, armed and unarmed opponents, and XP for blocked strikes."
        }
      ],
      "lastUpdated": "2026-12-24",
      "buildStatus": "Unmodded Kenshi on PC. The exercise compares equivalent hits for each skill separately."
    },
    {
      "name": "Athletics",
      "category": "Utility",
      "governs": "Running speed on land.",
      "id": "athletics",
      "headline": "Athletics training and heavy packs",
      "seo": {
        "title": "Athletics training and heavy packs | Kenshi Wiki",
        "description": "Use the Athletics XP display and movement setting in Kenshi to see why a recruit carrying supplies trains differently from a scout."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "Select the runner and look at the Athletics XP percentage in the lower left. Check it again after unloading heavy cargo.",
      "summary": "Athletics affects maximum running speed. For practice on land, choose the running icon and keep encumbrance low. A long delivery with a heavy load can give a different training result.",
      "infobox": [
        [
          "Training",
          "Movement on land"
        ],
        [
          "Check",
          "Athletics XP %"
        ],
        [
          "Load",
          "Compare before and after"
        ]
      ],
      "sections": [
        {
          "h": "Compare the same character",
          "body": "<p>Pick a familiar stretch of road. With the running icon selected, record the Athletics XP percentage while carrying your normal equipment. Add the supply load and read it again. A lower figure means that the loaded leg gives less Athletics training for otherwise equal movement.</p>"
        },
        {
          "h": "Check capacity before blaming the route",
          "body": "<p>Base carrying capacity is Strength plus 15. For a recruit with 20 Strength that gives 35. Another with 30 Strength has 45. The same load can therefore affect them differently. Use the displayed encumbrance to compare their actual equipment.</p>"
        },
        {
          "h": "Split the jobs",
          "body": "<p>If you need a fast scout and a hauler, put the heavy goods on the hauler and keep the scout light. Encumbered movement can train Strength. Before sending the scout on the return trip, check that the movement setting is still on run.</p>"
        }
      ],
      "fieldNote": "Compare the same recruit on the same road first. Different racial training rates can complicate a comparison between recruits.",
      "related": [
        {
          "href": "/skills/strength",
          "label": "Check the hauler’s Strength"
        },
        {
          "href": "/guides/trading-routes",
          "label": "Price a lighter load"
        },
        {
          "href": "/guides/why-running-away-matters",
          "label": "Plan a retreat"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/athletics",
          "label": "Athletics",
          "note": "Land movement, running icon, Athletics XP, encumbrance and race multipliers."
        },
        {
          "url": "https://kenshi.wiki/strength",
          "label": "Strength",
          "note": "Base carrying capacity and training under load."
        }
      ],
      "lastUpdated": "2026-12-24",
      "buildStatus": "Unmodded Kenshi on PC. Carrying examples use base capacity only. Check the character panel for the equipped load."
    },
    {
      "name": "Strength",
      "category": "Utility",
      "governs": "Carrying capacity, blunt damage and weapon handling.",
      "id": "strength",
      "headline": "Strength training, carry weight and weapon speed",
      "seo": {
        "title": "Strength training, carry weight and weapon speed | Kenshi Wiki",
        "description": "Train Strength by walking in Kenshi, estimate the load of a rescue trip and check whether a weapon or an armour modifier is slowing your fighter."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "For walking practice, watch the encumbrance percentage. At 70% encumbrance, the walking bonus reaches 25% Strength XP. Carrying someone at that load raises it to 50%. Adding more ore beyond that point costs you Athletics training.",
      "summary": "Strength sets your base carrying capacity and contributes to blunt damage. A character who can haul a weapon across town may still lack the Strength to swing it at normal speed.",
      "infobox": [
        [
          "Base capacity",
          "Strength + 15 kg"
        ],
        [
          "Carrying a person",
          "Adds 30 kg"
        ],
        [
          "Raw Iron",
          "9 kg each"
        ],
        [
          "Walking target",
          "70% encumbrance"
        ]
      ],
      "sections": [
        {
          "h": "Plan the return trip before picking someone up",
          "body": "<p>Suppose your hauler has 25 Strength. That gives a base capacity of 40 kg. Three pieces of Raw Iron weigh 27 kg. Picking up a wounded companion takes the load to 57 kg, already 17 kg over base capacity before your own gear. Hand two pieces to a helper and the remaining iron plus the companion weigh 39 kg. That leaves just 1 kg for equipment within the base figure.</p>"
        },
        {
          "h": "Turn the same load into a training walk",
          "body": "<p>On a short route inside town, pick up a squadmate first, then add iron to the carrier’s inventory until the encumbrance display reaches the target. Iron in the passenger’s pockets adds nothing to the carrier’s training load. Check again as Strength rises. Unload before travelling into danger.</p>"
        },
        {
          "h": "Why a light staff can still feel slow",
          "body": "<p>Compare the weapon’s unmodified weight in kilograms with 40 times its blunt damage. The larger number is the Strength requirement. A Skeleton Smiths Mk I Staff weighs 4 kg but deals 0.80 blunt damage. Multiplying by 40 gives 32. The same hauler at 25 Strength is seven points short, which slows attacks and blocks even after unloading.</p>"
        },
        {
          "h": "Still slow after reaching 32?",
          "body": "<p>Check current Strength in case an injury lowered it. Then inspect the combat speed modifier on your armour. Even Masterwork Samurai Armour applies a 0.94× multiplier. Meeting the staff requirement leaves that equipment effect in place.</p>"
        }
      ],
      "fieldNote": "For rescue duty, put the patient on the carrier’s shoulders before deciding how much loot can come home.",
      "related": [
        {
          "href": "/skills/athletics",
          "label": "Switch to a lighter running load"
        },
        {
          "href": "/skills/heavy-weapons",
          "label": "Check weapon training after an injury"
        },
        {
          "href": "/guides/armor-penalties",
          "label": "Inspect equipment penalties"
        },
        {
          "href": "/weapons/falling-sun",
          "label": "Compare Strength across two weapon grades"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/strength",
          "label": "Strength",
          "note": "Walking XP limits, carrying people, blunt damage and weapon requirements."
        },
        {
          "url": "https://kenshi.wiki/guide-to-training-statistics",
          "label": "Guide to Training Statistics",
          "note": "Walking with a passenger, the encumbrance target and the passenger’s inventory."
        },
        {
          "url": "https://kenshi.wiki/athletics",
          "label": "Athletics",
          "note": "Effect of encumbrance on running practice."
        },
        {
          "url": "https://kenshi.wiki/encumbrance",
          "label": "Encumbrance",
          "note": "Base capacity, equipment and the weight of a carried person."
        },
        {
          "url": "https://kenshi.wiki/raw-iron",
          "label": "Raw Iron",
          "note": "Weight of one piece."
        },
        {
          "url": "https://kenshi.wiki/combat-speed",
          "label": "Combat Speed",
          "note": "Weapon requirements, current Strength and armour modifiers."
        },
        {
          "url": "https://kenshi.wiki/staff",
          "label": "Staff",
          "note": "Skeleton Smiths Mk I weight and blunt damage."
        },
        {
          "url": "https://kenshi.wiki/samurai-armour",
          "label": "Samurai Armour",
          "note": "Masterwork combat speed multiplier."
        }
      ],
      "lastUpdated": "2026-12-26",
      "buildStatus": "Unmodded Kenshi on PC. The rescue example uses loose iron with no weight reduction. Kilograms above base capacity do not give the encumbrance percentage directly."
    },
    {
      "name": "Stealth",
      "category": "Utility",
      "governs": "Avoiding detection while sneaking.",
      "id": "stealth",
      "headline": "Stealth training and the eye colours",
      "seo": {
        "title": "Stealth training and the eye colours | Kenshi Wiki",
        "description": "Read the eye, arrow and sun while sneaking in Kenshi. Compare town and hostile practice, avoid a lit doorway and check the effect of Ninja Rags."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "When the eye turns yellow, check the arrow before taking another step. It points toward someone who has a line of sight to your scout. You still have a chance to slip behind cover. A red eye means someone has already spotted you.",
      "summary": "The sun icon shows how much light falls on the scout. A lamp can light up a doorway at night. A blue eye means you are unseen at that moment, even if the next few steps take you into the light.",
      "infobox": [
        [
          "Blue eye",
          "Unseen"
        ],
        [
          "Yellow eye",
          "At risk of detection"
        ],
        [
          "Red eye",
          "Spotted"
        ],
        [
          "Sun icon",
          "Light on the scout"
        ]
      ],
      "sections": [
        {
          "h": "Crossing a lit doorway",
          "body": "<p>Suppose the eye goes yellow at a doorway and the arrow points right along the street. Step back behind the wall. Watch for blue, then look for a darker crossing farther from the observer. Interior walls can block sight while footsteps still give you away. If the eye turns red, abandon the approach and find cover before trying again.</p>"
        },
        {
          "h": "Practice without starting a fight",
          "body": "<p>Switch on stealth mode and walk a short route near neutral townspeople. This earns a little experience and lets you learn where the eye changes colour. Sneaking near hostiles gives more experience. Pick a way out first and turn back on yellow while learning the route.</p>"
        },
        {
          "h": "What Ninja Rags change",
          "body": "<p>The listed Stealth multiplier on Ninja Rags is ×1.30. Applied alone to a hypothetical skill of 40, that gives 52, a gain of 12 skill points. This calculation tells you nothing about the odds of crossing that doorway unseen. Wounds and heavy loads can still hinder a scout.</p>"
        },
        {
          "h": "If the approach worked but the knockout failed",
          "body": "<p>Check the eye just before the attempt. If you reached the target unseen and the knockout itself failed, check Assassination next. That skill governs the success of the attempt and how long the target stays down.</p>"
        }
      ],
      "fieldNote": "Use the same street corner as a landmark on each practice run. Compare where the first warning appears and which way the arrow points.",
      "related": [
        {
          "href": "/skills/assassination",
          "label": "Diagnose a failed knockout"
        },
        {
          "href": "/skills/lockpicking",
          "label": "Check a lock"
        },
        {
          "href": "/factions/shinobi-thieves",
          "label": "Find the Shinobi Thieves"
        },
        {
          "href": "/guides/stealth-builds",
          "label": "Plan a scouting build"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/stealth",
          "label": "Stealth",
          "note": "Eye colours, arrow direction, light, noise, wounds, weight and practice near neutral or hostile characters."
        },
        {
          "url": "https://kenshi.wiki/ninja-rags",
          "label": "Ninja Rags",
          "note": "The armour’s Stealth effect is ×1.30."
        },
        {
          "url": "https://kenshi.wiki/assassination",
          "label": "Assassination",
          "note": "Knockout success and duration after sneaking up behind a target."
        }
      ],
      "lastUpdated": "2026-12-28",
      "buildStatus": "Unmodded Kenshi on PC. Sneaking on foot. The clothing example isolates the listed Stealth effect."
    },
    {
      "name": "Lockpicking",
      "category": "Utility",
      "governs": "Opening locked doors and containers.",
      "id": "lockpicking",
      "headline": "Lockpicking chances and the prison cage exception",
      "seo": {
        "title": "Lockpicking chances and the prison cage exception | Kenshi Wiki",
        "description": "Read the progress bar, distinguish a failed attempt from an inaccessible lock and see why an imprisoned character may still try below five percent."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "If the bar keeps cycling, the character can try the lock. If the character says the lock is beyond their skill, waiting longer will not start an attempt.",
      "summary": "For a locked door or container, hold the right mouse button and select Lockpick. The percentage is the chance at the end of a cycle.",
      "infobox": [
        [
          "Ordinary threshold",
          "5%"
        ],
        [
          "Chance cap",
          "90%"
        ],
        [
          "Practice",
          "Locksmith Training Box"
        ]
      ],
      "sections": [
        {
          "h": "Read the gap",
          "body": "<p>For an ordinary lock, start at 90% when skill and complexity match. Each ten levels that complexity exceeds skill halves the chance. That puts a character 20 levels behind at 22.5% per attempt. A failed cycle leaves another chance, and retry times can vary.</p>"
        },
        {
          "h": "Where ordinary attempts stop",
          "body": "<p>A 40-level gap gives 5.625%. At a 50-level gap the calculation gives 2.8125%, below the normal 5% minimum. Switch to another character or train before trying that container again.</p>"
        },
        {
          "h": "Why a cage can look different",
          "body": "<p>Imprisonment applies a ten-level penalty. If you could already attempt the cage without that penalty, it can still be picked. For instance, a character 40 levels behind before imprisonment can still try at the reduced 2.8125% chance.</p>"
        },
        {
          "h": "When practice stops helping",
          "body": "<p>A Locksmith Training Box improves the skill only up to its training limit. Watch the skill progress rather than the animation. Allied Shinobi towers provide access to boxes, and you can build one after researching Lockpick Training.</p>"
        }
      ],
      "fieldNote": "If an attempt is possible, the chance shown belongs to one cycle. Repeated failures do not establish that the lock is impossible.",
      "related": [
        {
          "href": "/factions/shinobi-thieves",
          "label": "Get access to a training box"
        },
        {
          "href": "/guides/escaping-slavery",
          "label": "Escape with unlocked shackles"
        },
        {
          "href": "/skills/stealth",
          "label": "Stealth practice"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/lockpicking",
          "label": "Lockpicking",
          "note": "Controls, per-cycle formula, attempt floor, prison exception and tower access."
        },
        {
          "url": "https://kenshi.wiki/locksmith-training-box",
          "label": "Locksmith Training Box",
          "note": "Research requirement and training ceiling."
        }
      ],
      "lastUpdated": "2026-12-24",
      "buildStatus": "Unmodded Kenshi on PC. Examples use the documented chance formula before interface rounding."
    },
    {
      "name": "Assassination",
      "category": "Utility",
      "governs": "Stealth knockout success and duration.",
      "id": "assassination",
      "headline": "Assassination training and failed stealth knockouts",
      "seo": {
        "title": "Assassination training and failed stealth knockouts | Kenshi Wiki",
        "description": "Separate detection from a failed knockout in Kenshi. Compare two outfits, check which targets qualify and choose a place to train Assassination."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "Did the character get spotted on the way in, or did the knockout fail after they reached the target? Check Stealth for the approach and Assassination for the knockout.",
      "summary": "A successful attempt leaves the target unconscious for a time. Assassination affects how long that lasts. Animals are ineligible for this action, so switching equipment will never make it work on a Bonedog.",
      "infobox": [
        [
          "Approach",
          "Stealth"
        ],
        [
          "Knockout",
          "Assassination"
        ],
        [
          "First dummy limit",
          "10"
        ],
        [
          "Second dummy limit",
          "20"
        ]
      ],
      "sections": [
        {
          "h": "The approach failed",
          "body": "<p>If the target notices your scout before an attempt, try a darker approach in sneak mode and check the scout’s load. Carrying too much can hurt Stealth. Practising at an Assassination Dummy will leave that part of the problem unresolved.</p>"
        },
        {
          "h": "The knockout failed",
          "body": "<p>A successful approach still leaves a separate check. The target’s Toughness and Assassination can make a knockout harder. A failed attempt can give Assassination experience, but getting caught can also lead to a bounty. If all you want is practice, look for a dummy first.</p>"
        },
        {
          "h": "What a change of clothes buys",
          "body": "<p>Take a scout with Assassination 40 and no other modifiers. Samurai Armour halves that to 20. Ninja Rags multiply 40 by 1.10, giving 44. That is a difference of 24 skill levels. You still need to check the target before treating the better outfit as a reason to try again.</p>"
        },
        {
          "h": "Where to practise",
          "body": "<p>Joining the Shinobi Thieves costs 10,000 Cats and gives access to training equipment in their towers. You can also research Assassin Training to build your own dummy. If your scout is at 12, the first model stops at 10. Look for the second model, which can take them to 20.</p>"
        }
      ],
      "fieldNote": "If a scout reaches the target unseen and the attempt fails, check their Assassination rating in the clothes they are wearing.",
      "related": [
        {
          "href": "/skills/stealth",
          "label": "Improve the approach"
        },
        {
          "href": "/guides/stealth-builds",
          "label": "Compare stealth builds"
        },
        {
          "href": "/skills/lockpicking",
          "label": "Practise on locks"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/assassination",
          "label": "Assassination",
          "note": "Temporary knockout, resistance, excluded animals, attempts and equipment effects."
        },
        {
          "url": "https://kenshi.wiki/stealth",
          "label": "Stealth",
          "note": "Detection, darkness, sneak mode and carried weight."
        },
        {
          "url": "https://kenshi.wiki/samurai-armour",
          "label": "Samurai Armour",
          "note": "The Assassination multiplier is 0.50."
        },
        {
          "url": "https://kenshi.wiki/ninja-rags",
          "label": "Ninja Rags",
          "note": "The Assassination multiplier is 1.10."
        },
        {
          "url": "https://kenshi.wiki/assassination-dummy",
          "label": "Assassination Dummy",
          "note": "Research, training limits and risk of a bounty."
        },
        {
          "url": "https://kenshi.wiki/shinobi-thieves",
          "label": "Shinobi Thieves",
          "note": "Membership fee and access to tower equipment."
        }
      ],
      "lastUpdated": "2026-12-26",
      "buildStatus": "Unmodded Kenshi on PC. The clothing example compares effective skill only. It does not estimate the chance of a knockout."
    },
    {
      "name": "Science",
      "category": "Utility",
      "governs": "Research speed and prospecting.",
      "id": "science",
      "headline": "Science training and the move to Research Bench II",
      "seo": {
        "title": "Science training and the move to Research Bench II | Kenshi Wiki",
        "description": "Train Science in Kenshi, budget the Books for Tech Level 2, find out why the Small Research Bench has no upgrade and compare prospecting results."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "Science speeds up research and affects how much ground you can survey. To train it, put a character to work on a research project. For the first move up to Tech Level 2, ordinary Books are enough.",
      "summary": "If the researcher finishes a project and the next one is unavailable, check the prerequisite and the item cost before changing workers.",
      "infobox": [
        [
          "Skill",
          "Science"
        ],
        [
          "First project in this example",
          "Small House"
        ],
        [
          "Two projects together",
          "8 Books"
        ],
        [
          "Research Bench II",
          "10 Iron Plates"
        ]
      ],
      "sections": [
        {
          "h": "Why six Books can leave you two short",
          "body": "<p>Start with a Small Research Bench and six Books. If you still need Small House, that project costs two Books and unlocks the Storm House. You now have four left. Tech Level 2 requires Small House and costs another six Books, so buy two more. If you already finished Small House before the shopping trip, six Books cover the remaining research.</p>"
        },
        {
          "h": "Where is the upgrade button?",
          "body": "<p>Tech Level 2 unlocks Research Bench II. Build it separately with ten Iron Plates. A Storm House has room for it. The Small Research Bench cannot turn into Bench II, but from Bench II onward you can upgrade in place as you unlock higher tiers.</p>"
        },
        {
          "h": "Train while the research queue is empty",
          "body": "<p>Once you have Electrical Crafting, a worker at an Electrical Workbench can gain Science experience while turning copper into Electrical Components. Try this when your builders need components and the next research project is waiting for supplies.</p>"
        },
        {
          "h": "Compare a survey from the same spot",
          "body": "<p>Select a novice and use Prospect. Note Prospector Skill and Area Size, then repeat with your researcher standing at the same location. Check how far each survey extends before comparing the water and stone maps. A resource beyond the smaller survey can be easy to miss.</p>"
        }
      ],
      "fieldNote": "Budget the Books for the research and the Iron Plates for construction separately. A faster researcher can still run out of supplies.",
      "related": [
        {
          "href": "/skills/engineering",
          "label": "Assign the construction crew"
        },
        {
          "href": "/base-building/automated-production",
          "label": "Plan a production line"
        },
        {
          "href": "/base-building/water-problems",
          "label": "Investigate a low water reading"
        },
        {
          "href": "/guides/best-base-locations",
          "label": "Compare sites for an outpost"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/science",
          "label": "Science",
          "note": "Research speed, training, prospecting and the early research cost table."
        },
        {
          "url": "https://kenshi.wiki/small-house-tech",
          "label": "Small House",
          "note": "Book cost, Storm House and the prerequisite for Tech Level 2."
        },
        {
          "url": "https://kenshi.wiki/tech-level-tech",
          "label": "Tech Level",
          "note": "Six Books for Tech Level 2 and access to Research Bench II."
        },
        {
          "url": "https://kenshi.wiki/small-research-bench",
          "label": "Small Research Bench",
          "note": "The starting bench cannot be upgraded to Bench II."
        },
        {
          "url": "https://kenshi.wiki/research-bench",
          "label": "Research Bench",
          "note": "Iron Plate cost and upgrades from Bench II onward."
        },
        {
          "url": "https://kenshi.wiki/electrical-workbench",
          "label": "Electrical Workbench",
          "note": "Electrical Crafting, copper, components and Science experience."
        },
        {
          "url": "https://kenshi.wiki/prospecting",
          "label": "Prospecting",
          "note": "Survey area, Prospector Skill and resource maps."
        },
        {
          "url": "https://kenshi.wiki/book",
          "label": "Book",
          "note": "Research use and traders who sell Books."
        }
      ],
      "lastUpdated": "2026-12-26",
      "buildStatus": "Unmodded Kenshi on PC. The shopping example starts with a Small Research Bench in place. It excludes building costs for the house and any unrelated projects."
    },
    {
      "id": "engineering",
      "name": "Engineering",
      "category": "Utility",
      "governs": "Constructing and the speed of building base structures.",
      "intro": "Select the crew you want to train, hold Shift and right-click an unfinished construction project. Check that Engineer appears in each worker's job list and that Jobs is on.",
      "sections": [
        {
          "h": "Why is my engineer still mining?",
          "body": "<p>Look at the jobs above Engineer. A worker with an available mining job first can stay at the mine while the building waits. For a construction shift, put Engineer above mining. When there is no building work the character can do, the next available job gives them something else to work on.</p>\n<figure style=\"margin:1em 0\"><figcaption><strong>One worker, two available jobs</strong> · Read from the top down.</figcaption>\n<div style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13em),1fr));gap:0.8em;margin-top:0.8em\">\n<div style=\"border:1px solid #927d55;padding:0.8em\"><b>Keep ore moving</b><ol><li><strong>Mine first</strong></li><li>Engineer</li></ol><p>The worker can stay at the mine even with a wall waiting.</p></div>\n<div style=\"border:1px solid #927d55;padding:0.8em\"><b>Finish the wall</b><ol><li><strong>Engineer first</strong></li><li>Mine</li></ol><p>The worker can return to the mine when construction has to wait.</p></div>\n</div></figure>\n<p>For a quick check, change the order for one worker and leave the others alone. Select the wall and watch its progress. If the worker leaves the mine but the wall still stalls, check what has been delivered before changing any more jobs.</p>"
        },
        {
          "h": "Separate a supply problem from a job problem",
          "body": "<p>Pick one unfinished structure that calls for Building Materials. Give one builder some of those materials and watch that project. You can deliver them in batches. Once materials are added to the building, other workers can help even with empty packs.</p><ul><li><strong>Work starts, then stops.</strong> Look at what the project still needs. Check your own nearby storage for the missing supplies and leave room in the engineer's inventory for another trip.</li><li><strong>Work never starts.</strong> Check the assigned character, the Jobs toggle and the order of work. Try the same project with building first and supplies in hand before recruiting anyone else.</li></ul>"
        },
        {
          "h": "Who should get the practice?",
          "body": "<p>Construction trains Engineering, and skill affects build time. Suppose you want a backup builder while keeping the mine staffed. Give a trainee the building job first and leave the miner on their usual task. If finishing the structure matters more, send another worker to help on the stocked project. Choose based on where you need the labor.</p>"
        },
        {
          "h": "When the building is damaged",
          "body": "<p>Repairing structures also trains the skill. For a damaged building, check how many Building Materials the repair needs. The amount depends on the damage, so a repair is a poor way to compare build times between workers.</p>"
        }
      ],
      "infobox": [
        [
          "Type",
          "Utility"
        ],
        [
          "Trains via",
          "Building and repairs"
        ],
        [
          "Speeds up",
          "Base construction"
        ],
        [
          "Job",
          "Engineer"
        ]
      ],
      "related": [
        {
          "href": "/base-building/automated-production",
          "label": "Check hauling and production jobs"
        },
        {
          "href": "/base-building/wall-design",
          "label": "Wall Design"
        },
        {
          "href": "/base-building/raid-defense",
          "label": "Raid Defense"
        }
      ],
      "sources": [
        {
          "label": "Kenshi Wiki · Engineer",
          "url": "https://kenshi.wiki/engineer",
          "note": "Training, repairs and construction speed."
        },
        {
          "label": "Kenshi Wiki · Jobs",
          "url": "https://kenshi.wiki/jobs",
          "note": "Shift and right-click, the Jobs toggle and priority order."
        },
        {
          "label": "Kenshi Wiki · Construction",
          "url": "https://kenshi.wiki/construction",
          "note": "Shared materials, storage trips and repairs."
        },
        {
          "label": "Kenshi Wiki · Training statistics",
          "url": "https://kenshi.wiki/guide-to-training-statistics",
          "note": "Assigning builders to practice on a project."
        }
      ],
      "seo": {
        "title": "Kenshi Engineering Guide | Assign Builders and Fix Stalled Jobs",
        "description": "Use Shift and right-click to assign an Engineer in Kenshi. Check job order, supplies and storage when construction stops, and choose who gets the practice."
      },
      "fieldNote": "Try a single stocked project before changing the whole crew's job order.",
      "buildStatus": "Unmodded Kenshi on PC with default mouse controls. Community references. No timed speed comparison.",
      "lastUpdated": "2026-12-31",
      "omitHero": true
    },
    {
      "name": "Robotics",
      "category": "Utility",
      "governs": "Repairing Skeletons and robotic limbs with a repair kit.",
      "id": "robotics",
      "headline": "Robotics and the choice between a repair kit and a bed",
      "seo": {
        "title": "Robotics and the choice between a repair kit and a bed | Kenshi Wiki",
        "description": "Check why a robotic limb still has reduced maximum health after repairs in Kenshi. Learn when to use a Skeleton Repair Kit and how to supply a repair bed."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "If a robotic leg still has a lower maximum health after you use a Skeleton Repair Kit, check for wear. You need a powered Skeleton Repair Bed to restore that missing capacity.",
      "summary": "Robotics is the skill used to repair Skeletons and robotic limbs. A human with a replacement leg can need two different kinds of treatment after one fight.",
      "infobox": [
        [
          "Cut on a robotic part",
          "Skeleton Repair Kit"
        ],
        [
          "Wear on a robotic part",
          "Skeleton Repair Bed"
        ],
        [
          "Cut on an organic part",
          "First aid kit"
        ]
      ],
      "sections": [
        {
          "h": "Check the damaged part",
          "body": "<p>Suppose a human recruit has a cut on their natural arm and another on a replacement leg. Treat the arm with a first aid kit. Use a Skeleton Repair Kit on the leg. Pack both before leaving town, even if every member of the squad is human.</p>"
        },
        {
          "h": "When a second kit will not help",
          "body": "<p>Compare current health with the maximum for that limb. Wear lowers the maximum. If current health has caught up with that reduced limit, save the spare kit and look for a Skeleton Repair Bed. A character with a robotic limb can use one too.</p>"
        },
        {
          "h": "If the bed refuses to work",
          "body": "<p>Check the power supply before changing characters. A Skeleton Repair Bed draws 10 power. In the Deadlands, Black Desert City has repair beds in the Skeleton Bar. Try there if the bed you found in a ruin has no power.</p>"
        },
        {
          "h": "Can you build one at home?",
          "body": "<p>With the research complete, one bed takes two Copper, five Electrical Components and four Iron Plates. A full haul from one Security Spider supplies four components and six plates. Bring two Copper and one more set of Electrical Components from storage. You will have two plates left over.</p>"
        },
        {
          "h": "How to train a second repairer",
          "body": "<p>Repairing a damaged Skeleton earns Robotics experience. After the next fight, let the backup repairer handle a squadmate’s cuts while the usual specialist is available to help.</p>"
        }
      ],
      "fieldNote": "Decide which job you have before buying supplies. A spare kit can treat another cut on the road. A worn limb calls for a stop at a repair bed.",
      "related": [
        {
          "href": "/creatures/security-spiders",
          "label": "Count salvage from one spider"
        },
        {
          "href": "/races/skeletons",
          "label": "Plan for a Skeleton recruit"
        },
        {
          "href": "/armor/robotic-limbs",
          "label": "Compare replacement limbs"
        },
        {
          "href": "/regions/deadlands",
          "label": "Plan a trip to Black Desert City"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/robotics",
          "label": "Robotics",
          "note": "Skill used for repairs and the distinction from Field Medic."
        },
        {
          "url": "https://kenshi.wiki/skeleton",
          "label": "Skeleton",
          "note": "Robotics experience from repairing Skeletons."
        },
        {
          "url": "https://kenshi.wiki/skeleton-repair-kit",
          "label": "Skeleton Repair Kit",
          "note": "Field treatment for cuts on robotic parts."
        },
        {
          "url": "https://kenshi.wiki/robot-limbs",
          "label": "Robot Limbs",
          "note": "Wear and maximum health on replacement limbs."
        },
        {
          "url": "https://kenshi.wiki/skeleton-repair-bed",
          "label": "Skeleton Repair Bed",
          "note": "Wear repair, power demand, Black Desert City location and construction materials."
        },
        {
          "url": "https://kenshi.wiki/security-spider",
          "label": "Security Spider",
          "note": "Electrical Components and Iron Plates from one intact inventory."
        }
      ],
      "lastUpdated": "2026-12-27",
      "buildStatus": "Unmodded Kenshi on PC. The shopping list covers one repair bed in an existing powered building after research."
    }
  ]
});
})();
