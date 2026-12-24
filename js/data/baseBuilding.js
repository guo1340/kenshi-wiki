/* Auto-generated lightweight Kenshi data chunk. */
(function () {
  const root = typeof window !== 'undefined' ? window : globalThis;
  root.WikiData = root.WikiData || {};
  Object.assign(root.WikiData, {
  "outpostGuide": {
    "lastUpdated": "2026-12-21",
    "buildStatus": "Unmodded Kenshi on PC. The plate counts below are a planning example.",
    "fieldNote": "Trace one delivery from its starting point to its destination before adding workers.",
    "body": "<h2>Why is the farm dry?</h2>\n <p>Check the water supply first. For an empty well, check its site with Prospect and see which well you built. The basic Well needs a worker. For a powered upgrade, check the power supply.</p>\n <p>If the well has water but the farm does not, follow the worker. With Jobs enabled, characters try their jobs from the top down. A worker busy with a higher priority task may never get around to carrying water. Test a single delivery before building another well.</p>\n <h2>Do you need a second refinery?</h2>\n <p>Suppose your crew produces 24 iron plates per shift, but only 18 reach storage. If nothing else uses those plates, six are left behind each shift. After two such shifts, that is 12 plates waiting for pickup. Improving production would add to the pile.</p>\n <p>Check whether the destination has room and whether your hauler has time. Use the <a href=\"/base-building/automated-production/\">iron plate calculator</a> to test a different crew size, then measure another shift of the same length.</p>\n <h2>Choose the next check</h2>",
    "cards": {
      "best-base-locations": "Compare a site near Squin with another candidate before moving your crew.",
      "farming-systems": "Check the crop environment and your farmer’s skill when harvests disappoint.",
      "power-systems": "Compare power demand with supply before adding another machine.",
      "automated-production": "Count ore, plates and storage space to locate the delay.",
      "raid-defense": "Look up a scheduled visit and plan who will stay behind.",
      "wall-design": "Walk the perimeter and check the gate approach for gaps.",
      "turret-meta": "Choose a firing position and check what the gunner can cover.",
      "water-problems": "Follow a water delivery from the well to the field.",
      "multi-base-strategy": "Decide which jobs you can spare people for before opening another site."
    },
    "sources": [
      {
        "label": "Wells",
        "url": "https://kenshi.wiki/well",
        "note": "Siting, labour and power requirements."
      },
      {
        "label": "Water",
        "url": "https://kenshi.wiki/water",
        "note": "Crops and water sources."
      },
      {
        "label": "Jobs",
        "url": "https://kenshi.wiki/jobs",
        "note": "Order of work and hauling."
      },
      {
        "label": "Farming",
        "url": "https://kenshi.wiki/farming",
        "note": "Skill and harvest success."
      },
      {
        "label": "Iron refinery",
        "url": "https://kenshi.wiki/iron-refinery",
        "note": "From raw iron to plates."
      },
      {
        "label": "Iron plate storage",
        "url": "https://kenshi.wiki/storage-iron-plates",
        "note": "Dedicated storage."
      },
      {
        "label": "Events",
        "url": "https://kenshi.wiki/events",
        "note": "Scheduled faction visits."
      },
      {
        "label": "Mounted crossbow",
        "url": "https://kenshi.wiki/mounted-crossbow",
        "note": "Firing arc and wall placement."
      }
    ]
  },
  "baseBuilding": [
    {
      "id": "best-base-locations",
      "name": "Best Base Locations",
      "summary": "Scout outside Squin for a mining outpost. For a farm, try the river valley south of Blister Hill if your squad can deal with the Holy Nation.",
      "seo": {
        "title": "Kenshi Base Locations Near Squin and Blister Hill | Kenshi Survival Wiki"
      },
      "heroAlt": "A walled settlement between steep canyon walls in Kenshi.",
      "fieldNote": "Send the intended hauler on the test run. A scout travelling light can make a difficult route look easy.",
      "sections": [
        {
          "h": "Squin for a mining outpost",
          "body": "<p><strong>Find it.</strong> From The Hub, look southwest for <a href=\"/cities/squin/\">Squin</a>, a Shek town in a narrow canyon in the Border Zone. Use the gate by the travel shop as a landmark. A player report points to the cliff on the left as you leave. Look for copper and iron there, then walk farther from town until your planned building will fit. Check the outcrop yourself before committing a crew.</p><p><strong>Test the trade route.</strong> Walk from your proposed storehouse to the outcrop, then back through the gate to the general shop. Check the sale offer for a load of ore and the cost of what you need to bring back. Repeat the walk with the return load.</p><p><strong>Pass on the site</strong> if the route leaves your miners exposed to Dust Bandits or forces a long detour around the canyon. A settlement in Shek territory can also face a demand for food. If your squad cannot afford to lose that food, use a building in town while you build up a reserve.</p>"
        },
        {
          "h": "South of Blister Hill for a farm",
          "body": "<p><strong>Find it.</strong> Look north of Bad Teeth for Blister Hill, the Holy Nation capital in Okran’s Pride. Scout south from the city along the river. The valley has fertile land and water, but you still need to check your chosen field and well sites. Look for iron nearby and verify copper separately before planning a workshop.</p><p><strong>Test the trade route.</strong> Trace a path north from the field back to the capital. Try the mechanical shop for supplies and check the bars before relying on them for food. Confirm your intended trader can reach the shops and leave again.</p><p><strong>Pass on the site</strong> if your regular hauler is a Skeleton and the Holy Nation controls the route. Patrols pose a serious threat. River Raptors can eat crops, and nearby outposts may receive Prayer Day visits. If nobody can protect the field while your trader is away, pick another site or postpone the farm.</p>"
        },
        {
          "h": "Squin or Blister Hill with three people?",
          "body": "<p>Try assigning names to the jobs below before you build. Suppose you have one fighter, one trader and one worker. You want to keep producing while the trader is away. These are sample assignments, not minimum crew sizes.</p><ul><li><strong>Squin, solo trader.</strong> Send the trader to sell copper and bring back food. The worker mines and the fighter covers the outcrop. Before you settle, decide where the next meal comes from if the trader returns to find the food stores emptied by a tribute visit.</li><li><strong>Blister Hill, solo trader.</strong> Leave the fighter beside the crop and have the worker fetch water. If the fighter has to leave the field to protect the water run, try a closer well site before giving up the valley.</li><li><strong>Either route needs an escort.</strong> Sending the fighter with the trader leaves one worker alone. Near Squin you can stop mining and bring the worker into town. South of Blister Hill, bringing everyone along leaves a growing crop exposed to River Raptors. For this crew, I would sell copper from town until someone can stay behind.</li></ul>"
        },
        {
          "h": "How much of the shift goes to hauling?",
          "body": "<p>Suppose the Squin run takes 40 in-game minutes for a round trip and the Blister Hill run takes 25. If the trader can go alone to Squin but needs an escort to Blister Hill, the longer trip costs <strong>40 worker-minutes</strong> and the shorter one costs <strong>50 worker-minutes</strong> across two travelers. The escorted trip would have to take 20 minutes to tie.</p><p>Use your own round-trip times. Multiply each by the number of people traveling the whole way and by the number of trips you actually need. Count a part-time escort only for the minutes they travel. This compares time away from home. It leaves out the value of the cargo and the risk to anyone left behind.</p><p>The maps below locate the towns. They cannot tell you where your building will fit. Use the <a href=\"/guides/best-base-locations/\">scouting checklist</a> to decide on a specific patch of ground. If ownership has changed in your save, check the current occupants before approaching.</p>"
        }
      ],
      "infobox": [
        [
          "Ore trade",
          "Outside Squin"
        ],
        [
          "Farming",
          "South of Blister Hill"
        ],
        [
          "Deal breaker",
          "An unsafe haul"
        ],
        [
          "Before building",
          "Preview the site"
        ]
      ],
      "related": [
        {
          "label": "How to Scout a Base Site",
          "href": "/guides/best-base-locations"
        },
        {
          "label": "Squin shops and longhouses",
          "href": "/cities/squin"
        }
      ],
      "sources": [
        {
          "label": "Squin area map",
          "url": "https://pindrop.gg/kenshi/towns/squin",
          "note": "PinDrop town marker and nearby settlements from 1.0.68 data."
        },
        {
          "label": "Blister Hill area map",
          "url": "https://pindrop.gg/kenshi/towns/blister-hill",
          "note": "PinDrop map of the capital and nearby farms from 1.0.68 data."
        },
        {
          "label": "Squin",
          "url": "https://kenshi.wiki/squin",
          "note": "Ore, shops, longhouses, bandits and changes in control."
        },
        {
          "label": "Squin gate landmark",
          "url": "https://steamcommunity.com/app/233860/discussions/0/7260435610015009942/?l=english",
          "note": "A player describes the travel shop gate and cliff. Recheck the nodes locally."
        },
        {
          "label": "Tribute Round",
          "url": "https://kenshi.wiki/tribute-round",
          "note": "Shek demands for food in their territory."
        },
        {
          "label": "Okran’s Pride",
          "url": "https://kenshi.wiki/okrans-pride",
          "note": "Valley, river, fertile ground and patrols."
        },
        {
          "label": "Blister Hill",
          "url": "https://kenshi.wiki/blister-hill",
          "note": "Capital, mechanical shop, bars and changes in control."
        },
        {
          "label": "River Raptor",
          "url": "https://kenshi.wiki/river-raptor",
          "note": "Crop losses in Okran’s Pride."
        },
        {
          "label": "Prayer Day",
          "url": "https://kenshi.wiki/prayer-day",
          "note": "Conditional Holy Nation visits to outposts."
        },
        {
          "label": "Encumbrance",
          "url": "https://kenshi.wiki/encumbrance",
          "note": "A heavy load can slow the return trip."
        },
        {
          "label": "Prospecting",
          "url": "https://kenshi.wiki/prospecting",
          "note": "Prospect controls and resource layers. This community page is marked as a work in progress."
        },
        {
          "label": "Guide to Building an Outpost",
          "url": "https://kenshi.wiki/guide-to-building-an-outpost",
          "note": "Placement preview, town limits and risks in Holy Nation territory."
        }
      ],
      "lastUpdated": "2026-12-18",
      "buildStatus": "Unmodded Kenshi 1.0.x on PC · 1.0.68 map data · default town control"
    },
    {
      "id": "farming-systems",
      "name": "Farming Systems",
      "summary": "Choose a crop with Prospect, budget for a small cactus farm and work out how many Chewsticks you can cook from the harvest.",
      "seo": {
        "title": "Kenshi Farming Guide | Cactus Farm Costs and Chewsticks",
        "description": "Choose a crop with Prospect, budget for a small cactus farm and work out how many Chewsticks you can cook from the harvest.",
        "keywords": [
          "Kenshi",
          "Farming Systems",
          "Cactus Farming",
          "Chewsticks",
          "Desert Cooking",
          "Riceweed",
          "Fertility"
        ]
      },
      "heroAlt": "Two travellers and an animal by a campfire overlooking a dry plain and distant cliffs.",
      "fieldNote": "Set aside the cactus for the next field before sending the rest to the stove.",
      "sections": [
        {
          "h": "What will grow here?",
          "body": "<p>Select a squad member and click <strong>Prospect</strong>. Start with Environment. For an outdoor food crop, look at cactus on Arid land, greenfruit on Green land and riceweed in Swamp conditions. A site can have more than one environment.</p><p>Compare Fertility where you want the field and Water where you want the well. A good climate can still leave you with a poor field or a long walk for water. Check the route before you unload your building supplies.</p>"
        },
        {
          "h": "Pack for a small cactus farm",
          "body": "<p>If you are starting from scratch, research <strong>Wheatstraw Farming</strong> with 2 Wheatstraw and 2 Books, then <strong>Cactus Farming</strong> with 2 Cactus and 2 Books. Building a small field takes another 10 Cactus.</p><p>That makes <strong>12 Cactus, 2 Wheatstraw and 4 Books</strong> for those two studies and the field. This assumes you already have a suitable research bench and excludes the kitchen. If both studies are done, take just the 10 Cactus for construction.</p>"
        },
        {
          "h": "Turn the harvest into food",
          "body": "<p>Keep water available while the crop grows. Send a farmer when it is ready and count what they bring in. Farming skill affects harvesting speed and yield. Raw cactus is inedible.</p><p>For Chewsticks, research Cooking for the Cooking Stove and Desert Cooking for the recipe. Each serving takes <strong>8 Cactus and 0.25 Water</strong> at the stove. The water you spent growing the crop is separate.</p>"
        },
        {
          "h": "Cook now or plant a second field?",
          "body": "<p>Suppose you have 34 Cactus in storage and 1 Water for cooking. You can make 4 servings, using 32 Cactus and all the water. You will have 2 Cactus left.</p><p>If you reserve 10 Cactus for another small field first, the remaining 24 make 3 servings. You use 0.75 Water and keep 0.25 for later. If you need that fourth serving today, delay expansion and <a href=\"/base-building/water-problems/\">check the water supply</a> before the next harvest.</p>"
        }
      ],
      "infobox": [
        [
          "Arid crop",
          "Cactus"
        ],
        [
          "Small field",
          "10 Cactus"
        ],
        [
          "Recipe",
          "Chewsticks"
        ],
        [
          "Per serving",
          "8 Cactus, 0.25 Water"
        ]
      ],
      "related": [
        {
          "label": "Trace a water shortage",
          "href": "/base-building/water-problems"
        },
        {
          "label": "Compare two outpost sites",
          "href": "/base-building/best-base-locations"
        }
      ],
      "sources": [
        {
          "label": "Farming",
          "url": "https://kenshi.wiki/farming",
          "note": "Environment overlap, fertility and the effect of skill at harvest."
        },
        {
          "label": "Kenshi.zone crop records",
          "url": "https://kenshi.zone/en/crafting",
          "note": "Crop suitability across dry, green and swamp land."
        },
        {
          "label": "Prospecting",
          "url": "https://kenshi.wiki/prospecting",
          "note": "Where to find the survey and how to read resource fields."
        },
        {
          "label": "Wheatstraw Farming",
          "url": "https://kenshi.wiki/wheatstraw-farming-tech",
          "note": "Prerequisite and materials for the first study."
        },
        {
          "label": "Cactus Farming",
          "url": "https://kenshi.wiki/cactus-farming-tech",
          "note": "Research costs and field unlocks."
        },
        {
          "label": "Cactus Farm",
          "url": "https://kenshi.wiki/cactus-farm",
          "note": "Small field cost, watering and harvest."
        },
        {
          "label": "Cactus",
          "url": "https://kenshi.wiki/cactus",
          "note": "Raw ingredient and cooking uses."
        },
        {
          "label": "Cooking Stove",
          "url": "https://kenshi.wiki/cooking-stove",
          "note": "Cooking unlock and recipe inputs."
        },
        {
          "label": "Desert Cooking",
          "url": "https://kenshi.wiki/desert-cooking-tech",
          "note": "Research that unlocks Chewsticks."
        },
        {
          "label": "Chewsticks",
          "url": "https://kenshi.wiki/chewsticks",
          "note": "Ingredient quantities per serving."
        }
      ],
      "lastUpdated": "2026-12-17",
      "buildStatus": "Unmodded Kenshi on PC · 1.0.68 research · outdoor farms and cooking"
    },
    {
      "id": "power-systems",
      "name": "Power Systems",
      "summary": "Read generation and demand, check if a powered well will fit and choose between a generator, battery output and extra storage.",
      "seo": {
        "title": "Kenshi Power Guide | Wind, Generators and Battery Banks",
        "description": "Read generation and demand, check if a powered well will fit and choose between a generator, battery output and extra storage.",
        "keywords": [
          "Kenshi",
          "Power Systems",
          "Battery Bank",
          "Battery Capacity",
          "Battery Power",
          "Wind Generator",
          "Small Generator"
        ]
      },
      "heroAlt": "A character beside shelves, storage barrels and a lit worktable in a dark room.",
      "fieldNote": "Take a second power reading when the wind drops. That is the reading to use before you automate a well.",
      "sections": [
        {
          "h": "Read both pairs of numbers",
          "body": "<p>The <strong>Power</strong> display shows generation first and demand second. Subtract demand from generation to see how much you have to spare right now. A negative result tells you how much the generators alone fall short.</p><p><strong>Battery charge</strong> shows current charge and maximum charge. Check it again while the same machines are working. If charge keeps falling, the base is spending stored energy.</p>"
        },
        {
          "h": "Will the new well fit?",
          "body": "<p>Suppose a base with a manual well shows <strong>18 generated and 12 required</strong>. That leaves 6 spare. Well II replaces the manual job with a demand of 8. With everything else unchanged, demand rises to 20 and generation falls short by 2.</p><p>Choosing Well III instead adds 10 to the original 12. You would need 22 and have a gap of 4. If you already run Well II, upgrading to III adds only 2 more. <a href=\"/base-building/water-problems/\">Check the hauling jobs</a> first if your existing well is full.</p>"
        },
        {
          "h": "Wind or fuel for the shortfall?",
          "body": "<p>Select a Wind Generator or check Wind Speed through Prospect. Weather changes the output, so compare the reading on a windy day with one during a lull. If generation regularly drops below demand, keep the manual well while you test a backup.</p><p>A Small Generator runs on Fuel. Before relying on it, check what you can buy from construction shops or produce at a Biofuel Distillery. A fueled generator can cover a gap when the wind dies down. Check the new power reading with the equipment in use.</p>"
        },
        {
          "h": "Which battery research helps?",
          "body": "<p>Research <strong>Batteries</strong> to build a Battery Bank. It stores excess power for later. If it never gains charge, look for a period with spare generation before adding more banks.</p><p>If the bank fills and then runs dry too soon, look at <strong>Battery Capacity</strong>. Its first upgrade adds 60 capacity per bank. If the bank still has charge but cannot deliver enough at once, check <strong>Battery Power</strong>. Its first upgrade adds 10 to output per bank. Neither upgrade generates electricity.</p>"
        }
      ],
      "infobox": [
        [
          "Power",
          "Generated / required"
        ],
        [
          "Charge",
          "Current / maximum"
        ],
        [
          "More stored",
          "Battery Capacity"
        ],
        [
          "More at once",
          "Battery Power"
        ]
      ],
      "related": [
        {
          "label": "Trace a water shortage",
          "href": "/base-building/water-problems"
        },
        {
          "label": "Compare two outpost sites",
          "href": "/base-building/best-base-locations"
        }
      ],
      "sources": [
        {
          "label": "Power",
          "url": "https://kenshi.wiki/power",
          "note": "Order of the generation, demand and charge readings."
        },
        {
          "label": "Well",
          "url": "https://kenshi.wiki/well",
          "note": "Workers, electricity and water delivery jobs by tier."
        },
        {
          "label": "Kenshi.zone building records",
          "url": "https://kenshi.zone/en/buildings",
          "note": "Independent table of workers and power use for wells and rain collectors."
        },
        {
          "label": "Wind Generator",
          "url": "https://kenshi.wiki/wind-generator",
          "note": "Current wind and weather-dependent generation."
        },
        {
          "label": "Small Generator",
          "url": "https://kenshi.wiki/small-generator",
          "note": "Fuel use, shop availability and biofuel production."
        },
        {
          "label": "Batteries",
          "url": "https://kenshi.wiki/batteries-tech",
          "note": "Bank unlock and surplus storage."
        },
        {
          "label": "Battery Capacity",
          "url": "https://kenshi.wiki/battery-capacity-tech",
          "note": "First storage increase per bank."
        },
        {
          "label": "Battery Power",
          "url": "https://kenshi.wiki/battery-power-tech",
          "note": "First output increase per bank."
        }
      ],
      "lastUpdated": "2026-12-17",
      "buildStatus": "Unmodded Kenshi on PC · 1.0.68 research · outpost generation and storage"
    },
    {
      "id": "automated-production",
      "name": "Automated Production",
      "summary": "Use the workforce calculator to size your Iron Plate hauling crew, check storage space and spot a production bottleneck before upgrading the refinery.",
      "intro": "If your Iron Refinery III is idle, look inside it first. An empty input calls for an ore delivery. A pile of finished plates calls for a hauler with somewhere to put them.",
      "sections": [
        {
          "h": "Iron Plate production and workforce calculator",
          "body": "<p id=\"plate-planner\">Before assigning another hauler, check whether the box can take the extra plates. Use the same shift length for both tests. Count finished plates with ore supplied and output cleared, then measure how many plates one hauler can deliver with a stockpile ready. Include the return walks. Count only open spaces in the destination boxes.</p><div id=\"plate-controls\" hidden><div class=\"plate-inputs\"><label>Target plates<input type=\"number\" required min=\"1\" max=\"100000\" step=\"1\" value=\"12\"></label><label>Plates produced per shift<input type=\"number\" required min=\"0\" max=\"100000\" step=\"1\" value=\"16\"></label><label>Plates per hauler per shift<input type=\"number\" required min=\"1\" max=\"100000\" step=\"1\" value=\"5\"></label><label>Available plate haulers<input type=\"number\" required min=\"0\" max=\"100000\" step=\"1\" value=\"2\"></label><label>Free plate spaces<input type=\"number\" required min=\"0\" max=\"100000\" step=\"1\" value=\"4\"></label></div><div role=\"status\" aria-atomic=\"true\"><strong></strong><p></p><ul></ul></div><button type=\"button\">Reset example</button></div><p>Multiply plates per hauler by available haulers. The smallest of production, hauling capacity and free space caps deliveries. Divide the target by one hauler’s capacity and round up for the crew size. Exclude miners, ore runners and refinery operators from that crew.</p><p>Example with hypothetical rates for one shift. A line makes 16 plates and two haulers can move 5 each, but only 4 spaces are open. A third hauler alone still leaves you at 4. Free 8 more spaces and the original pair can deliver 10. Now a third hauler can get you to the target of 12.</p><p>This is an upper bound. It assumes equal haulers, steady production, no starting backlog, no other traffic and no lost time waiting for plates. If a hauler moves nothing, check the job and route before measuring again.</p>"
        },
        {
          "h": "Set up a short iron route",
          "body": "<p>Mine Raw Iron at an iron resource node. If you want an ore reserve, use Storage: Ore. The powered Iron Refinery turns Raw Iron into Iron Plates. Give the finished plates their own destination, Storage: Iron Plates.</p><p>Start with ore on hand and an empty output box. Check the refinery has power. Iron Refinery II lists one operator. III and IV list zero, but the ore still needs loading. For a first test, leave a character nearby to deliver ore and watch what happens to the first finished plate.</p>"
        },
        {
          "h": "Put hauling ahead of mining",
          "body": "<ol><li>Select the worker and enable Jobs. Hold Shift and right-click the plate storage to add an auto-haul order. Check that the destination is the plate box.</li><li>Use Shift and right-click on the iron node to add mining. Drag the plate haul above mining in this worker’s list.</li><li>Watch for the next available plate. Auto-haul can collect from the producing building. With nothing to deliver, the worker can move on to mining and usually returns to the higher job when it becomes possible.</li></ol><p>This order prioritizes clearing finished plates. It does not cover every job in the chain. Keep the ore delivery covered separately. Medic or turret duties can interrupt production, and workers far from the outpost may ignore these jobs.</p>"
        },
        {
          "h": "Is a faster machine worth it?",
          "body": "<p>Suppose the plate box holds 46 of its 50 plates and you want room for the next 12. Only 4 spaces remain. Move at least 8 plates out first. The box then has 38 plates, leaving exactly 12 spaces.</p><p>If you see finished plates at the machine and a full box, expanding production cannot give that box more space. If the box has space and the refinery has no ore, follow the delivery route instead. Consider a faster machine only after you have seen inputs arrive and finished plates leave.</p>"
        }
      ],
      "tip": "A refinery listing zero operators still needs someone to bring Raw Iron. Watch a complete delivery before sending the crew away.",
      "infobox": [
        [
          "Input",
          "Raw Iron"
        ],
        [
          "Output",
          "Iron Plates"
        ],
        [
          "Plate storage",
          "50 per box"
        ],
        [
          "Refinery II",
          "1 operator"
        ],
        [
          "Refinery III and IV",
          "0 operators plus hauling"
        ]
      ],
      "related": [
        {
          "href": "/base-building/power-systems",
          "label": "Power systems"
        },
        {
          "href": "/contact",
          "label": "Report a correction"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/jobs",
          "label": "Jobs",
          "note": "Shift orders, priorities, hauling and exceptions."
        },
        {
          "url": "https://kenshi.wiki/iron-ore",
          "label": "Raw Iron",
          "note": "Mining nodes, ore storage and refinery inputs."
        },
        {
          "url": "https://kenshi.wiki/iron-refinery",
          "label": "Iron Refinery",
          "note": "Power, operators and ore delivery."
        },
        {
          "url": "https://kenshi.wiki/storage-iron-plates",
          "label": "Storage: Iron Plates",
          "note": "Accepted item and box capacity."
        }
      ],
      "fieldNote": "Check the input, the output and the destination separately.",
      "heroAlt": "Illustration for an outpost production guide.",
      "lastUpdated": "2026-12-18",
      "buildStatus": "Unmodded Kenshi on PC, default mouse controls and standard storage. The example assumes one plate box and no other deliveries or withdrawals."
    },
    {
      "id": "raid-defense",
      "name": "Raid Defense",
      "summary": "Check the Factions timer, recognize a Dust Bandit demand and prepare for a Black Dragon Ninja raid. Work out what a repeat payment would cost.",
      "seo": {
        "title": "Kenshi Raid Defense | Bandit Demands and Black Dragon Ninjas",
        "description": "Check the Factions timer, recognize a Dust Bandit demand and prepare for a Black Dragon Ninja raid. Work out what a repeat payment would cost.",
        "keywords": [
          "Kenshi",
          "Raid Defense",
          "Bandit Demands",
          "Bandit Raid",
          "Dust Bandits",
          "Black Dragon Ninjas",
          "Factions window"
        ]
      },
      "heroAlt": "A gated entrance and round tower guard a walled settlement between canyon cliffs.",
      "fieldNote": "Before you send your strongest fighters on a trading trip, check the Events list and count who will be home.",
      "sections": [
        {
          "h": "Start with the name beside the timer",
          "body": "<p>Open <strong>Factions</strong> and check Events on the right. Several visits can appear together. Read the faction and event name beside each timer. A bodyguard contract can appear here too, counting down the time left on the job.</p><p>For the two bandit events below, the location of your outpost matters. The town raid settings control frequency and size separately. A growing pile of Cats does not make the game send a larger squad.</p>"
        },
        {
          "h": "Bandit Demands gives you a choice",
          "body": "<p>The Dust Bandits can send this event if you settle near their territory. When their leader calls for someone to speak to, check your balance. The demand is <strong>2,000 Cats</strong>. Refusing or ignoring the leader can bring an attack. Paying can lead to another demand.</p><p>Suppose you have 5,200 Cats and want to keep 1,500 for supplies. One payment leaves 3,200. A second at the same price leaves 1,200, which is 300 short of your reserve. If you pay today, decide how to cover that gap before the next visit.</p>"
        },
        {
          "h": "Bandit Raid calls for a different response",
          "body": "<p>The Black Dragon Ninjas can send <strong>Bandit Raid</strong> to an outpost near the Tower of Ninjas. Capturing or killing Dimak prevents this event from triggering. If the raiders are already at your gate, expect an attack after the leader’s speech. Keep the 2,000 Cats out of this calculation.</p><p>Bring workers inside while the entrance is clear. Close the gate and check whether your <a href=\"/base-building/turret-meta/\">turret operators</a> can reach their posts. Pick a place for the rest of the squad to regroup if the gate breaks. Keep the route out of the gunners’ line of fire.</p>"
        },
        {
          "h": "Check the outpost before resuming work",
          "body": "<p>If you withdrew, send a scout to check the entrance and buildings before bringing workers back. Black Dragon raiders have been reported lingering inside after a victory. Look for them even if the gate is quiet.</p><p>If attackers got in while the gate was intact, <a href=\"/base-building/wall-design/\">test the perimeter</a> before spending more on the gate. Reopen Events to check for follow-up visits.</p>"
        }
      ],
      "infobox": [
        [
          "Check first",
          "Factions → Events"
        ],
        [
          "Bandit Demands",
          "Dust Bandits"
        ],
        [
          "Demand",
          "2,000 Cats"
        ],
        [
          "Bandit Raid",
          "Black Dragon Ninjas"
        ]
      ],
      "related": [
        {
          "label": "Check the gate and ramps",
          "href": "/base-building/wall-design"
        },
        {
          "label": "Choose a turret and operator",
          "href": "/base-building/turret-meta"
        },
        {
          "label": "Compare outpost locations",
          "href": "/base-building/best-base-locations"
        }
      ],
      "sources": [
        {
          "label": "Events",
          "url": "https://kenshi.wiki/events",
          "note": "Faction timers, bodyguard contracts, follow-ups and raid settings."
        },
        {
          "label": "Bandit Demands",
          "url": "https://kenshi.wiki/bandit-demands",
          "note": "Demand amount, refusal, ignoring the leader and repeat visits."
        },
        {
          "label": "Dust Bandits",
          "url": "https://kenshi.wiki/dust-bandits",
          "note": "The war leader and the recurring payment choice."
        },
        {
          "label": "Bandit Raid",
          "url": "https://kenshi.wiki/bandit-raid",
          "note": "Tower of Ninjas, Dimak, gate attacks and reports of raiders remaining."
        },
        {
          "label": "Black Dragon Ninjas",
          "url": "https://kenshi.wiki/black-dragon-ninjas",
          "note": "Leadership and territory."
        },
        {
          "label": "Defensive Walls",
          "url": "https://kenshi.wiki/defensive-walls",
          "note": "Checking the enclosure for gaps."
        },
        {
          "label": "Ramps",
          "url": "https://kenshi.wiki/ramps",
          "note": "Wall access for turret crews."
        },
        {
          "label": "Precision Shooting",
          "url": "https://kenshi.wiki/precision-shooting",
          "note": "Friendly fire risks in poor conditions."
        }
      ],
      "lastUpdated": "2026-12-17",
      "buildStatus": "Unmodded Kenshi on PC · 1.0.68 reference · outpost events and two bandit factions"
    },
    {
      "id": "wall-design",
      "name": "Wall Design",
      "summary": "Plan a tier II gate, wall and ramp in Kenshi. Count materials, check the blue arrows and test the enclosure for gaps before placing turrets.",
      "seo": {
        "title": "Kenshi Wall Design | Defensive Gate II, Ramps and Gap Tests",
        "description": "Plan a tier II gate, wall and ramp in Kenshi. Count materials, check the blue arrows and test the enclosure for gaps before placing turrets.",
        "keywords": [
          "Kenshi",
          "Wall Design",
          "Defensive Gate II",
          "Defensive Wall II",
          "Makeshift Walls",
          "Ramp",
          "Building Materials"
        ]
      },
      "heroAlt": "Two travellers and an animal at a campfire overlooking open ground and steep cliffs.",
      "fieldNote": "Try walking from the workshop to each planned turret. A walkway only helps if the operator can reach it.",
      "sections": [
        {
          "h": "Choose the stretch of wall you need first",
          "body": "<p>If your plan needs a walkway for turret crews, start with the entrance and work out where the ramp can fit on the inside. <strong>Defensive Wall II</strong> supports both walking and turret placement.</p><p>Research Makeshift Walls for 2 Books, then Defensive Walls at tech level 2 for 6 Books. That is <strong>8 Books</strong> for the two studies if you have neither. The second unlocks the tier II wall, gate and ramp. The actual <a href=\"/base-building/turret-meta/\">mounted weapons</a> require separate research.</p>"
        },
        {
          "h": "Count pieces before hauling materials",
          "body": "<p>For new tier II construction, count 2 Building Materials per wall section, 10 for a gate and 1 for a ramp. Count the sections in the planned wall, since a long stretch can contain several pieces.</p><p>For example, six sections cost 12 Building Materials. Add one gate and one ramp for <strong>23 Building Materials</strong>. If your crew brought 20, send for 3 more. A second ramp brings this example to 24. This covers the entrance you sketched, leaving the rest of the perimeter to count separately.</p>"
        },
        {
          "h": "Check the arrows and the view from above",
          "body": "<p>Select the wall, click to start and drag out a section. Click to fix a bend and right-click to stop. The blue arrows on the wall and gate should face <strong>outward</strong>. To continue an existing run, start at its endpoint.</p><p>Try setting the gate back from the two flanking sections, forming a shallow V. From each planned turret position, check whether the operator could see the ground immediately outside the gate. Keep bulky buildings away from that view.</p>"
        },
        {
          "h": "Run two movement checks",
          "body": "<p><strong>Gate open.</strong> Send a worker through the entrance. Then send them up the ramp and along each wall section you plan to use. If they stop short, inspect the ramp connection and any bends before placing a weapon.</p><p><strong>Gates closed.</strong> Order a character inside to move outside. If they find a way out while the gates stay shut, follow their route to the gap. Repeat from another side. Even if nobody gets out, inspect joins against rocks and cliffs. Terrain can conceal a gap that a single test misses.</p>"
        }
      ],
      "infobox": [
        [
          "Wall II",
          "2 materials per section"
        ],
        [
          "Gate II",
          "10 materials"
        ],
        [
          "Ramp II",
          "1 material"
        ],
        [
          "Arrows",
          "Face outward"
        ]
      ],
      "related": [
        {
          "label": "Choose a turret and operator",
          "href": "/base-building/turret-meta"
        },
        {
          "label": "Identify the incoming raid",
          "href": "/base-building/raid-defense"
        },
        {
          "label": "Compare outpost locations",
          "href": "/base-building/best-base-locations"
        }
      ],
      "sources": [
        {
          "label": "Makeshift Walls",
          "url": "https://kenshi.wiki/makeshift-walls-tech",
          "note": "Two Books and the path to Defensive Walls."
        },
        {
          "label": "Defensive Walls research",
          "url": "https://kenshi.wiki/defensive-walls-tech",
          "note": "Level, Books and unlocks. This entry is marked 0.98.36."
        },
        {
          "label": "Defensive Walls",
          "url": "https://kenshi.wiki/defensive-walls",
          "note": "Placement controls, tier II access and testing for gaps."
        },
        {
          "label": "Defensive Gates",
          "url": "https://kenshi.wiki/defensive-gates",
          "note": "Arrow direction and tier II gate cost."
        },
        {
          "label": "Ramps",
          "url": "https://kenshi.wiki/ramps",
          "note": "Wall access for turret crews."
        },
        {
          "label": "Kenshi.zone · Buildings",
          "url": "https://kenshi.zone/en/buildings",
          "note": "Construction costs for individual sections, gates and ramps."
        },
        {
          "label": "Mounted Crossbows research",
          "url": "https://kenshi.wiki/mounted-crossbows-tech",
          "note": "Separate technology for the first mounted weapon."
        },
        {
          "label": "Kenshi.zone · Base Building",
          "url": "https://kenshi.zone/en/base-building",
          "note": "Gate layouts, firing angles and turret power ratings."
        }
      ],
      "lastUpdated": "2026-12-17",
      "buildStatus": "Unmodded Kenshi on PC · 1.0.68 reference · new tier II construction"
    },
    {
      "id": "turret-meta",
      "name": "Turret Meta",
      "summary": "Choose a Mounted Crossbow or a Harpoon Turret, compare two research paths and see whether a pair of weapons fits your power budget.",
      "seo": {
        "title": "Kenshi Turrets | Mounted Crossbow or Harpoon Turret?",
        "description": "Choose a Mounted Crossbow or a Harpoon Turret, compare two research paths and see whether a pair of weapons fits your power budget.",
        "keywords": [
          "Kenshi",
          "Turret Meta",
          "Mounted Crossbow",
          "Harpoon Turret",
          "Precision Shooting",
          "Turrets skill",
          "Ancient Science Book"
        ]
      },
      "heroAlt": "A character beside shelves, supply barrels and a lit table in a dark room.",
      "fieldNote": "Before buying parts for another turret, watch the operator walk to the first one and check the view down to the gate.",
      "sections": [
        {
          "h": "Start with the power you can spare",
          "body": "<p>An ordinary <strong>Mounted Crossbow</strong> uses no power. It costs 6 Iron Plates to build. If your wind supply is unreliable, this is a useful first post to keep at the gate.</p><p>The first <strong>Harpoon Turret</strong> draws 3 power and takes 7 Iron Plates, 3 Copper and 3 Steel Bars. Use these figures for the basic models without lights. Check the specific building record before ordering a different version.</p>"
        },
        {
          "h": "Spend one Ancient Science Book",
          "body": "<p>At tech level 2, research Mounted Crossbows for 4 Books. Once you reach tech level 3, that research opens two choices. Mounted Crossbows II and Prototype Harpoon Turrets each cost one Ancient Science Book.</p><p>If you have just one, consider the <strong>Mounted Crossbow mkII</strong> for a longer reach than the original while keeping the unlit weapon off the power grid. Pick Prototype Harpoon Turrets if you can cover the electrical load and want the basic harpoon model.</p>"
        },
        {
          "h": "Compare two posts at the same gate",
          "body": "<p>Suppose your <a href=\"/base-building/power-systems/\">power display</a> shows 5 spare after the usual machinery is running. Two basic Harpoon Turrets call for 6, putting you 1 short. Together they need 14 Iron Plates, 6 Copper and 6 Steel Bars.</p><p>Pair one basic Harpoon Turret with one original Mounted Crossbow instead. The pair takes 13 Iron Plates, 3 Copper and 3 Steel Bars. You use 3 power and keep 2 spare at that reading. Check again when wind generation drops.</p>"
        },
        {
          "h": "Check the crew and the shot",
          "body": "<p>Send the intended operator up the <a href=\"/base-building/wall-design/\">wall ramp</a>. Check the angle to the gate and look for buildings blocking the view. Firing from above can improve range and damage. A post that looks down on the road may still miss the ground right against the gate.</p><p>The Turrets skill affects aim and reload speed. Precision Shooting helps avoid hitting allies, but darkness and duststorms can make that harder. Give melee fighters a waiting spot clear of the shot and check where they will move if the gate breaks.</p>"
        }
      ],
      "infobox": [
        [
          "Mounted Crossbow",
          "0 power"
        ],
        [
          "Harpoon Turret",
          "3 power"
        ],
        [
          "Aim and reload",
          "Turrets"
        ],
        [
          "Friendly fire",
          "Precision Shooting"
        ]
      ],
      "related": [
        {
          "label": "Check the gate and ramps",
          "href": "/base-building/wall-design"
        },
        {
          "label": "Read the outpost power display",
          "href": "/base-building/power-systems"
        },
        {
          "label": "Identify the incoming raid",
          "href": "/base-building/raid-defense"
        }
      ],
      "sources": [
        {
          "label": "Mounted Crossbows",
          "url": "https://kenshi.wiki/mounted-crossbows-tech",
          "note": "Research costs and prerequisites for the two crossbows."
        },
        {
          "label": "Harpoon Turrets research",
          "url": "https://kenshi.wiki/harpoon-turrets-tech",
          "note": "Prototype research requirements. Power figures come from the building records."
        },
        {
          "label": "Mounted Crossbow",
          "url": "https://kenshi.wiki/mounted-crossbow",
          "note": "Basic costs, power, range and height effects."
        },
        {
          "label": "Mounted Crossbow mkII",
          "url": "https://kenshi.wiki/mounted-crossbow-mkii",
          "note": "Range comparison for the unlit model."
        },
        {
          "label": "Harpoon Turret",
          "url": "https://kenshi.wiki/harpoon-turret",
          "note": "Construction materials, power draw and height effects."
        },
        {
          "label": "Kenshi.zone · Base Building",
          "url": "https://kenshi.zone/en/base-building",
          "note": "Gate layouts, firing angles and turret power ratings."
        },
        {
          "label": "Turrets skill",
          "url": "https://kenshi.wiki/turrets",
          "note": "Accuracy, reload speed and friendly fire."
        },
        {
          "label": "Precision Shooting",
          "url": "https://kenshi.wiki/precision-shooting",
          "note": "Friendly fire risks in poor conditions."
        },
        {
          "label": "Ramps",
          "url": "https://kenshi.wiki/ramps",
          "note": "Wall access for turret crews."
        },
        {
          "label": "Power",
          "url": "https://kenshi.wiki/power",
          "note": "Generation and demand on the power display."
        },
        {
          "label": "Wind Generator",
          "url": "https://kenshi.wiki/wind-generator",
          "note": "Weather changes output."
        }
      ],
      "lastUpdated": "2026-12-17",
      "buildStatus": "Unmodded Kenshi on PC · 1.0.68 reference · basic unlit weapons and research choices"
    },
    {
      "id": "water-problems",
      "name": "Water Problems",
      "summary": "Find out why a farm is dry. Check well staffing, power, hauling jobs and rain collection before building another tank.",
      "seo": {
        "title": "Kenshi Water Guide | Wells, Rain Collectors and Dry Farms",
        "description": "Find out why a farm is dry. Check well staffing, power, hauling jobs and rain collection before building another tank.",
        "keywords": [
          "Kenshi",
          "Water Problems",
          "Well II",
          "Well III",
          "Rain Collector",
          "Water Tank",
          "Auto-Haul"
        ]
      },
      "heroAlt": "A character on a ridge with the world map open and the Prospect button at lower right.",
      "fieldNote": "Check the well and the field on the same trip. Water sitting at the well points you toward a delivery problem.",
      "sections": [
        {
          "h": "Who needs water?",
          "body": "<p>In unmodded Kenshi, squad members have no thirst requirement. Water goes into crops and recipes. If the squad is hungry and the tank is full, check what is ready to harvest or cook.</p><p>For a new outpost, select a character and click <strong>Prospect</strong>. Choose Water to compare well sites. Switch to Fertility for the field, then walk between them. A long haul can tie up the person you need for harvesting.</p>"
        },
        {
          "h": "If the well stays empty",
          "body": "<p>The basic <strong>Well</strong> takes one worker and uses no power. Check that the operator is there and the job is enabled. For a quick test, assign someone who has no competing work and watch for water to appear.</p><p><strong>Well II</strong> and <strong>Well III</strong> pump without an operator. They need 8 and 10 power respectively. Check the relevant Wells research and <a href=\"/base-building/power-systems/\">compare demand with generation</a> before upgrading. A powered pump still leaves you with water to deliver.</p>"
        },
        {
          "h": "If the well is full but the field is dry",
          "body": "<p>Try delivering water to the field once by hand. If that works, select the worker, enable Jobs and check the order of the tasks. Hold Shift and right-click a task to assign it as a job. Drag the farm task above routine work that keeps interrupting it.</p><p>If you use a Water Tank, follow the worker after they collect the water. An Auto-Haul job can put it in storage. Check the next trip from storage to the field before adding a second well.</p>"
        },
        {
          "h": "When will another tank help?",
          "body": "<p>A <strong>Rain Collector</strong> can supplement a well in wet weather without power or a worker. Research Wells II and then Rain Collector. Acid rain cannot supply it. A Water Tank holds up to 100 Water, but adding storage only helps if you can fill it.</p><p>Try a stock check over one shift. Suppose you start with 18 Water, collect 7 and use 12. That leaves 13. Another identical shift leaves 8. You need 5 more per shift to break even at that pace. Count the same stores each time so a transfer between them never looks like new supply.</p>"
        }
      ],
      "infobox": [
        [
          "Manual Well",
          "1 worker, 0 power"
        ],
        [
          "Well II",
          "8 power"
        ],
        [
          "Well III",
          "10 power"
        ],
        [
          "Water Tank",
          "100 Water"
        ]
      ],
      "related": [
        {
          "label": "Check your spare power",
          "href": "/base-building/power-systems"
        },
        {
          "label": "Budget for a first cactus farm",
          "href": "/base-building/farming-systems"
        },
        {
          "label": "Compare two outpost sites",
          "href": "/base-building/best-base-locations"
        }
      ],
      "sources": [
        {
          "label": "Water",
          "url": "https://kenshi.wiki/water",
          "note": "Production uses and the absence of a thirst requirement."
        },
        {
          "label": "Prospecting",
          "url": "https://kenshi.wiki/prospecting",
          "note": "Where to find the survey and how to read resource fields."
        },
        {
          "label": "Well",
          "url": "https://kenshi.wiki/well",
          "note": "Workers, electricity and water delivery jobs by tier."
        },
        {
          "label": "Kenshi.zone building records",
          "url": "https://kenshi.zone/en/buildings",
          "note": "Independent table of workers and power use for wells and rain collectors."
        },
        {
          "label": "Wells",
          "url": "https://kenshi.wiki/wells-tech",
          "note": "Research path for powered wells and rain collection."
        },
        {
          "label": "Jobs",
          "url": "https://kenshi.wiki/jobs",
          "note": "Persistent work, task order and hauling to storage."
        },
        {
          "label": "Rain Collector research",
          "url": "https://kenshi.wiki/rain-collector-tech",
          "note": "Wells II prerequisite and weather dependence."
        },
        {
          "label": "Rain Collector",
          "url": "https://kenshi.wiki/rain-collector",
          "note": "Staffing, power and acid rain exclusion."
        },
        {
          "label": "Water Tank",
          "url": "https://kenshi.wiki/water-tank",
          "note": "Capacity and storage function."
        }
      ],
      "lastUpdated": "2026-12-17",
      "buildStatus": "Unmodded Kenshi on PC · 1.0.68 research · wells, rain and farm supply"
    },
    {
      "name": "Multi-Base Strategy",
      "id": "multi-base-strategy",
      "headline": "Multi-Base Strategy for two staffed outposts",
      "seo": {
        "title": "Multi-Base Strategy for two staffed outposts | Kenshi Wiki",
        "description": "Decide whether you can spare a second outpost crew in Kenshi. Check scheduled visits, staff the return trip and see what changes when one site empties."
      },
      "omitHero": true,
      "articleReferences": true,
      "intro": "Before moving anyone, list the jobs that must continue at home while the new crew travels. Count the people carrying supplies separately from the people staying at either outpost.",
      "summary": "Open the Factions window and check scheduled visits before departure. The event list can show several visits. The same faction runs only one of its scheduled events at a time.",
      "infobox": [
        [
          "Planning example",
          "Two outposts"
        ],
        [
          "Check before leaving",
          "Faction events"
        ],
        [
          "Reserve",
          "One relief worker"
        ]
      ],
      "sections": [
        {
          "h": "Can the crew get back?",
          "body": "<p>Suppose twelve people are available. Six keep the first outpost running, three work at the second and two carry supplies between them. That leaves one relief worker. If you send that worker to escort the carriers, nobody is free to cover an injury back home.</p>"
        },
        {
          "h": "Test the move before building",
          "body": "<p>Keep the proposed crew off its usual jobs for one delivery cycle. Watch the work that stops at home. If the relief worker has to cover both the kitchen and the gate at the same time, postpone the second site or reduce its staffing plan.</p>"
        },
        {
          "h": "When the second site empties",
          "body": "<p>The event rules distinguish an empty outpost from an occupied one. An already scheduled visit can wait or move to another base before it is eventually cancelled if it cannot proceed. Check the event list again when the crew leaves. Avoid assuming that an empty site makes the other one safe.</p>"
        },
        {
          "h": "Which job can you drop?",
          "body": "<p>If you need two relief workers in the twelve-person example, move one of the three permanent jobs at the second site back to the main base. That leaves six at home, two at the new site, two travelling and two available. Try the smaller plan before committing to a regular supply run.</p>"
        }
      ],
      "fieldNote": "Count each person once. A hauler halfway between settlements cannot also stand at either gate.",
      "related": [
        {
          "href": "/base-building/best-base-locations",
          "label": "Choose a second location"
        },
        {
          "href": "/base-building/raid-defense",
          "label": "Check the first outpost’s defences"
        },
        {
          "href": "/guides/endgame-city-building",
          "label": "Budget for work at the main base"
        }
      ],
      "sources": [
        {
          "url": "https://kenshi.wiki/events",
          "label": "Events",
          "note": "Factions window and the scheduling, occupancy and retargeting rules for faction visits."
        }
      ],
      "lastUpdated": "2026-12-24",
      "buildStatus": "Unmodded Kenshi on PC. The headcounts are planning examples. Scheduled faction visits and encounters with roaming groups are separate risks."
    }
  ]
});
})();
