RG.modules.push(
{
  id: "comms", track: "cap", icon: "📻", minutes: 14,
  title: "Communication: When the Phones Don't Work",
  summary: "A layered communication plan: from texting through radios to pre-arranged meeting times, plus how to stay informed.",
  concept: "Communication has two jobs: staying informed (receiving) and staying connected (sending). Plan both, with at least four layers that fail differently.",
  sections: [
    { h: "Why phones fail", body: [
      "Cell networks are designed for normal loads. In a crisis, everyone calls at once, towers lose power after their batteries and generators run out, and fiber lines get cut. Expect **voice calls to fail first**, **texts to work longer**, and in a widespread outage possibly nothing for days.",
      "Smartphones also need charge. A phone that you use for news, flashlight, and photos can drain in hours. **Battery discipline** matters: low-power mode, dim screen, airplane mode with periodic checks, and a power bank."
    ]},
    { h: "A PACE chain for communication", body: [
      { ol: [
        "**Primary:** voice call or video.",
        "**Alternate:** text messages (SMS), which use less bandwidth and queue until delivered. Messaging apps can work over Wi-Fi even when cellular is weak.",
        "**Contingency:** a different technology that doesn't rely on cell towers: **FRS/GMRS handheld radios**, **CB**, or **amateur (ham) radio**; satellite messengers or phone satellite messaging for remote areas.",
        "**Emergency:** a **pre-arranged plan**: meeting places, times, and notes left at agreed locations when nothing electronic works."
      ]}
    ]},
    { h: "Radios, plainly explained", body: [
      { ul: [
        "**FRS radios:** license-free, short range, simple, great for kids, neighbors, and groups. Range is usually a mile or so in neighborhoods, less in buildings; terrain matters more than advertised range.",
        "**GMRS radios:** more power and range with repeaters; in the United States, you need a **license from the FCC** (an individual license that covers family members). No exam is required.",
        "**Amateur (ham) radio:** exam required; offers very wide capability including regional and worldwide communication and trained community networks. Many emergency groups rely on ham operators.",
        "**CB radio:** license-free, vehicle-friendly, but crowded.",
        "**Weather radio and AM/FM radio:** receive-only, critical for information. Make sure at least one works on batteries or by hand crank."
      ]},
      { warn: "Check radio regulations in your country. Transmitting without a required license, or on restricted frequencies, can be illegal and can interfere with emergency services." },
      { deeper: { h: "Go deeper: build a network, not a radio", body: [
        "A radio is useless if no one else has one. The real capability is a **communication network**: neighbors with compatible radios, a set channel and schedule, and practice. Agree on a **check-in time** (for example, 10 minutes after the hour, or twice daily), a **channel and a backup channel**, and **simple procedures**. Practice monthly with a short drill. This is the heart of Tier 4: communication that serves the neighborhood, not only the household."
      ]}}
    ]},
    { h: "Getting information in", body: [
      "A battery or hand-crank radio receiving AM, FM, and NOAA Weather Radio is the cheapest dependable information tool. Know your local emergency broadcast stations. Keep the radio **tested and its batteries separate** (installed batteries can corrode).",
      "Also keep **paper maps** of your area and a printed list of key phone numbers and addresses. Navigation apps fail without data."
    ]},
    { h: "Operational habits", body: [
      { ul: [
        "**Keep messages short and clear.** Say who, where, status, needs.",
        "**Use plain language**, not slang or codes that confuse others.",
        "**Limit transmissions** to conserve battery and to keep channels free for urgent traffic.",
        "**Know what you will not transmit:** avoid broadcasting your supplies, address, and that you're away, in open channels.",
        "**Keep a log** of messages and times. Memory fails under stress."
      ]}
    ]}
  ],
  challenge: "Run a communication drill: tell everyone in the household that in 10 minutes, you'll test the plan with phones 'down'. Where do you meet, and who contacts the out-of-area person? If you own radios, test their actual range between your home and a friend's.",
  takeaways: ["Calls fail first; texts survive longer; some outages stop everything.", "Layer: call, text, independent radio, pre-arranged meeting plan.", "A radio network of people is the capability, not the device.", "Keep a tested battery or hand-crank radio, plus paper maps and numbers."],
  quiz: [
    { q: "During a large event, which usually works longer?", o: ["Voice calls", "Text messages", "Video calls", "Streaming"], a: 1, why: "Texts use little bandwidth and queue until delivered." },
    { q: "In the United States, GMRS use requires:", o: ["An FCC license", "Nothing", "A passport", "A ham exam"], a: 0, why: "GMRS requires a license, but no exam." },
    { q: "A radio is only useful if:", o: ["It's expensive", "Others you need to reach also have compatible radios and a plan", "It looks tactical", "It's loud"], a: 1, why: "Communication is a network, not a device." },
    { q: "Best way to store a radio's batteries?", o: ["Installed all the time", "Tested, and stored separately or checked regularly", "In a hot car", "Wet"], a: 1, why: "Installed batteries can corrode and fail." }
  ]
},
{
  id: "shelter", track: "cap", icon: "🏠", minutes: 14,
  title: "Shelter and Thermal Safety: Staying Warm, Cool, and Safe",
  summary: "Exposure is the fastest killer. Learn to keep one room livable, dress for the climate, and know when to leave.",
  concept: "Shelter is more than a roof: it's maintaining a livable body temperature and structural safety. Shrink the space, layer the insulation, and know your exit.",
  sections: [
    { h: "The body is the thing you're protecting", body: [
      "Humans lose heat through conduction, convection, radiation, evaporation, and breathing. Wind, wetness, and wet clothing accelerate losses. In heat, the body struggles to shed heat when humidity is high and air is still.",
      "Both extremes are dangerous: **hypothermia** can occur even in cool, wet conditions above freezing, and **heat illness** can progress from cramps to exhaustion to heat stroke, which is a medical emergency."
    ]},
    { h: "Cold: shrink, insulate, layer", body: [
      { ul: [
        "**Shrink the space:** pick one small, interior room, close doors, and hang blankets over doorways and windows. Body heat from several people helps.",
        "**Insulate from the ground:** sleeping pads and mattresses matter, as cold floors drain heat.",
        "**Layer clothing:** a base layer that wicks, an insulating middle layer (wool or fleece), and a wind-resistant outer layer. Wear a **hat**; keep feet and hands covered.",
        "**Stay dry:** wet clothing steals heat quickly. Change damp socks.",
        "**Use rated sleeping bags and wool blankets.** Check temperature ratings and compare against your coldest expected night.",
        "**Eat and drink:** the body needs fuel and hydration to generate heat.",
        "**Protect pipes** during deep cold by dripping taps and opening cabinet doors; know how to shut off the main water valve."
      ]},
      { warn: "Signs of hypothermia include shivering that becomes uncontrolled, confusion, slurred speech, drowsiness, and clumsiness. Get the person warm and dry, and **call emergency services**. Do not rub frostbitten skin." }
    ]},
    { h: "Heat: cool the body, not just the room", body: [
      { ul: [
        "**Hydrate** regularly, and add electrolytes if sweating heavily.",
        "**Go low and shaded:** lower floors and basements are cooler. Close curtains on sunlit windows.",
        "**Cool the body:** wet cloths on the neck, wrists, and face; cool (not icy) showers; fans help by moving air, but when air temperature is very high, fans alone may not prevent heat illness.",
        "**Limit exertion** to early morning and evening.",
        "**Wear light, loose, light-colored clothing**, and a hat.",
        "**Check on people at higher risk:** older adults, infants, people with chronic illness, and anyone without cooling."
      ]},
      { warn: "Heat stroke signs: very high body temperature, hot red or dry skin, confusion, fainting, rapid pulse. Call emergency services immediately and cool the person quickly while waiting. Never leave children or pets in a parked car." }
    ]},
    { h: "Is the building safe?", body: [
      "After earthquakes, storms, floods, or fires, structural safety comes first. Warning signs: new cracks in walls or foundation, doors and windows that suddenly jam, leaning walls, a smell of gas, sparking wires, or water damage near electrical systems.",
      { ul: [
        "If you smell gas, hear a hissing, or suspect a leak: **leave immediately**, don't use switches or phones inside, and call from a safe distance.",
        "Turn off utilities **only if you know how and it is safe**, and only the utility that's a risk.",
        "Don't enter damaged buildings or areas under floodwater. Floodwater can hide hazards and may be electrified or contaminated."
      ]}
    ]},
    { h: "Shelter-in-place basics", body: [
      "Some events (a chemical release, severe air pollution, or wildfire smoke) call for sealing a room: close and lock windows and doors, turn off fans and air handling, bring everyone and pets in, and follow local instructions. Plastic sheeting and tape can seal vents in a pinch, and an **N95-type respirator** helps with smoke and dust. For wildfire smoke, a **HEPA purifier** or a DIY box-fan filter in a sealed room reduces particles."
    ]},
    { h: "Know when to leave", body: [
      "If you can't keep every person safe in your shelter, whether from cold, heat, damage, or lack of medical support, leave early and go to a **warming or cooling center**, a friend or relative's home, or an official shelter. Put this into your trigger statements (see Deciding Under Stress)."
    ]}
  ],
  challenge: "Create a 'warm room' plan: choose the room, list what you'd move into it (bedding, light, water, a safe heat source if you have one), and test a night in it during a cool evening with the heating off if safe and everyone is healthy.",
  takeaways: ["Protect core body temperature: it's the fastest threat.", "In cold: shrink the space, insulate from the floor, layer, stay dry, cover head and extremities.", "In heat: hydrate, go low and shaded, cool the body; know heat-stroke signs.", "If you can't keep people safe at home, leave early."],
  quiz: [
    { q: "A key step to keep a room warm in a power outage:", o: ["Heat the whole house", "Shrink the space to one small interior room and insulate openings", "Open all windows", "Use the oven"], a: 1, why: "A smaller space is easier to warm with body heat and insulation." },
    { q: "Which is a sign of heat stroke?", o: ["Confusion and hot, red or dry skin", "Mild sweating", "Cold hands", "Hunger"], a: 0, why: "Heat stroke is a life-threatening emergency." },
    { q: "If you smell natural gas inside:", o: ["Flip switches to find it", "Leave immediately and call from a safe distance", "Light a candle to check", "Open the fridge"], a: 1, why: "Avoid ignition sources; leave and call." },
    { q: "Why layer clothing?", o: ["It traps air and can be adjusted as conditions change", "It looks nice", "It's heavier", "It avoids needing a hat"], a: 0, why: "Layers insulate and allow temperature control." }
  ]
},
{
  id: "medical", track: "cap", icon: "🩹", minutes: 15,
  title: "First Aid and Medical Readiness",
  summary: "The skills and supplies that matter in the first minutes, plus how to protect chronic-care needs when the system is strained.",
  concept: "In the first minutes, the people on the spot are the first responders. Learn a few high-value skills well, and plan for ongoing medical needs before they become urgent.",
  sections: [
    { h: "Training beats supplies", body: [
      "A first aid kit helps only if someone knows how to use it. The highest-value training: **CPR and AED use**, **Stop the Bleed** (bleeding control), **basic first aid**, and, where available, a **wilderness first aid** or **CERT** course. Take these from certified providers such as the American Red Cross, American Heart Association, fire departments, or local health organizations. Refresh every couple of years.",
      { warn: "This app is educational and does not replace training or professional care. **In any emergency, call your local emergency number (911 in the United States) first,** and follow dispatcher instructions." }
    ]},
    { h: "Life-threatening priorities", body: [
      "Emergency responders focus on a short list of problems that kill quickly. Understand each, and get trained in the response:",
      { ol: [
        "**Severe bleeding:** apply **firm, direct pressure** with clean cloth or gauze and keep it there. For limb bleeding that doesn't stop, a **commercial tourniquet** applied correctly is lifesaving. Learn its use in a Stop the Bleed class.",
        "**Not breathing or no pulse:** call emergency services, start **chest compressions** (hands-only CPR for adults, with a trained response for infants and children), and use an **AED** if available. Follow the AED's voice prompts.",
        "**Choking:** back blows and abdominal thrusts or the age-appropriate method taught in first aid training.",
        "**Shock, burns, and fractures:** keep the person still, warm, and supported; cool burns with cool (not ice) running water for several minutes; immobilize suspected fractures.",
        "**Allergic reactions (anaphylaxis):** use prescribed epinephrine auto-injectors immediately and call emergency services."
      ]}
    ]},
    { h: "Build a useful first aid kit", body: [
      "A kit should match your household and your training. Common contents: adhesive bandages in several sizes, sterile gauze pads and rolls, medical tape, elastic bandages, trauma shears, nitrile gloves, tweezers, a thermometer, antiseptic wipes, antibiotic ointment, burn dressings, a CPR face shield, instant cold packs, a tourniquet (with training), pain and fever relievers, antihistamines, and any personal medications. Include a **printed first aid reference**.",
      { tip: "Check expiration dates each season. Keep a smaller kit in each vehicle and a larger one at home, and make sure everyone knows where they are." }
    ]},
    { h: "Chronic conditions and medications", body: [
      "About half of Americans take a prescription medicine daily, and an emergency can interrupt refills. Plan ahead:",
      { ul: [
        "Ask your doctor or pharmacist about keeping an **emergency supply** (such as a week or more) and how your insurance handles early refills.",
        "Keep a **written list** of medications, doses, conditions, allergies, and doctors in your go-bag and phone.",
        "Know **storage requirements** (some medicines need refrigeration) and have a cooler plan, since refrigerated items like insulin may have specific outage guidance. Ask your pharmacist.",
        "For **powered medical devices** (oxygen concentrators, CPAP, dialysis, wheelchairs), register with your utility and local emergency management if they offer programs, and plan backup power or an alternate location.",
        "Keep glasses, hearing aid batteries, and mobility aids in the go-bag."
      ]},
      "Don't change doses or stop medication without medical advice. Discuss an emergency plan at your next appointment."
    ]},
    { h: "Mental health and morale", body: [
      "Stress, fear, and fatigue are normal, and they affect decisions. Protect people with **routines, sleep, food, water, and information**. Give children age-appropriate explanations and small jobs. Include comfort items, games, and books in the kit. Watch for signs of overwhelming distress in yourself and others, and seek help from trusted people and professionals when needed."
    ]},
    { h: "When medical help is delayed", body: [
      "In large disasters, ambulances may be delayed and hospitals overwhelmed. Know your **nearest alternatives**: urgent care, clinics, and neighbors with medical training. The Community module shows how to identify those skills before you need them. Always seek professional care for serious injuries and illness as soon as it's possible."
    ]}
  ],
  challenge: "Book a CPR/AED or Stop the Bleed class this month. Then check every medication in your household: how many days of supply do you have, what are the storage needs, and who needs a backup plan for power?",
  takeaways: ["Training is the highest-value medical preparation.", "Know the life threats: severe bleeding, no breathing, choking, shock, anaphylaxis.", "Plan medication supply, storage, and powered devices before an emergency.", "Call emergency services first; this app does not replace professional care."],
  quiz: [
    { q: "For severe bleeding, the first action is to:", o: ["Apply firm, direct pressure and call for help", "Wash it for 10 minutes", "Elevate and wait", "Give food"], a: 0, why: "Direct pressure is the foundation of bleeding control." },
    { q: "Best way to prepare for an interruption in prescriptions?", o: ["Hope for the best", "Ask your doctor or pharmacist about an emergency supply and keep a written list", "Take more than prescribed", "Share medications with neighbors"], a: 1, why: "Plan with professionals; don't change doses on your own." },
    { q: "Which investment improves medical readiness most?", o: ["Training in CPR and bleeding control", "A bigger bag", "More tape", "A louder whistle"], a: 0, why: "Skills let you use supplies effectively." },
    { q: "In an emergency you should:", o: ["Call your local emergency number first and follow instructions", "Wait to see if it improves", "Post online", "Drive in a panic"], a: 0, why: "Professional help and dispatcher guidance come first." }
  ]
},
{
  id: "community", track: "scale", icon: "🏘️", minutes: 16,
  title: "From Family to Neighborhood: Building a Community Plan",
  summary: "How to turn a prepared household into a resilient neighborhood: skills maps, roles, check-ins, and mutual aid.",
  concept: "The strongest plan includes your neighbors. In most disasters, the first help comes from the people next door, so the quality of that network sets how well everyone does.",
  sections: [
    { h: "Why neighborhoods matter", body: [
      "After large events, professional responders are stretched thin, and the first hours and days belong to neighbors. Studies of disasters repeatedly find that communities with strong social ties recover faster and lose fewer lives. A household with two weeks of supplies helps a neighbor who has none for a day, and a neighbor who is a nurse or an electrician or has a chainsaw helps you in return.",
      "Community resilience is **not** about stockpiling for everyone. It's about knowing who has what skills, who needs extra help, and how you'll find each other."
    ]},
    { h: "Step 1: Know your neighbors", body: [
      "It sounds simple and it's the hardest step. Start small: introduce yourself to the households on each side and across the street, exchange phone numbers, and share a simple preparedness conversation. A potluck or block gathering counts as preparedness work.",
      { tip: "A natural opener: \"I'm putting together a simple emergency contact list for our street. Would you be willing to share a phone number?\" Offer to share yours first." }
    ]},
    { h: "Step 2: Map skills and resources", body: [
      "Make a simple **skills and resources inventory** (voluntary, and only what people are comfortable sharing). Useful categories:",
      { ul: [
        "**Medical and care:** nurses, EMTs, doctors, caregivers, veterinarians.",
        "**Communication:** amateur radio operators, people with satellite or radio equipment, translators.",
        "**Building and repair:** electricians, plumbers, carpenters, mechanics, welders.",
        "**Equipment:** generators, chainsaws, ladders, tarps, trailers, water storage, solar panels.",
        "**Organization and care:** childcare, cooking, leadership, counseling, teachers.",
        "**Local knowledge:** who knows the water shutoffs, hazardous spots, or the older residents."
      ]},
      "The **Community Plan Builder** in this app helps you record this on the device, with a printable summary."
    ]},
    { h: "Step 3: Identify who needs extra help", body: [
      "Every neighborhood has people more vulnerable in emergencies: older adults living alone, people with disabilities or medical devices, families with infants, and those without cars or phones. Ask permission before recording anything about anyone's needs, protect privacy, and share only with those who need to know.",
      "A simple, respectful tool: a **\"Help / OK\" card** in the window. Green side out means we're OK; red side out means we need help. Neighbors check on each house after an event."
    ]},
    { h: "Step 4: Roles and a gathering point", body: [
      "Agree on a **neighborhood gathering point** (a park, a cul-de-sac, a church lot) and a few simple roles. A lightweight structure inspired by community response programs:",
      { ul: [
        "**Coordinator (and backup):** keeps the contact list; leads check-ins.",
        "**Safety/utilities:** knows how to check for gas leaks, downed wires, and hazards, and shares safe procedures.",
        "**Medical and care:** pools first aid supplies and trained people, and prioritizes the vulnerable.",
        "**Communication:** runs the radio net, relays information in and out.",
        "**Supplies and shelter:** tracks shared resources, organizes space for those displaced.",
        "**Welfare checks:** visits each household using the Help/OK approach."
      ]}
    ]},
    { h: "Step 5: Practice together", body: [
      "Hold a short annual **neighborhood drill**: a 30-minute exercise where people gather at the meeting point, check the contact list, test radios, and practice a welfare check on the street. Pair it with a social event. Programs such as **CERT** and neighborhood-organizing programs (many fire departments and emergency management offices offer them, such as \"Map Your Neighborhood\" in some states) provide ready-made materials and training."
    ]},
    { h: "Mutual aid, not just stockpiles", body: [
      "Resilient communities share **more than supplies**: time, skills, trust, and information. Think about how you'd share a generator for a freezer, pool water treatment, run a communal kitchen, or organize childcare. Decide in advance the boundaries of what you can offer, and how you'd handle requests, so that kindness stays sustainable."
    ]}
  ],
  challenge: "This month, introduce yourself to three neighbors and exchange phone numbers. Start your Community Plan Builder with those names and one skill or resource each person has volunteered.",
  takeaways: ["Neighbors are the first responders in the first hours and days.", "Know your neighbors; map skills and resources; identify who needs help respectfully.", "Use simple roles, a gathering point, and a Help/OK card system.", "Practice annually; community resilience is built on trust."],
  quiz: [
    { q: "The most important first step to community resilience?", o: ["Stockpile for the whole street", "Get to know your neighbors", "Buy radios", "Wait for officials"], a: 1, why: "Trust and relationships power everything else." },
    { q: "A Help/OK card is:", o: ["A simple signal for whether a household needs help", "A credit card", "A radio code", "A medical record"], a: 0, why: "It speeds welfare checks after an event." },
    { q: "When recording neighbors' needs you should:", o: ["Ask permission and protect privacy", "Post on social media", "Guess", "Share with everyone"], a: 0, why: "Respect and privacy keep trust." },
    { q: "Community resilience is mostly about:", o: ["Skills, relationships, and information sharing", "Hoarding", "Individual survival only", "Avoiding neighbors"], a: 0, why: "Shared capability beats isolated stockpiles." }
  ]
},
{
  id: "sustain", track: "scale", icon: "🔄", minutes: 12,
  title: "Stress-Test and Sustain: Making Preparedness Last",
  summary: "How to test your plan with escalating exercises, keep it current, and avoid burnout and the fear trap.",
  concept: "A plan you haven't tested is a hypothesis. Test in escalating steps, fix what breaks, and build a sustainable rhythm.",
  sections: [
    { h: "The exercise ladder", body: [
      "Emergency managers use progressive exercises: from discussion to full-scale tests. You can do the same at home:",
      { ol: [
        "**Tabletop (30 minutes):** talk through a scenario at the kitchen table. Use the Stress Tests section in this app.",
        "**Walk-through:** physically go through the steps: where's the shutoff, where does the go-bag live, how do we leave.",
        "**Drill:** time a specific action, such as a 15-minute evacuation or a night-time exit.",
        "**Functional test:** run one capability for real: cook a meal on the emergency stove, treat water, charge phones from the power station, use the bucket toilet.",
        "**Full-scale test:** a weekend 'lights-out': the main breaker off, no running water except stored, no grid. Do it when it's safe and everyone is willing."
      ]}
    ]},
    { h: "The lights-out weekend", body: [
      "The single most revealing test is living on your stored resources for 24 to 72 hours. Before you start, agree on **safety rules** (a stop word, medical needs honored, CO alarms working, exit conditions). Afterward, hold a quick debrief:",
      { ul: ["What worked?", "What surprised us?", "What did we run out of first?", "What did we wish we'd practiced?", "What are the top three fixes?"] },
      { tip: "Treat it as a family adventure, not a crisis simulation. Kids who experience a cozy, successful practice become calmer and more capable in a real event." }
    ]},
    { h: "Learn from failure faster than the world teaches it", body: [
      "Every failed test is a gift: you found it cheaply. Write failures down and fix the highest-value ones first. Re-test the fix. An **after-action review** with three questions is powerful: *What was supposed to happen? What actually happened? What will we change?*"
    ]},
    { h: "Maintain with a rhythm", body: [
      { ul: [
        "**Monthly (10 minutes):** check flashlight batteries, top off the fuel tank, glance at kit status.",
        "**Quarterly:** rotate food and water as needed, test radios, check medications.",
        "**Twice a year:** review the family plan; swap seasonal items; update contacts; run a drill.",
        "**Yearly:** full test (lights-out), review insurance, update documents, re-check hazards, and refresh training."
      ]},
      "Tie it to existing dates (clock changes, birthdays, the start of winter) so it becomes habit. The app's checklists keep track of what's done."
    ]},
    { h: "Preparedness without fear", body: [
      "Preparedness works best when it replaces anxiety with competence. If you notice dread driving your decisions, scale back, pick one next action, and remember the goal is calm capability. Prepare in **proportion** to your risks, and enjoy ordinary life. A prepared household is not waiting for disaster; it is simply less afraid of it."
    ]},
    { h: "Where to go next", body: [
      "Use the **Benchmarks** to pick your next rung, the **Kit Builder** to find gaps, the **Hazard Guides** for situation-specific checklists, and the **Community Plan Builder** to widen the circle. Take a hands-on class, and join or start a neighborhood group. Training and relationships are the investments that never expire."
    ]}
  ],
  challenge: "Schedule your first full lights-out test on the calendar (a safe weekend within 90 days). Write the three safety rules and the debrief questions on the plan.",
  takeaways: ["Test in escalating steps: tabletop, walk-through, drill, functional, full-scale.", "A debrief turns every test into an improvement.", "Maintain on a rhythm: monthly, quarterly, twice a year, yearly.", "Prepare in proportion and keep it calm."],
  quiz: [
    { q: "What's the first step of the exercise ladder?", o: ["A full-scale blackout", "A tabletop discussion of a scenario", "Buying gear", "Waiting"], a: 1, why: "Start cheap and low-risk, then escalate." },
    { q: "An after-action review asks:", o: ["What was supposed to happen, what happened, what will we change?", "Who is to blame?", "How much did we spend?", "What's next on TV?"], a: 0, why: "Focus on learning, not blame." },
    { q: "Before a lights-out weekend you should:", o: ["Agree on safety rules and exit conditions", "Hide it from family", "Skip alarms", "Do it in a storm"], a: 0, why: "Tests must be safe and consensual." },
    { q: "How often should you do a full test?", o: ["Yearly", "Never", "Every decade", "Only after disaster"], a: 0, why: "A yearly full test keeps the plan alive." }
  ]
}
);
