window.RG = window.RG || { modules: [], capabilities: [], kit: [], hazards: [], stress: [], tracks: [] };
RG.tracks = [
  { id: "mind", title: "Think", sub: "The concepts everything else rests on" },
  { id: "core", title: "Plan • Inform • Equip", sub: "The three core moves, done at depth" },
  { id: "cap", title: "Capabilities", sub: "Water, food, sanitation, power, communication, shelter, medical" },
  { id: "scale", title: "Scale & Sustain", sub: "From one household to a neighborhood, and keeping it alive" }
];

RG.modules.push(
{
  id: "mindset", track: "mind", icon: "🧭", minutes: 12,
  title: "Think in Consequences, Not Events",
  summary: "Why the best preparers stop planning for specific disasters and start planning for what disasters do to daily life.",
  concept: "You can't predict which disaster will come. You can predict what it will take away from you: power, water, access, communication, income, or health. Prepare for the losses.",
  sections: [
    { h: "The trap of event-by-event planning", body: [
      "Most people prepare the way they were taught in school: one hazard, one checklist. Earthquake kit. Hurricane kit. Winter storm kit. The problem is that you end up with a pile of partly overlapping plans, and the one that actually happens is rarely the one you rehearsed.",
      "Real events are messy. A windstorm knocks out power, which stops your sump pump, which floods the basement, while the road is blocked and phones are jammed. No checklist covers that exact chain. What covers it is a short list of **capabilities** you can count on.",
      { callout: "Planning shift: replace the question \"What if there's an earthquake?\" with \"What if I have no power, no tap water, no way to drive, and no phone for a week, for any reason?\"" }
    ]},
    { h: "The consequence list", body: [
      "Almost every emergency, from a house fire to a regional disaster to a long supply disruption, works by removing a small set of things you normally take for granted:",
      { ul: [
        "**Power** (lights, heat, refrigeration, charging, medical devices, well pumps)",
        "**Water** (drinking, cooking, hygiene, toilets, sprinklers for fires)",
        "**Access** (roads blocked, fuel unavailable, stores empty, you can't get home or can't leave)",
        "**Communication** (cell towers down or overloaded, internet out, no news)",
        "**Shelter** (home damaged, uninhabitable, or too hot or cold to live in)",
        "**Health** (injury, illness, or a pharmacy and clinic you can't reach)",
        "**Income and money** (card readers down, ATMs empty, work interrupted)",
        "**Other people** (the helpers you counted on are busy, hurt, or also affected)"
      ]},
      "Notice that these map directly to the capability areas in this app. That's deliberate: each capability module teaches you how to keep one of these alive, and how long."
    ]},
    { h: "Normalcy bias: your brain's biggest enemy", body: [
      "When something unusual happens, people tend to underestimate the threat and assume things will go back to normal soon. Researchers call this **normalcy bias**. It explains why people linger to gather belongings during alarms, ignore evacuation orders, or wait at home for a power outage to \"just end.\"",
      "You can't remove this bias, but you can counter it with decisions made in advance. When you've already decided \"if the water is out for more than 24 hours, we start rationing and treating water,\" you don't have to win an argument with your own optimism at the worst moment.",
      { deeper: { h: "Go deeper: the three failure patterns", body: [
        "**Denial** (\"it can't be that bad\"): delay in acting. Counter with triggers: written, specific conditions that start your plan.",
        "**Deliberation** (\"let's discuss our options\"): stalled action while the window closes. Counter with pre-assigned roles and a default action.",
        "**The Decision Gap**: acting on stale information. Counter with a habit of checking two independent sources, and by deciding what you'll do if you can't get any information."
      ]}}
    ]},
    { h: "Capabilities beat possessions", body: [
      "A **possession** is a thing: a stove, a water barrel. A **capability** is an outcome you can reliably produce: \"We can cook hot food for seven days without grid power.\" The difference matters because capabilities include the skills, the fuel, the backup, and the knowledge, not just the object.",
      "Ask of every item you own: *What capability does this give me, and for how many days? What does it depend on? What happens if it fails?* An expensive generator with no fuel and no safe place to run it is a possession, not a capability.",
      { tip: "Quick test: pick any item in your emergency supplies. If you can't state the capability it provides and how long it lasts, you've found a gap in your thinking, not just your supplies." }
    ]},
    { h: "Preparedness is a ladder, not a destination", body: [
      "There's no finish line where you are \"prepared.\" There is only **how long** you can sustain each capability and **how many people** you can extend it to. The next module introduces the Readiness Ladder, a set of benchmarks that turn this vague goal into something you can measure and improve step by step."
    ]}
  ],
  challenge: "Imagine you wake up tomorrow and any three of the eight consequences above have happened (you choose which). Write down what your household would do in the first hour, the first day, and the first week. Where did you improvise? Those are your gaps.",
  takeaways: ["Prepare for what emergencies take away, not for the headline event.", "Eight consequences cover nearly every scenario: power, water, access, communication, shelter, health, money, other people.", "Capabilities (outcomes with a duration) beat possessions.", "Normalcy bias is predictable; decide your triggers in advance."],
  quiz: [
    { q: "Which approach best reflects consequence-based planning?", o: ["Building a separate plan for every disaster in the news", "Planning how to keep water, power, communication and other essentials working when they're lost, whatever the cause", "Buying the most expensive gear available", "Waiting for official instructions before deciding anything"], a: 1, why: "Different events produce overlapping losses. Capabilities that cover the losses work across many events." },
    { q: "What is normalcy bias?", o: ["Preferring normal-sized supplies", "The tendency to underestimate a threat and assume things will soon return to normal", "Following the majority opinion", "Overreacting to small risks"], a: 1, why: "It delays action. Pre-decided triggers counter it." },
    { q: "A generator with no fuel stored and no safe outdoor location to run it is best described as:", o: ["A strong capability", "A possession, not yet a capability", "Fully redundant power", "Unnecessary"], a: 1, why: "A capability is a reliable outcome. The generator depends on fuel, placement, and safe operation." },
    { q: "Why write down specific trigger conditions in advance?", o: ["To impress family members", "So decisions aren't left to in-the-moment optimism or debate", "Because officials require it", "To avoid buying supplies"], a: 1, why: "Triggers turn a hard judgment call into a pre-made decision." }
  ]
},
{
  id: "ladder", track: "mind", icon: "🪜", minutes: 12,
  title: "The Readiness Ladder: Benchmarks That Mean Something",
  summary: "Five tiers from 'aware' to 'community anchor' so you always know where you stand and what the next rung is.",
  concept: "Measure readiness in days of self-sufficiency per capability and in people supported, then climb one rung at a time.",
  sections: [
    { h: "Why benchmarks", body: [
      "\"Are we prepared?\" is unanswerable. \"Can we keep everyone hydrated for 14 days without the tap?\" is answerable with a number. Benchmarks give you honest feedback, tell you what to do next, and stop you from overspending on one area while ignoring another.",
      "This app uses a ladder with five tiers. Each capability (water, food, power, and so on) has its own benchmark checklist at each tier, so you can be Tier 3 in water and Tier 1 in communication, and see that clearly."
    ]},
    { h: "The five tiers", body: [
      { ol: [
        "**Tier 0, Aware:** You know the main risks where you live, you get official alerts on your phone, and you have a flashlight and a first aid kit somewhere findable.",
        "**Tier 1, Stable for 72 hours:** Each person can be safe, hydrated, fed, warm or cool, and informed for three days with no outside help. This is the traditional government baseline, and it's the foundation, not the goal.",
        "**Tier 2, Resilient for 2 weeks:** You can sustain normal-ish life for 14 days. Most large disruptions that affect a region (major storms, quakes, winter power failures) leave services patchy for days to weeks, so this is where real resilience starts.",
        "**Tier 3, Self-reliant for 3 months:** Stored resources plus renewable sources (water collection, rotated food, fuel, skills, gardening) so a prolonged disruption is an inconvenience, not a crisis.",
        "**Tier 4, Community anchor:** You can help others: extra supplies, trained skills, and a coordinated neighborhood network. Resilience that scales beyond your own walls is the most robust kind."
      ]},
      { tip: "Tiers are a guide, not a competition. Many excellent plans live happily at Tier 2 for most capabilities and invest in Tier 4 community-building where it matters most." }
    ]},
    { h: "Why the weakest link sets your real score", body: [
      "Resilience behaves like a chain. If you have 90 days of food but only two days of water, you really have about two to three days of autonomy before you must leave, find water, or become dependent. The app's dashboard highlights your **limiting capability** for exactly this reason.",
      "A practical rule: **raise your lowest capability before raising your highest.** Moving water from 3 days to 14 days beats moving food from 30 days to 60."
    ]},
    { h: "Rule of Threes and the real order of urgency", body: [
      "A well-known rough guide to survival priorities, in typical conditions: about 3 minutes without air, about 3 hours in severe exposure (extreme cold or heat), about 3 days without water, about 3 weeks without food. These are rules of thumb, not guarantees, but they correctly show that shelter and water come before food.",
      "That ordering should shape your spending and your effort: shelter and thermal safety, then water, then medical needs and communication, then food and everything else."
    ]},
    { h: "Setting your own targets", body: [
      "Choose a target tier for each capability based on three things: your **local hazards** (earthquake country needs strong water and shelter; wildfire country needs go-bags and evacuation plans), **your household's vulnerabilities** (infants, elders, medical devices, pets), and **your resources** (time, money, space).",
      "Then write the target next to your current level. The gap is your to-do list."
    ]}
  ],
  challenge: "Open the Benchmarks screen and rate yourself honestly in all nine areas. Find your single weakest capability. Before you spend money on anything else, write down one action this week that would raise it by half a tier.",
  takeaways: ["Measure readiness in days of autonomy and people supported.", "Five tiers: Aware, 72 hours, 2 weeks, 3 months, Community anchor.", "Your weakest capability limits your real resilience; raise it first.", "Shelter and water outrank food in urgency."],
  quiz: [
    { q: "You have 60 days of food, but only 3 days of water. What is your realistic autonomy?", o: ["60 days", "About 3 days, because water is the limiting factor", "30 days (the average)", "Unlimited"], a: 1, why: "The scarcest critical resource sets the clock." },
    { q: "Tier 2 in this ladder means:", o: ["You can sustain essentials for about 2 weeks", "You have a flashlight", "You have 3 months of food", "You can supply the whole neighborhood"], a: 0, why: "Tier 2 = two weeks of sustained capability." },
    { q: "Which comes first in the typical order of urgency?", o: ["Long-term food storage", "Shelter from extreme temperatures and water", "Entertainment", "Extra clothing"], a: 1, why: "Exposure and dehydration threaten life faster than hunger." },
    { q: "Why set different target tiers for different capabilities?", o: ["Hazards, household needs, and resources differ", "It's required", "To avoid tracking progress", "All capabilities are equally urgent"], a: 0, why: "Your local risks and household vulnerabilities should shape where you invest." }
  ]
},
{
  id: "weaklinks", track: "mind", icon: "🔗", minutes: 14,
  title: "Find Your Weak Links: Redundancy, Dependencies, and Red-Teaming",
  summary: "How to stress-test your own plan the way engineers and emergency managers do, before an emergency does it for you.",
  concept: "A plan is only as strong as its single points of failure. Map what you depend on, build layered backups, and attack your own plan on paper.",
  sections: [
    { h: "Map your dependencies", body: [
      "Every convenience in your home sits at the end of a chain. Your tap water depends on a pumping station that depends on electricity. Your fuel comes from a station whose pumps need power. Your phone works only while towers have battery or generator backup, typically hours to a few days.",
      "Pick any capability and walk backward: **What does this need? What does that need?** Keep going until you hit something outside your control. Those points are your dependencies, and they are where outages hurt.",
      { ul: ["Heat: furnace needs gas **and** electricity for the blower and ignition.", "Water: municipal supply needs power; a private well pump needs your power.", "Cooking: an electric range needs the grid; a gas range may still work but needs ventilation.", "Medication: needs refrigeration, refills, and a working pharmacy chain.", "Work and income: need roads, internet, and employers who are also affected."] }
    ]},
    { h: "Single points of failure", body: [
      "A **single point of failure (SPOF)** is any one thing whose loss collapses a capability. One flashlight. One water source. One person who knows the plan. One car with a half-empty tank. One phone with a cracked charger.",
      "Hunt for SPOFs in four places: **equipment** (one of anything critical), **people** (only one person knows where the shutoff is), **place** (everything stored in one room that could be inaccessible), and **information** (plans that exist only on a phone that may be dead or offline)."
    ]},
    { h: "PACE: layered redundancy that actually works", body: [
      "Professionals who must communicate in hostile conditions use a simple structure called **PACE**: **Primary, Alternate, Contingency, Emergency.** You can apply it to any capability:",
      { ul: [
        "**Water:** P = tap. A = stored water. C = filter/purify from another source. E = know the nearest natural or community source and carry treatment tablets or drops.",
        "**Heat:** P = furnace. A = a safe, properly vented alternative heat source or a fireplace you've tested. C = insulation plus sleeping bags rated for your climate. E = leave for a warming center or a friend's home.",
        "**Communication:** P = cell call. A = text, which often goes through when calls don't. C = a different channel, such as a family radio. E = pre-agreed meeting times and places."
      ]},
      { tip: "The key to a good PACE chain: each layer must fail **differently** from the one before it. Two battery lights are one layer. A battery light, a hand-crank light, and candle-free headlamp spares are three layers." },
      { deeper: { h: "Go deeper: common-mode failure", body: [
        "Redundancy only works if the backups don't share the same weakness. If both your primary and backup water are in the same garage that collapses, you have one source. If both your radio and flashlight need the same battery size that you've run out of, you have one battery. This is **common-mode failure**. Ask: *what single event would take out both my primary and my backup?*"
      ]}}
    ]},
    { h: "Pre-mortem: assume it failed", body: [
      "A **pre-mortem** reverses planning. Instead of asking \"will this work?\" you assume it already failed spectacularly and ask **why**. People find far more problems this way than by reviewing a plan optimistically.",
      { ol: [
        "Pick a scenario (for example: a 10-day winter power failure).",
        "State: \"It's day 6 and our plan has failed badly.\"",
        "Write ten reasons it could have failed (fuel ran out, a family member got sick, the car wouldn't start, the batteries died, nobody could reach the elderly neighbor...).",
        "Fix the five most likely or most damaging reasons."
      ]}
    ]},
    { h: "Red-team your plan", body: [
      "A **red team** is someone whose job is to attack your plan. You can do it alone or with family: take turns being the \"disaster\" that adds a complication each time the plan seems to hold.",
      { ul: ["\"The primary exit route is blocked.\"", "\"The person who knows the plan is at work 30 miles away.\"", "\"Someone is hurt and can't walk.\"", "\"It's the middle of the night and 20°F outside.\"", "\"Your phone is dead and the charger is in the car.\""] },
      "Every complication that stops you is a design improvement waiting to happen. Use the **Stress Tests** section of this app for structured versions."
    ]}
  ],
  challenge: "Choose your most important capability (water, heat, or communication). Draw its dependency chain on paper at least four links deep, circle every single point of failure, and write one fix for each circle.",
  takeaways: ["Walk backward through dependencies until you hit things you don't control.", "Hunt single points of failure in equipment, people, place, and information.", "Use PACE: Primary, Alternate, Contingency, Emergency, each failing differently.", "Pre-mortems and red-teaming reveal gaps cheaply."],
  quiz: [
    { q: "Which pair offers the most meaningful redundancy for lighting?", o: ["Two identical flashlights using the same dead battery size", "A battery headlamp and a hand-crank light", "Two candles from the same box", "One flashlight and a spare bulb"], a: 1, why: "Different power sources fail differently, avoiding common-mode failure." },
    { q: "What does PACE stand for?", o: ["Plan, Act, Check, Evaluate", "Primary, Alternate, Contingency, Emergency", "Prepare, Adapt, Cooperate, Endure", "Priority, Access, Capacity, Energy"], a: 1, why: "Four layered options, each preferably failing differently." },
    { q: "A pre-mortem asks you to:", o: ["Assume the plan failed and explain why", "Review the plan for typos", "Calculate the budget", "Wait for the disaster to test it"], a: 0, why: "Imagining failure surfaces more problems than hopeful review." },
    { q: "Which is a 'common-mode failure'?", o: ["Primary and backup water both stored in the same garage that collapses", "Two different water sources in two locations", "A leaky bucket", "A forgotten birthday"], a: 0, why: "One event disables both layers." }
  ]
},
{
  id: "decisions", track: "mind", icon: "⚖️", minutes: 12,
  title: "Deciding Under Stress: Shelter, Leave, or Adapt",
  summary: "The hardest preparedness decision is often 'when do we act?' Learn to pre-decide it with triggers and clear defaults.",
  concept: "Under stress, thinking narrows. Make the hard decisions calmly now, write them as if-then triggers, and rehearse them.",
  sections: [
    { h: "What stress does to thinking", body: [
      "Under acute stress, working memory shrinks, fine motor skills decline, and people fall back on whatever they've practiced. That is why pilots, firefighters, and medics rehearse so heavily: the aim is for the right action to be the automatic one.",
      "For a household that means: **short** written plans, **simple** roles, **rehearsed** actions, and decisions pre-made wherever possible."
    ]},
    { h: "Shelter in place, evacuate, or adapt?", body: [
      "Three broad responses cover most situations:",
      { ul: [
        "**Shelter in place:** stay put. Usually right when leaving is more dangerous than staying (severe storms, hazardous material release outside, winter storms, civil disruption nearby), or when the home is safe and supplied.",
        "**Evacuate:** leave. Right when staying is more dangerous: wildfire approaching, flood, an official order, gas leak, structural damage, or lack of critical resources you can't replace.",
        "**Adapt:** stay but change how you live (ration water, consolidate to one warm room, change schedules) while the situation resolves."
      ]},
      { warn: "Follow official evacuation orders. Officials know about road conditions, fire behavior, and flood levels you can't see. Leaving early is nearly always safer than leaving late." }
    ]},
    { h: "Trigger points: if X, then Y", body: [
      "A **trigger** is a specific, observable condition tied to a pre-decided action. It removes agonizing. Examples:",
      { ul: [
        "\"If the power is out for more than 4 hours and it's below 25°F outside, we move everyone to the living room and start our cold-weather plan.\"",
        "\"If an evacuation **warning** is issued for our zone, we load the car and fill the tank. If an **order** is issued, we go immediately.\"",
        "\"If the tap water is declared unsafe or runs discolored, we switch to stored water and start rationing.\"",
        "\"If we haven't heard from [family member] by 8 p.m., we go to the backup contact plan.\""
      ]},
      "Good triggers are **observable** (a number, an official notice, a time), **specific**, and tied to **one clear action**. Write them in your family plan so no one has to improvise."
    ]},
    { h: "A quick decision loop: observe, orient, decide, act", body: [
      "The **OODA loop** (observe, orient, decide, act) was developed for fast-moving situations. For households, a simple version works:",
      { ol: [
        "**Observe:** What's actually happening? Get two independent sources of information.",
        "**Orient:** What does this mean for us? What resources and risks do we have?",
        "**Decide:** Choose the safest reasonable option. A good decision now beats a perfect decision too late.",
        "**Act, then re-observe:** Go and keep checking. Be willing to change course."
      ]},
      { deeper: { h: "Go deeper: reversible vs. irreversible decisions", body: [
        "Treat decisions differently by how reversible they are. **Reversible** decisions (turning the heater on, moving a car) can be made fast. **Irreversible** ones (leaving a home that may be looted or damaged, using your only fuel) deserve a moment of deliberate thought and, if possible, a second opinion. When in doubt, prefer reversible actions that keep options open, such as filling the car's tank, packing the bags, and staging at the door."
      ]}}
    ]},
    { h: "Drills: the only proven fix", body: [
      "You wouldn't trust a fire escape you've never walked. Run short drills: a **5-minute drill** (everyone to the meeting spot), a **15-minute go drill** (bags in the car, pets and papers collected), a **night drill** (lights off, find your shoes and flashlight). Time them. Fix what fails. Children especially need practice, because practice builds calm."
    ]}
  ],
  challenge: "Write three trigger statements for your household in the format 'If ___ then ___': one for sheltering in place, one for evacuating, and one for water or power loss. Share them with everyone in the household and time a 15-minute go drill this week.",
  takeaways: ["Stress narrows thinking; rehearsed, simple plans survive.", "Triggers convert hard judgments into pre-made decisions.", "Prefer reversible actions when uncertain; leave early when ordered.", "Drills reveal what planning cannot."],
  quiz: [
    { q: "A good trigger statement is:", o: ["Vague and flexible", "Observable, specific, and tied to one action", "Decided only when the event begins", "Kept secret from the family"], a: 1, why: "Observable and specific so there's no debate in the moment." },
    { q: "When an official evacuation order is issued for your area, you should:", o: ["Wait to see what neighbors do", "Leave promptly", "Shelter only if convenient", "Wait for conditions to worsen"], a: 1, why: "Officials see hazards you can't; leaving early is usually safer." },
    { q: "OODA stands for:", o: ["Observe, Orient, Decide, Act", "Organize, Operate, Defend, Assess", "Observe, Order, Delay, Adapt", "Overview, Options, Decision, Audit"], a: 0, why: "A fast, repeating loop of awareness and action." },
    { q: "Why run drills?", o: ["Practiced actions become automatic under stress", "They are required by law", "They replace supplies", "Plans never need rehearsal"], a: 0, why: "Under stress people default to what they've practiced." }
  ]
}
);
