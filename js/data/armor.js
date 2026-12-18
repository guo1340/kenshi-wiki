/* Auto-generated lightweight Kenshi data chunk. */
(function () {
  const root = typeof window !== 'undefined' ? window : globalThis;
  root.WikiData = root.WikiData || {};
  Object.assign(root.WikiData, {
  "armor": [
    {
      "id": "heavy-armor",
      "name": "Heavy Armor",
      "summary": "Compare Standard Samurai Armour and Crab Armour by body part, resistance and skill modifiers before buying either for a front-line fighter.",
      "intro": "For stomach coverage, pick Crab Armour. To keep more Dexterity and Dodge, favor Samurai Armour. A scout should check Stealth before taking either.",
      "sections": [
        {
          "h": "Which hit are you trying to cover?",
          "body": "<p>Both body pieces list 100% chest coverage. Samurai Armour covers the stomach and each arm at 85%. Crab Armour covers the stomach at 100% and each arm at 90%. Switching to Crab gains 15 percentage points of stomach coverage and 5 on each arm.</p><p>Coverage alone cannot tell you how much damage gets through. At Standard grade the listed cut resistance is 40% for Samurai and 44% for Crab. Blunt resistance is 26% and 28% respectively. These are item ratings, not a prediction for a particular hit.</p>"
        },
        {
          "h": "What the wearer gives up",
          "body": "<ul><li><strong>Samurai Armour.</strong> The Standard entry lists Dodge ×0.60, combat speed ×0.88 and Stealth ×0.06. Its grade table lists no separate Dexterity reduction.</li><li><strong>Crab Armour.</strong> The Standard entry lists Dodge ×0.25, combat speed ×0.89, Dexterity ×0.50 and Stealth ×0.00.</li></ul>"
        },
        {
          "h": "Choose for the next job",
          "body": "<p>The slightly higher combat speed multiplier on Crab can be misleading. Dexterity also affects attacking and blocking. If this fighter needs to block repeatedly, compare the displayed skills before committing. If the next job is sneaking, try a different body piece before cutting cargo. Both of these pieces impose steep Stealth penalties even when the wearer has room to carry more.</p>"
        }
      ],
      "tip": "Check the grade column first. The modifier near the top of an item reference can differ from the value on a Standard piece.",
      "infobox": [
        [
          "Slot",
          "Body armour"
        ],
        [
          "Grade compared",
          "Standard"
        ],
        [
          "Chest coverage",
          "100% each"
        ],
        [
          "Stomach coverage",
          "Samurai 85%, Crab 100%"
        ]
      ],
      "related": [
        {
          "href": "/guides/heavy-armor-guide",
          "label": "Diagnose a slowdown"
        },
        {
          "href": "/contact",
          "label": "Report a correction"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/samurai-armour",
          "label": "Samurai Armour",
          "note": "Body coverage and grade table."
        },
        {
          "url": "https://kenshi.wiki/crab-armour",
          "label": "Crab Armour",
          "note": "Body coverage and skill modifiers."
        },
        {
          "url": "https://kenshi.wiki/stealth",
          "label": "Stealth",
          "note": "Weight, equipment, light and injury effects."
        },
        {
          "url": "https://kenshi.wiki/combat-speed",
          "label": "Combat Speed",
          "note": "Worn multipliers and attack and block speed."
        }
      ],
      "lastUpdated": "2026-12-18",
      "buildStatus": "Vanilla Kenshi on PC. Examples use Standard grade unless specified. Check your item tooltip for other grades.",
      "fieldNote": "Compare the same grade and slot.",
      "heroAlt": "Illustration for comparing heavy body armour."
    },
    {
      "id": "medium-armor",
      "name": "Medium Armor",
      "summary": "Compare a plain Plate Jacket with Mercenary Leather Armour for a crossbow user. Check the arm and stomach coverage before trusting a shared cut rating.",
      "intro": "A Standard Plate Jacket and Standard Mercenary Leather Armour both list 24% cut resistance. Look at the stomach line to break the tie.",
      "sections": [
        {
          "h": "A crossbow user needs a jacket",
          "body": "<p>Suppose your shooter often stays behind the front line. Mercenary Leather Armour lists 0.90 multipliers for Crossbows and Precision Shooting. The plain Plate Jacket lists 0.80 for both. If shooting is the priority, try the leather piece first.</p>"
        },
        {
          "h": "Compare the skill cost",
          "body": "<p>Take a Crossbows skill of 50 and isolate the jacket modifier. With leather, 50 × 0.90 gives 45. With plate, 50 × 0.80 gives 40. That leaves a five point difference before any other effects. You cannot read a hit chance from those numbers.</p>"
        },
        {
          "h": "When the shooter keeps getting caught",
          "body": "<p>Both pieces cover the chest at 100%. Mercenary Leather Armour covers the stomach at 70% and each arm at 80%. The plain Plate Jacket lists 100% for all three. Changing to plate gains 30 percentage points at the stomach and 20 on each arm. If those are the injuries interrupting your shooter, try the jacket and check the adjusted skills again.</p>"
        }
      ],
      "tip": "Read the full item name. This comparison uses the plain Plate Jacket. The black and white variants have their own modifiers.",
      "infobox": [
        [
          "Body slot",
          "Standard grade"
        ],
        [
          "Cut resistance",
          "Both 24%"
        ],
        [
          "Crossbows",
          "Leather ×0.90, plate ×0.80"
        ],
        [
          "Stomach",
          "Leather 70%, plate 100%"
        ]
      ],
      "related": [
        {
          "href": "/armor/helmets",
          "label": "Choose headgear for the weather"
        },
        {
          "href": "/armor/light-armor",
          "label": "Check which arm the rags cover"
        },
        {
          "href": "/contact",
          "label": "Report a correction"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/plate-jacket",
          "label": "Plate Jacket",
          "note": "Plain jacket grade table and arm coverage."
        },
        {
          "url": "https://kenshi.wiki/mercenary-leather-armour",
          "label": "Mercenary Leather Armour",
          "note": "Coverage, Standard resistance and shooting modifiers."
        }
      ],
      "lastUpdated": "2026-12-18",
      "buildStatus": "Unmodded Kenshi on PC. Standard grade comparisons. Check the tooltip if your gear differs.",
      "fieldNote": "Compare the same grade before looking at the skill penalty.",
      "heroAlt": "Illustration for the Kenshi Medium Armor guide."
    },
    {
      "id": "light-armor",
      "name": "Light Armor",
      "summary": "Choose between Ninja Rags and Assassin’s Rags by checking right arm coverage, chest exposure and the difference between Stealth and Assassination.",
      "intro": "For a scout who keeps taking chest hits, try Ninja Rags. For a fighter who needs right arm coverage, inspect Assassin’s Rags.",
      "sections": [
        {
          "h": "Trace the last injury",
          "body": "<p>Suppose you wore Assassin’s Rags and came home with chest and stomach injuries. The item lists 25% chest and 50% stomach coverage. Ninja Rags list 100% on both. The swap gains 75 percentage points at the chest and 50 at the stomach. Those gains describe where the garment covers you, without predicting damage.</p>"
        },
        {
          "h": "What happens to the arms?",
          "body": "<p>The same swap drops right arm coverage from 100% to 60%. That costs 40 percentage points on that arm. Ninja Rags list 60% on each arm. If you are shopping for an injured left arm, avoid using the right arm figure as a shortcut.</p>"
        },
        {
          "h": "Check the skill you plan to use",
          "body": "<p>For sneaking, compare Stealth. Ninja Rags list a 1.30 multiplier and Assassin’s Rags list 1.10. For Assassination the numbers switch places. If your scout is only slipping past a guard, the higher Assassination modifier gives little reason to give up the chest coverage.</p>"
        }
      ],
      "tip": "Both items use the body slot. Compare the same character with the rest of the outfit unchanged.",
      "infobox": [
        [
          "Slot",
          "Body armour"
        ],
        [
          "Grade",
          "Standard"
        ],
        [
          "Ninja Rags",
          "60% on each arm"
        ],
        [
          "Assassin’s Rags",
          "100% on the right arm"
        ]
      ],
      "related": [
        {
          "href": "/armor/helmets",
          "label": "Choose headgear for the weather"
        },
        {
          "href": "/armor/medium-armor",
          "label": "Compare jackets for a crossbow user"
        },
        {
          "href": "/contact",
          "label": "Report a correction"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/ninja-rags",
          "label": "Ninja Rags",
          "note": "Body coverage and Stealth modifier."
        },
        {
          "url": "https://kenshi.wiki/assassins-rags",
          "label": "Assassin’s Rags",
          "note": "Right arm, torso and Assassination modifier."
        }
      ],
      "lastUpdated": "2026-12-18",
      "buildStatus": "Unmodded Kenshi on PC. Standard grade comparisons. Check the tooltip if your gear differs.",
      "fieldNote": "Read the left and right arm lines separately.",
      "heroAlt": "Illustration for the Kenshi Light Armor guide."
    },
    {
      "id": "helmets",
      "name": "Helmets",
      "summary": "Compare the Samurai Helmet and Crab Helmet for duststorms, acid exposure and head hits. Check the wearer before buying for a Hive Worker Drone.",
      "intro": "For a dusty crossing, take the Samurai Helmet. For a route with acid exposure, check the Crab Helmet first.",
      "sections": [
        {
          "h": "Can this character equip it?",
          "body": "<p>Start with the intended wearer. A Hive Worker Drone cannot wear the Crab Helmet. For a character who can equip both, the two Standard helmets each list 100% head coverage and weigh 6.25 kg. Neither figure settles the choice.</p>"
        },
        {
          "h": "Pack for the exposed stretch",
          "body": "<p>Suppose you want full duststorm protection from the helmet alone. The Samurai Helmet lists 100%. The Crab Helmet lists 60%, leaving a gap of 40 percentage points. The Crab Helmet also lists 60% protection against acid and 60% against burning. Check the hazard by name before counting on that protection.</p>"
        },
        {
          "h": "What if the fight matters more?",
          "body": "<p>At Standard grade, the Samurai Helmet lists 52% cut resistance against 43.75% for the Crab Helmet. That is an 8.25 percentage point advantage. For blunt resistance the choice reverses. Crab lists 31.5% against 29% for Samurai. This compares the listed ratings only. A covered head can still take damage.</p>"
        }
      ],
      "tip": "Both helmets list a 20 point Perception penalty. If you are changing helmets to recover Perception, compare a third option.",
      "infobox": [
        [
          "Slot",
          "Headgear"
        ],
        [
          "Grade",
          "Standard"
        ],
        [
          "Duststorm",
          "Samurai 100%, Crab 60%"
        ],
        [
          "Head coverage",
          "Both 100%"
        ]
      ],
      "related": [
        {
          "href": "/armor/medium-armor",
          "label": "Compare jackets for a crossbow user"
        },
        {
          "href": "/armor/light-armor",
          "label": "Check which arm the rags cover"
        },
        {
          "href": "/contact",
          "label": "Report a correction"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/samurai-helmet",
          "label": "Samurai Helmet",
          "note": "Duststorm protection, weight and Standard resistance."
        },
        {
          "url": "https://kenshi.wiki/crab-helmet",
          "label": "Crab Helmet",
          "note": "Wearer restriction, weather protection and Standard resistance."
        }
      ],
      "lastUpdated": "2026-12-18",
      "buildStatus": "Unmodded Kenshi on PC. Standard grade comparisons. Check the tooltip if your gear differs.",
      "fieldNote": "Read the hazard name beside the protection value.",
      "heroAlt": "Illustration for the Kenshi Helmets guide."
    },
    {
      "id": "robotic-limbs",
      "name": "Robotic Limbs",
      "summary": "Fit a replacement in the Limbs panel, compare a Scout Leg with a Stealth Leg and decide when to find a Skeleton Repair Bed.",
      "intro": "For a missing limb, open the inventory. For a damaged robotic part, check whether the damage has lowered its maximum health.",
      "sections": [
        {
          "h": "Match the missing side",
          "body": "<p>Select the character who lost the limb. Open the inventory and choose <strong>Limbs</strong>. The button becomes available when a natural limb is missing. Match left or right and arm or leg before equipping the replacement. A right leg cannot fill the left slot. Check the fitted part before you head out. An equipped replacement no longer adds to encumbrance.</p>"
        },
        {
          "h": "Which leg should a courier buy?",
          "body": "<p>Suppose the shop has two Masterwork left legs. For a runner crossing open ground, start with the Scout Leg. For someone who needs to sneak past guards, start with the Stealth Leg.</p><ul><li><strong>Scout Leg.</strong> 145 maximum HP, +38% Athletics and −8% Stealth.</li><li><strong>Stealth Leg.</strong> 170 maximum HP, +4% Athletics and +25% Stealth.</li></ul><p>Choosing the Scout Leg gains 34 percentage points on the Athletics modifier. You give up 25 maximum HP and 33 percentage points on the Stealth modifier. Check the minus sign on the Scout Leg. The Stealth comparison crosses zero. These are item modifiers, so the Athletics difference alone cannot predict your travel time.</p>"
        },
        {
          "h": "A repair kit or a bed?",
          "body": "<p>For cut damage on a robotic limb, use a Skeleton Repair Kit. Robotics is the skill used for those repairs. If the maximum HP has dropped through wear, look for a Skeleton Repair Bed. This also applies to a prosthetic worn by an organic character.</p><p>For example, a Masterwork Scout Leg with a maximum reduced to 135 has lost 10 points from its original ceiling of 145. If the maximum still reads 145 and only current HP is lower, that reading alone gives no evidence of wear. Check the damage type before paying for a bed.</p>"
        }
      ],
      "tip": "Check the condition of a spare before swapping it in. A robotic limb keeps its own damage when removed.",
      "infobox": [
        [
          "Fitting",
          "Inventory, then Limbs"
        ],
        [
          "Comparison",
          "Masterwork left legs"
        ],
        [
          "Robotic cuts",
          "Skeleton Repair Kit"
        ],
        [
          "Wear",
          "Skeleton Repair Bed"
        ]
      ],
      "related": [
        {
          "href": "/armor/light-armor",
          "label": "Compare arm coverage in light gear"
        },
        {
          "href": "/armor/medium-armor",
          "label": "Compare jacket penalties"
        },
        {
          "href": "/contact",
          "label": "Report a correction"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/robot-limbs",
          "label": "Robot Limbs",
          "note": "Fitting, equipped weight and Masterwork comparison tables."
        },
        {
          "url": "https://kenshi.wiki/scout-leg-left",
          "label": "Scout Leg (left)",
          "note": "HP and skill effects by grade."
        },
        {
          "url": "https://kenshi.wiki/robotics",
          "label": "Robotics",
          "note": "Repair skill and kit use."
        },
        {
          "url": "https://kenshi.wiki/skeleton-repair-kit",
          "label": "Skeleton Repair Kit",
          "note": "Cut damage on robotic parts."
        },
        {
          "url": "https://kenshi.wiki/skeleton-repair-bed",
          "label": "Skeleton Repair Bed",
          "note": "Wear on prosthetics and Skeletons."
        },
        {
          "url": "https://lofigames.com/patch-notes/",
          "label": "Lo-Fi Games patch archive",
          "note": "Robot limbs retain HP and damage when removed."
        }
      ],
      "lastUpdated": "2026-12-18",
      "buildStatus": "Unmodded Kenshi on PC. Left legs at Masterwork grade. Check the side and grade on your own item.",
      "fieldNote": "Check the side before comparing the grade.",
      "heroAlt": "Illustration for the Kenshi Robotic Limbs guide."
    }
  ]
});
})();
