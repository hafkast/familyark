RG.modules.push(
{
  id: "plan", track: "core", icon: "📋", minutes: 15,
  title: "Make a Plan: A Family Plan That Survives Reality",
  summary: "Roles, communication, meeting places, special needs, and the documents and triggers that turn a family into a team.",
  concept: "A plan is a set of pre-made decisions, shared by everyone and short enough to use when scared. If it can't be used in the dark, it isn't a plan.",
  sections: [
    { h: "Start with who you're planning for", body: [
      "List every person and animal in your household, plus anyone you regularly care for. For each, note: **ages, medical needs, medications and devices, mobility, allergies, language or communication needs, and what comforts them.**",
      "Include people who aren't home during the day: kids at school, a spouse at work, an elder at day care. Your plan must work when the household is **scattered**, not just when everyone is in the living room."
    ]},
    { h: "The communication plan", body: [
      "During large events, voice calls often fail because networks are overloaded, while **text messages frequently still go through**. Build the plan around that:",
      { ul: [
        "Pick **one out-of-area contact** everyone can reach. Local lines jam; a relative in another state often can relay messages.",
        "Everyone memorizes or carries on paper the key numbers. Phones die and lock.",
        "Agree on **check-in times** (for example, text at the top of each hour for the first day).",
        "Agree on **a single message format**: \"Name, where I am, OK or hurt, next move.\"",
        "Give kids a laminated card with names, numbers, and an adult who is authorized to pick them up."
      ]},
      "Build a PACE chain for communication (see the Communication module): call, text, radio or different channel, and pre-agreed meeting places and times when nothing works."
    ]},
    { h: "Meeting places: three rings", body: [
      { ul: [
        "**Ring 1, immediate:** right outside the home (for fires and sudden evacuations).",
        "**Ring 2, neighborhood:** a spot nearby, such as a park or neighbor's house, if you can't return home.",
        "**Ring 3, regional:** a destination outside your area, with **two different routes** to it, for when the whole neighborhood is unsafe."
      ]},
      "Everyone should know all three rings, and you should have visited each at least once, including the two routes to Ring 3."
    ]},
    { h: "Assign roles and cross-train", body: [
      "Roles remove confusion. Typical household roles: **lead/decision-maker, kid-and-pet wrangler, kit grabber, utility shutoff, communicator, first-aider**. Assign a primary and a backup for each, because the primary may not be home.",
      "Cross-train so every capable person can do the critical things: shut off water, gas and electricity (with the right tools and only if safe), operate the radio, use the first aid kit, and drive."
    ]},
    { h: "Documents, money, and information", body: [
      "Keep **digital copies** of IDs, insurance policies, medical information, deeds or leases, and key contacts, stored securely in at least two places (encrypted cloud and an encrypted USB or phone). Keep **paper copies** in a waterproof bag in your go-bag.",
      "Keep **small bills in cash** in a safe place: card systems fail in outages. Know the **location of utility shutoffs** and have the right tool nearby.",
      { warn: "Don't store sensitive identification numbers in plain, unprotected files. Use encryption and keep paper copies physically secured." }
    ]},
    { h: "Special considerations", body: [
      { ul: [
        "**Infants and young children:** formula, diapers, comfort items, and a plan for school pickup.",
        "**Older adults and people with disabilities:** powered medical devices need backup power; mobility aids need to be portable; pair each with a named helper.",
        "**Pets:** carriers, leashes, food, water, vaccination records, a photo, and a pet-friendly destination (many shelters don't accept pets).",
        "**Medications:** at least a week of supply where possible, and a written list including doses; ask your pharmacist or doctor about safe storage and timing of refills.",
        "**Language:** write key instructions in each household language so everyone can follow them."
      ]}
    ]},
    { h: "Review, drill, update", body: [
      "Plans decay. People move, phones change, kids grow. Put a review on your calendar every **six months** (some families pair it with changing smoke-alarm batteries or daylight saving time). Run at least one drill per year, more with children. The **Family Plan Builder** in this app keeps your plan on the device and creates a one-page printout."
    ]}
  ],
  challenge: "Fill in the Family Plan Builder. Then run the 'scattered family' test: pretend it's 2 p.m. on a weekday and everyone is in a different place. Can each person say what they'd do, who they'd contact, and where they'd go, without looking at their phone?",
  takeaways: ["Plan for a scattered household, not just everyone at home.", "Texts often work when calls don't; use an out-of-area contact.", "Three meeting rings: right outside, nearby, and regional with two routes.", "Assign roles with backups, and review twice a year."],
  quiz: [
    { q: "Why designate an out-of-area contact?", o: ["Local lines can be jammed while long-distance relays often work", "It's cheaper", "They can send supplies", "They can predict the event"], a: 0, why: "A distant relay point is often reachable when local networks are overloaded." },
    { q: "Which message format helps most during a crisis?", o: ["Long detailed paragraphs", "Name, location, OK or hurt, next move", "Voice mail only", "Social media posts"], a: 1, why: "Short and standardized messages are easy to send and read." },
    { q: "A good plan should assume:", o: ["Everyone is at home when it starts", "Household members may be in different places", "Cell service will be perfect", "No one will need training"], a: 1, why: "Disasters strike at random times; your plan must handle separation." },
    { q: "How often should you review your family plan?", o: ["Never", "Every six months or when life changes", "Only after an event", "Every ten years"], a: 1, why: "People, numbers, and needs change over time." }
  ]
},
{
  id: "informed", track: "core", icon: "📡", minutes: 13,
  title: "Be Informed: Know Your Risks and Your Sources",
  summary: "Local hazards, how alerts work, and how to think about information when it's incomplete, delayed, or wrong.",
  concept: "Preparedness starts with knowing what's likely where you live, then building a dependable stream of trustworthy information and a habit of verifying it.",
  sections: [
    { h: "Build your local risk profile", body: [
      "Hazards are local. Rank the top five for your address by **likelihood** and **impact**. Common categories: earthquake, wildfire, flood, severe storm or tornado, winter storm or extreme cold, extreme heat, drought, power or utility failure, hazardous material release (from rail or industry), and health emergencies.",
      "Find your information in official places: your county or city **emergency management office**, the **National Weather Service**, the **U.S. Geological Survey** (earthquakes), **FEMA flood maps**, and your state emergency management agency. Many publish a local hazard mitigation plan in plain language.",
      { tip: "Also list \"boring\" hazards: a single-night power outage, a burst pipe, a house fire, a medical emergency. These are far more common than headline disasters and are covered by the same capabilities." }
    ]},
    { h: "How you'll get warnings", body: [
      "Never rely on one alert channel. Build layers:",
      { ul: [
        "**Wireless Emergency Alerts** on your phone (check settings; make sure they're enabled).",
        "**Local alert systems:** most counties have an opt-in system for evacuation notices and local alerts. Sign up for yours.",
        "**NOAA Weather Radio** with battery power and a tone alert: independent of cell service and the internet.",
        "**Local radio and TV**, and a battery or hand-crank radio for when everything else fails.",
        "**People:** neighbors and relatives who will knock on a door or call."
      ]},
      "Know the difference between a **watch** (conditions are favorable; be ready) and a **warning** (it is happening or imminent; act now)."
    ]},
    { h: "Information discipline", body: [
      "In emergencies, information arrives fragmented and fast, and much of it is wrong. Adopt a few habits:",
      { ul: [
        "**Prefer primary and official sources:** emergency management, NWS, utilities, police and fire.",
        "**Two-source rule:** don't act on a single unverified claim unless danger is immediate.",
        "**Pause before sharing:** rumors spread faster than facts, and can send people into harm.",
        "**Note the time:** old news looks the same as new news. Check timestamps.",
        "**Distinguish what is known, what is unknown, and what is guessed.**"
      ]}
    ]},
    { h: "Build situational awareness as a habit", body: [
      "Awareness isn't paranoia. It's noticing: the exits in a building, the weather forecast before a trip, the fuel gauge before it's low, the unusual smell, the weather radar before a hike. Quick habits like **keeping the gas tank at least half full** and **checking the forecast daily** quietly raise your readiness without any special effort."
    ]},
    { h: "Learn the skills that information alone can't give you", body: [
      "Take a **CPR and first aid** course, a **Stop the Bleed** class, a **CERT** (Community Emergency Response Team) course if your area has one, and learn how to use a fire extinguisher. These trainings are widely offered through the American Red Cross, local fire departments, and emergency management offices. Skills are the one resource that never runs out, cannot be stolen, and weigh nothing."
    ]}
  ],
  challenge: "List your top five local hazards in order, with the official source for each. Then check: Are Wireless Emergency Alerts enabled on every phone? Have you signed up for your county's alert system? Is there a battery or hand-crank radio you've tested?",
  takeaways: ["Rank your local hazards by likelihood and impact using official sources.", "Layer alert channels: phone, local alerts, weather radio, radio, people.", "Watch means prepare; warning means act.", "Use two-source verification and don't spread rumors."],
  quiz: [
    { q: "A weather 'warning' means:", o: ["Conditions could develop later", "The hazard is occurring or imminent; act now", "Nothing to worry about", "A forecast for next week"], a: 1, why: "A watch means be prepared; a warning means act." },
    { q: "Which alert channel works independent of cell service and internet?", o: ["Social media", "A battery-powered NOAA Weather Radio", "Text messages", "Streaming news"], a: 1, why: "Radio broadcasts don't rely on cell networks." },
    { q: "The best handling of an unverified emergency rumor is to:", o: ["Share it immediately", "Check official sources and wait for confirmation unless danger is immediate", "Ignore all information", "Repost to be safe"], a: 1, why: "Unverified rumors can cause harm; prefer primary sources." },
    { q: "Why include 'boring' hazards in your risk list?", o: ["They are more common and use the same capabilities", "They are scarier", "Officials require it", "They're irrelevant"], a: 0, why: "House fires and short outages happen far more often than catastrophes." }
  ]
},
{
  id: "kit", track: "core", icon: "🎒", minutes: 14,
  title: "Make a Kit: Layers, Not One Big Box",
  summary: "Everyday carry, go-bag, car kit, home stock, and how to design each layer so it works when you need it.",
  concept: "Resources must be where you are when trouble starts. Build layered kits that follow you: on you, in your bag, in your car, at home.",
  sections: [
    { h: "Why layers", body: [
      "A giant tote in the basement helps if the emergency happens while you're in the basement. Most emergencies catch you at work, driving, or at school. Layered kits keep core capabilities near you wherever you are.",
      { ol: [
        "**Everyday carry (EDC):** on your body or in your daily bag: phone and charger or small power bank, small flashlight, a few days of essential medications if needed, a small first aid pack, ID and a bit of cash, water bottle.",
        "**Go-bag (grab-and-go):** a packed bag for each person that supports **72 hours away from home**.",
        "**Vehicle kit:** supplies to survive being stranded for a day or two, in any season.",
        "**Work or school kit:** shoes you can walk in, water, snacks, a light, and a charger kept at your desk.",
        "**Home stock (stay-in-place):** the deep layer: water, food, light, heat, sanitation, medical, for **days to weeks**."
      ]}
    ]},
    { h: "Design principles", body: [
      { ul: [
        "**Use what you store, store what you use.** Food and supplies you actually eat and use get rotated naturally, and you know whether you like them.",
        "**Capability first, item second.** Start from the capability and number of days; then choose items.",
        "**Prioritize multi-use items:** a large bandana, a lighter, a wool blanket, a headlamp.",
        "**Weight matters in a go-bag.** Test-carry it for a mile with real weight.",
        "**Keep it accessible.** A kit you can't reach is useless. Keep the go-bag near an exit.",
        "**Label and date.** Write expiration dates and review dates on a tag attached to each kit.",
        "**Waterproof and protect:** sealed bags inside a durable container."
      ]}
    ]},
    { h: "The vehicle kit, by season", body: [
      "Your vehicle is both transportation and shelter. Keep the **fuel tank at least half full**, especially in winter. Year-round: water, snacks, first aid kit, flashlight, phone charger, jumper cables or a jump starter, basic tools, a tire inflator or sealant, a reflective triangle or flares, and a paper map of your region.",
      "**Winter additions:** warm blankets or sleeping bag, hats, gloves, boots, an ice scraper, a small shovel, traction material such as sand or kitty litter, chemical hand warmers, and a candle-free way to stay visible. **Summer additions:** extra water, sun protection, and a plan not to leave people or pets in a parked vehicle.",
      { warn: "If stranded in a vehicle, stay with it unless safety is at stake. Run the engine only briefly for heat, and **keep the tailpipe clear of snow** to prevent carbon monoxide entering the vehicle." }
    ]},
    { h: "How much is enough? Use days, not stuff", body: [
      "Decide how many days each layer must support: go-bag **3 days**, vehicle **1 to 2 days**, home **at least 14 days** as you climb the ladder. Then compute quantities. The **Kit Builder** in this app does this automatically from your household size and target duration.",
      { deeper: { h: "Go deeper: the budget path", body: [
        "You don't have to buy everything at once. A practical order: **(1)** a week of water, **(2)** light and a way to charge phones, **(3)** a first aid kit and medications, **(4)** warmth and shelter items, **(5)** shelf-stable food you already eat, **(6)** sanitation supplies, **(7)** upgrades and redundancy. Add one or two items per grocery run. Within months you'll be well past the basic baseline with no big expense."
      ]}}
    ]},
    { h: "Maintain it", body: [
      "Kits fail from neglect: dead batteries, expired medicine, shoes that no longer fit a growing child. Tie maintenance to a recurring date, and **update for the season**: swap in winter clothes in the fall, sunscreen in spring. Use the Kit Builder's checkboxes and notes to track what's missing."
    ]}
  ],
  challenge: "Pick your most vulnerable layer: the one you could not rely on if disaster struck at your workplace today. Add three items to it this week and write the review date on a tag.",
  takeaways: ["Build layered kits: EDC, go-bag, vehicle, work, home.", "Design by capability and number of days, not by item lists.", "Rotate food and supplies you actually use; label and date.", "Keep your fuel tank at least half full."],
  quiz: [
    { q: "Why build several kit layers?", o: ["Emergencies often catch you away from home", "To look prepared", "It's required", "To spend more"], a: 0, why: "Resources need to be near you wherever trouble starts." },
    { q: "'Store what you use, use what you store' helps because:", o: ["Supplies get rotated and you know you like them", "It makes kits heavier", "It avoids planning", "It removes the need for water"], a: 0, why: "Rotation prevents expiry and surprise dislikes." },
    { q: "If stranded in a snowy vehicle and running the engine for brief heat, you must:", o: ["Keep the tailpipe clear of snow to avoid carbon monoxide", "Close all vents", "Sleep with engine on", "Cover the tailpipe"], a: 0, why: "A blocked tailpipe can push carbon monoxide into the cabin." },
    { q: "A good go-bag supports about how many days away from home?", o: ["1 hour", "3 days (72 hours)", "1 year", "No set time"], a: 1, why: "The common benchmark is 72 hours." }
  ]
}
);
