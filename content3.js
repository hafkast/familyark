RG.modules.push(
{
  id: "water", track: "cap", icon: "💧", minutes: 16,
  title: "Water: Store, Source, Treat",
  summary: "How much you need, how to store it safely, how to find more, and how to make questionable water safe to drink.",
  concept: "Water is the first hard limit on how long you can stay put. Build it in three layers: storage, a second source, and treatment.",
  sections: [
    { h: "How much water", body: [
      "The standard planning figure from government guidance is **one gallon per person per day** (about 3.8 liters) for drinking and basic hygiene. Increase it for hot weather, pregnancy, illness, and strenuous work. Pets also need water, about a gallon per day for a large pet is a common planning figure.",
      "Planning examples: a family of four needs about **12 gallons for 3 days**, **56 gallons for 14 days**, and over **360 gallons for 90 days** at this rate. Most households reach the 14-day tier by combining storage with a second source and treatment, instead of storing all of it.",
      { tip: "One gallon a day is a survival figure. It covers drinking, minimal cooking, and sparse hygiene. It does not cover laundry, showers, or flushing. Sanitation is covered in its own module and can use non-drinking water." }
    ]},
    { h: "Layer 1: Storage", body: [
      { ul: [
        "**Commercial bottled water** is the simplest option. Store in a cool, dark place and follow the date on the label.",
        "**Food-grade containers** designed for water storage (blue barrels, stackable jugs) are good for larger volumes. Sanitize new containers and fill with clean tap water from a safe source.",
        "**Avoid** containers that held non-food items, and avoid milk jugs, which are hard to clean and break down.",
        "Label with the **fill date** and rotate according to the container maker's guidance (often every six to twelve months for tap water you fill yourself).",
        "**Hidden reserves:** a water heater tank holds dozens of gallons and can be drained from the tap at its base if you know how and shut off the supply first. Freezer ice and unopened bathtub fills (using a cleaned tub or liner before a predicted event) can help in short outages."
      ]},
      { warn: "Store water away from gasoline, solvents, and pesticides, because vapors can penetrate some plastics. Keep it out of direct sunlight, and prevent freezing from splitting rigid containers by leaving a little headroom." }
    ]},
    { h: "Layer 2: A second source", body: [
      "Storage runs out, so know where else water exists near you: a creek, a pond, a neighbor's well or rain barrel, a lake, a community water point, and **rainwater collection** from a clean roof (check local rules; collection is restricted in some areas). All natural or collected water should be treated before drinking.",
      "Know **how to reach those sources on foot** and what you would carry water in. A pair of collapsible containers weighs almost nothing and extends your range."
    ]},
    { h: "Layer 3: Treatment", body: [
      "Unsafe water can carry bacteria, viruses, and parasites. The CDC describes these main methods for making water safe in an emergency:",
      { ol: [
        "**Boiling is the best method.** If water is cloudy, let it settle or filter it through a clean cloth or coffee filter first. Bring it to a **rolling boil for 1 minute**; at elevations **above 5,000 feet, boil for 3 minutes** (the safer line; some agencies use 6,500 feet, and the safer number costs you nothing). Let it cool and store it in clean, covered containers.",
        "**Disinfecting with household bleach** if you can't boil. Use **regular, unscented** liquid bleach with 5% to 9% sodium hypochlorite and check the label. For planning, use **16 drops (1/4 teaspoon) per gallon**, the higher dose, for clear water. If the water is cloudy, **strain or settle it first**, then treat it. If the bleach label or your water provider gives a different dose, follow them. Mix well and **wait at least 30 minutes** before drinking.",
        "**Filtering**: choose a filter rated to remove **parasites**, and follow the manufacturer's instructions. Most portable filters do **not** remove viruses, so pair a filter with boiling or a disinfectant when viruses are a concern, such as after floods or when sewage may be involved.",
        "**Commercial purification tablets or drops**, used according to their labels, are light and good for go-bags."
      ]},
      { warn: "Boiling, bleach, and typical filters do **not** remove chemical contamination or toxins. If authorities say water is chemically contaminated, or you smell fuel or see an oily sheen, do not drink it. Find an alternate source." },
      { deeper: { h: "Go deeper: boil-water advisories and floods", body: [
        "During a boil-water advisory, use bottled or boiled water for drinking, cooking, making ice, brushing teeth, and washing food. After a flood, assume private wells are contaminated until tested and disinfected, and discard food that touched floodwater. Water that has been standing in warm cars or in the sun in open containers can grow germs quickly, so treat before use.",
        "Always verify current treatment guidance with the CDC, EPA, or your local health department: recommendations can be updated."
      ]}}
    ]},
    { h: "Using water wisely when it's scarce", body: [
      { ul: [
        "**Drink first:** don't ration drinking water below need. Cut hygiene and cleaning first.",
        "**Use a wash basin:** a small amount of water with a drop of soap gives you handwashing; reuse greywater for flushing where practical.",
        "**Eat foods that need little or no water to prepare** and avoid very salty foods that raise thirst.",
        "**Stay cool** and limit exertion in hot weather to reduce sweating losses."
      ]}
    ]}
  ],
  challenge: "Calculate your household's water autonomy right now: gallons stored divided by people (and pets) per day. Then name your second source and your treatment method, and where each is located. If any layer is missing, that's your first project.",
  takeaways: ["Plan about 1 gallon per person per day; more in heat or illness.", "Three layers: storage, a second source, and treatment.", "Boil 1 minute (3 above 5,000 ft) or use unscented bleach at 16 drops per gallon with a 30-minute wait; strain cloudy water first.", "None of these treatments removes chemical contamination."],
  quiz: [
    { q: "Standard planning figure for emergency water?", o: ["1 cup per day", "1 gallon per person per day", "10 gallons per day", "1 gallon per week"], a: 1, why: "About one gallon per person per day for drinking and basic hygiene." },
    { q: "How long should clear water be boiled above 5,000 feet elevation?", o: ["30 seconds", "1 minute", "3 minutes", "10 minutes"], a: 2, why: "We use the safer line: 1 minute below 5,000 ft and 3 minutes above." },
    { q: "After adding bleach to water, you should:", o: ["Drink immediately", "Mix well and wait at least 30 minutes", "Refrigerate for a day", "Add more bleach"], a: 1, why: "The disinfectant needs contact time to work." },
    { q: "Which threat is NOT removed by boiling or bleach?", o: ["Bacteria", "Viruses", "Chemical contamination", "Parasites"], a: 2, why: "Chemicals and toxins require an alternative source." },
    { q: "Which is the best container choice for long-term storage?", o: ["Used milk jug", "Food-grade water storage container", "Old paint bucket", "Open pitcher"], a: 1, why: "Food-grade containers are designed for safe storage." }
  ]
},
{
  id: "food", track: "cap", icon: "🥫", minutes: 14,
  title: "Food: Calories, Safety, and Rotation",
  summary: "Planning by calories and days, building a rotating pantry, and keeping food safe when the fridge stops working.",
  concept: "Plan food in calories and days, keep it boring and familiar, rotate it, and make a plan for cooking without the grid.",
  sections: [
    { h: "Think in calories and days", body: [
      "An adult commonly needs around **2,000 calories per day**, with variation by age, size, activity, and climate (more in the cold and with hard work, less for small children). Multiply by people and days to find your total.",
      "Example: four people for 14 days at 2,000 calories per person is about **112,000 calories**. Seeing the number makes shopping concrete: a 20-pound bag of rice holds roughly 30,000 to 33,000 calories. Use the app's **Autonomy Calculator** to check your stock.",
      { tip: "Calories are the floor. Also think about **morale and nutrition**: salt, fat, protein, some fruit and vegetables or vitamins, and comfort foods. Familiar food reduces stress, especially for children." }
    ]},
    { h: "Build a pantry that rotates", body: [
      { ol: [
        "**Start with what you already eat.** Add extra of shelf-stable foods your family uses weekly: pasta, rice, beans, canned meat and fish, canned vegetables and fruit, peanut butter, oats, powdered or shelf-stable milk, cooking oil, salt, sugar, spices.",
        "**Rotate first-in, first-out.** Put new purchases at the back and eat from the front. Use a marker to write purchase dates.",
        "**Add long-term staples** in sealed, pest-proof containers: white rice, dried beans, and rolled oats store well for years when kept cool, dry, and sealed.",
        "**Add a few ready-to-eat items** that need no cooking or water for the first days, such as granola bars, nut butters, canned items, crackers, and dried fruit.",
        "**Cover special diets and infants:** formula, baby food, allergy-safe items, and medically necessary foods."
      ]},
      "Keep the pantry **cool, dry, and dark** when possible. Heat shortens shelf life dramatically."
    ]},
    { h: "Cooking without the grid", body: [
      "Match the cooking method to the fuel you can store and the place it's safe to use it. Options include a camp stove, a propane or charcoal grill, a rocket stove, a solar oven, or a fire pit where permitted.",
      { warn: "**Never use a camp stove, grill, or charcoal inside a home, garage, tent, or vehicle.** They produce carbon monoxide, which is odorless and can kill. Cook outdoors, away from windows and doors." },
      "Also store **fuel for the days you'll need it**, plus a lighter and matches in waterproof storage, a can opener you tested without electricity, and pots, utensils and a way to wash up with limited water."
    ]},
    { h: "Food safety when the power fails", body: [
      "Guidance from food-safety agencies: a refrigerator holds a safe temperature for about **4 hours** if the door stays closed; a **full freezer** holds for about **48 hours** (about 24 hours if half full). Keep doors shut.",
      { ul: [
        "Keep an **appliance thermometer** in both fridge and freezer. Safe is 40°F or below in the fridge and 0°F or below in the freezer.",
        "**Discard** perishable food (meat, poultry, fish, eggs, milk, leftovers) that has been above 40°F for 4 hours or more.",
        "**Group food in the freezer** to form an igloo, and put ice or frozen water containers around it to extend cold. Use coolers with ice for the fridge if the outage will last.",
        "**Eat the perishables first**, then the frozen items as they thaw, then the shelf-stable food.",
        "**When in doubt, throw it out.** Food poisoning in an emergency compounds every other problem."
      ]}
    ]},
    { h: "Beyond stored food: growing and foraging skills", body: [
      "At higher ladder tiers, stored food stretches with **renewable food**: a garden, fruit trees, sprouting seeds, chickens, or fishing. These need time and skill, which is why starting before an emergency matters. Treat them as long-term resilience builders, not an alternative to a stocked pantry."
    ]}
  ],
  challenge: "Count your calories: add up what your household has in the pantry in total calories (labels help) and divide by daily need. Then list three foods you could eat for a week with no electricity and no running water, and note how you'd cook them.",
  takeaways: ["Plan 2,000 calories per adult per day as a starting point; multiply by days.", "Store what you eat and rotate it; keep it cool and dry.", "Never cook with fuel-burning devices indoors.", "Fridge: about 4 hours; full freezer: about 48 hours; discard perishables above 40°F for 4 hours or more."],
  quiz: [
    { q: "A refrigerator with the door kept closed keeps food safe for about:", o: ["1 hour", "4 hours", "24 hours", "3 days"], a: 1, why: "Food-safety guidance: about 4 hours." },
    { q: "Where is it safe to use a camp stove or charcoal grill?", o: ["In the garage with the door open", "In a tent", "Outdoors, away from windows and doors", "In the kitchen with a fan"], a: 2, why: "Combustion produces carbon monoxide, which can kill." },
    { q: "What does 'first in, first out' mean?", o: ["Eat new food first", "Use older stock before newer stock", "Throw away old food", "Store food in order of price"], a: 1, why: "Rotation prevents waste." },
    { q: "Planning figure for an adult's daily calories?", o: ["500", "About 2,000", "5,000", "No need to plan"], a: 1, why: "Around 2,000 as a baseline." }
  ]
},
{
  id: "sanitation", track: "cap", icon: "🧼", minutes: 11,
  title: "Sanitation and Hygiene: The Quiet Killer",
  summary: "Waste, handwashing, and cleanliness are the most overlooked parts of preparedness, and a leading cause of illness after disasters.",
  concept: "When systems fail, disease spreads through waste and dirty hands long before it spreads through anything else. Plan the toilet and the handwashing station first.",
  sections: [
    { h: "Why sanitation matters", body: [
      "After floods, earthquakes, and long outages, illness often comes from water and waste systems failing, not from the event itself. Diarrheal illness dehydrates quickly, especially in children and elders, and it can strike a household that has plenty of food but no way to stay clean.",
      "The three jobs of sanitation: **contain waste, wash hands, keep food and water clean.**"
    ]},
    { h: "Emergency toilet", body: [
      "If sewer lines or water supply fail, don't keep flushing, and avoid using the toilet if there may be damage to pipes. A simple emergency toilet:",
      { ol: [
        "Use a **bucket** (about 5 gallons) with a tight lid, or the toilet bowl itself with the water turned off and shut off from sewers.",
        "**Line it with a heavy-duty garbage bag.** Add a **sanitation additive**: cat litter, sawdust, or commercial waste gel, to absorb liquids and control odor.",
        "After each use, **tie the bag** and keep it in a lidded container outside living areas. Double bag.",
        "**Wash hands every time.** Check local guidance on disposal, as municipalities usually specify how to handle waste after a disaster."
      ]},
      "Include a privacy screen, toilet paper stored in a sealed bag, and a **seat** (a toilet seat that fits over the bucket makes it far more usable for kids and elders). Don't bury waste near water sources."
    ]},
    { h: "Handwashing: the best return on water", body: [
      "Handwashing with soap is the single most effective action to prevent illness. You need **soap, a little water, and a way to pour**: a jug with a spout, or a simple bucket with a spigot (a \"tippy tap\"). If water is scarce, an alcohol-based hand sanitizer with at least 60% alcohol is a backup, but it does not work well on visibly dirty hands.",
      { tip: "Put the handwashing station **next to the emergency toilet** and next to the place food is prepared. Convenience builds habit." }
    ]},
    { h: "Body, dishes, trash, and waste", body: [
      { ul: [
        "**Body hygiene:** use wet wipes and a basin to wash key areas daily; keep feet dry; keep nails short. Hygiene supports morale as well as health.",
        "**Menstrual and baby supplies:** store extra pads, tampons, diapers, and wipes. They're often the first items to disappear from stores.",
        "**Dishes:** use disposable dishes if water is scarce; otherwise wash with a basin, then rinse with a little treated water.",
        "**Trash:** bag and seal food waste to control pests and smell; store outside in a lidded container.",
        "**Cleaning:** a diluted bleach solution can sanitize surfaces; follow the bleach label instructions and never mix bleach with ammonia or other cleaners, which can create toxic gas."
      ]},
      { warn: "Never mix bleach with ammonia or acid-based cleaners. The fumes can cause serious injury." }
    ]},
    { h: "The sanitation kit", body: [
      "A simple kit: heavy trash bags, a bucket with lid, cat litter or similar absorbent, soap, a hand sanitizer (60% alcohol or more), wet wipes, toilet paper, gloves, N95 masks for cleanup, disinfecting supplies, and feminine and baby supplies. The Kit Builder includes these."
    ]}
  ],
  challenge: "Set up and test an emergency toilet and handwashing station in your home for one hour. Note what's awkward (privacy, lighting, smell, space) and fix it. Then count how many days of sanitation supplies you have for your household.",
  takeaways: ["Sanitation failures cause illness quickly after disasters.", "A lined bucket with an absorbent and a lid is a workable emergency toilet.", "Handwashing with soap is the highest-value use of water.", "Never mix bleach with ammonia or other cleaners."],
  quiz: [
    { q: "The most effective way to prevent illness in an emergency?", o: ["Handwashing with soap", "Extra blankets", "A louder radio", "Stored candy"], a: 0, why: "Handwashing prevents the spread of germs." },
    { q: "A bucket toilet should include:", o: ["A sealed lid, a liner, and an absorbent", "No lid", "A glass container", "Only paper"], a: 0, why: "Containment and odor control matter." },
    { q: "Which should never be mixed with bleach?", o: ["Water", "Ammonia", "Soap and water rinse only", "Salt"], a: 1, why: "Bleach with ammonia creates toxic gas." },
    { q: "If water is scarce, which use gets priority?", o: ["Drinking", "Washing the car", "Watering lawn", "Filling a pool"], a: 0, why: "Drinking comes first; cut other uses." }
  ]
},
{
  id: "power", track: "cap", icon: "🔋", minutes: 15,
  title: "Power and Energy: Light, Heat, Charging, Cooking",
  summary: "What you actually need electricity for, how to cover it in layers, and how to stay safe with generators, fuel, and heat.",
  concept: "Don't ask 'how do I replace my whole house?' Ask 'which few things must keep working, for how many days?' Then power only those.",
  sections: [
    { h: "Make a power budget", body: [
      "List your **critical loads**: things that endanger health or safety if they stop (medical devices, refrigerated medicine, furnace fan or heat), **important loads** (communication, lights, refrigeration), and **comfort loads** (everything else).",
      "Estimate how many hours per day each needs power. Most households find that essentials fit into a modest budget, once they ignore the dryer, oven, and air conditioning. A small portable power station can run lights, phone charging, and a router for days."
    ]},
    { h: "Light and charging: cheap and easy layers", body: [
      { ul: [
        "**Lighting:** headlamps (hands-free), LED lanterns, and flashlights. LED lights are efficient and last long on batteries. Store extra batteries or use rechargeable lights with a way to recharge them.",
        "**Phone charging:** power banks, a car charger, a small solar panel, or a portable power station. A fully charged bank of 10,000 mAh typically recharges a phone two to three times.",
        "**Radio:** a battery or hand-crank NOAA radio keeps you informed with no other power.",
        "**Standardize batteries** to one or two sizes to simplify stocks."
      ]},
      { warn: "Avoid candles when possible. Candles are a major cause of house fires during outages. If you must use them, use sturdy holders and never leave them unattended." }
    ]},
    { h: "Generators and fuel: handle with respect", body: [
      "Portable generators can run a freezer, a furnace blower, or a few circuits, but they cause deaths every year from **carbon monoxide poisoning** and from improper electrical connections.",
      { ul: [
        "**Run generators only outdoors**, far from windows, doors, and vents. Safety agencies commonly advise at least 20 feet from the house with the exhaust pointed away.",
        "**Never run a generator in a garage, basement, or enclosed porch,** even with doors open.",
        "Install **battery-powered or battery-backup carbon monoxide alarms** on every level and near sleeping areas.",
        "**Never plug a generator into a wall outlet** (backfeeding). It can electrocute utility workers. Use a properly installed transfer switch or heavy-duty extension cords made for outdoor use.",
        "Let the generator cool before refueling and store fuel in approved containers away from living spaces. Fuel degrades, so use stabilizer and rotate."
      ]},
      { deeper: { h: "Go deeper: sizing and fuel reality", body: [
        "A generator burns fuel continuously. A small unit may use roughly a gallon every several hours at moderate load, which means a week of continuous running takes tens of gallons, more than most households can safely store. This is why a **power budget** matters: run the generator in short cycles to cool the freezer and charge batteries, rather than all day. Battery power stations plus solar can avoid fuel and fumes, at higher cost and with lower capacity."
      ]}}
    ]},
    { h: "Heat without the grid", body: [
      "Heating is the highest-stakes power question in cold climates. Most modern furnaces need electricity even when they burn gas. Your layers might include: **insulation and sealing a single room**, warm clothing and sleeping bags, a safely vented alternative heater, and a destination (friend's house, warming center) if indoor temperatures drop too low.",
      { warn: "**Never use a gas oven, outdoor grill, camp stove, or charcoal to heat a home.** Use only heaters designed for indoor use, follow their manuals, keep flammables away, and have working carbon monoxide and smoke alarms." },
      "Shelter and thermal safety are covered further in the Shelter module."
    ]},
    { h: "Fuel for the car and the household", body: [
      "Keep vehicles at **half a tank or more**. In a regional emergency, fuel stations need power and deliveries, so queues and shortages appear fast. Gas stored for equipment should be in approved containers, labeled, rotated, and kept away from heat and ignition sources."
    ]}
  ],
  challenge: "Do a 'lights-out evening': switch off the main breaker for a few hours (when safe and with everyone's agreement), and note everything that fails or annoys you. Rank those items critical, important, or comfort, and write a plan to cover the critical ones first.",
  takeaways: ["Budget power by critical, important, comfort loads.", "Light, charging, and radio are cheap and easy; start there.", "Generators go outdoors, 20+ feet from the house, with CO alarms inside; never backfeed.", "Never heat a home with a grill, stove, or oven."],
  quiz: [
    { q: "Where should a portable generator run?", o: ["In the garage with the door open", "Outdoors, far from windows and doors", "In the basement", "On an enclosed porch"], a: 1, why: "Carbon monoxide kills; keep exhaust away from the home." },
    { q: "Why avoid backfeeding a generator into a wall outlet?", o: ["It uses more fuel", "It can electrocute utility workers", "It's slower", "It breaks phones"], a: 1, why: "Backfeeding sends power into the grid lines." },
    { q: "Which should you power first?", o: ["Critical loads like medical devices", "Decorations", "Entertainment", "A second TV"], a: 0, why: "Critical loads protect health and safety." },
    { q: "A safer alternative to candles during an outage is:", o: ["LED lanterns and headlamps", "More candles", "Open flames", "Oil lamps indoors"], a: 0, why: "Candles are a common fire cause." }
  ]
}
);
