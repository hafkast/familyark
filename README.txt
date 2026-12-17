ReadyGround - installable emergency preparedness learning app (PWA)

HOW TO PUT IT ON A PHONE
1. Upload this whole folder to any free static host that serves over HTTPS:
   - Cloudflare Pages, Netlify (drag-and-drop the folder), or GitHub Pages.
2. Open the resulting https:// address on the phone.
   - iPhone (Safari): Share > Add to Home Screen.
   - Android (Chrome): menu > Install app.
3. After the first load it works fully offline.

TO TEST ON A COMPUTER: in this folder run  python3 -m http.server 8000  then open http://localhost:8000

EDITING CONTENT
- content1.js..content4.js: lessons and quizzes
- content5.js: benchmarks, kit items, hazard guides, stress tests
- After any change, edit CACHE in sw.js (e.g. readyground-v2) so phones pick up the update.

--- Update (v3, 2026-11-20) ---
New: Lessons library (Home tile, Learn tab button, #lib). 26 full lessons in English and Spanish with a language toggle, built-in quizzes, offline support.
New: first-launch notice and About-page notice (EN/ES).
Files added: lessons_en.js, lessons_es.js. Service worker cache is now readyground-v3.
Reader view shows lesson text, challenge, takeaways and quiz only. Sources and author notes are not shown.
Languages: English and Spanish only (Samoan dropped 2026-11-20). Not yet done: native-speaker review of the Spanish.

v5: lesson progress (read marks, best quiz score, Home count), text size A-/A+, print a lesson, jump-to-section menu.

v6: landing pages (Start here) on Learn, Ladder, Build, Guides tabs and 5 lesson-group pages (#libg-...), EN/ES, collapsible. Library now organized by 5 groups. landing.js added. Cache v6.

v7: capability landing pages (Start here) on each of the 9 Ladder capability pages, EN/ES, plus full-lesson links per capability. Library lesson order fixed (A, B core, B household, C, D). landing.js now has 18 pages. Cache v7.

v8 (2026-11-30) - red-team fixes
- Safety numbers aligned everywhere: 16 drops bleach per gallon (clear water; strain cloudy water first), boil 3 min above 5,000 ft.
- One lesson system on Home ("Lessons read x / 26"); old 17 modules renamed "Short idea guides".
- New: Help now page (#help, red button on every screen), Start in 5 minutes card, Simple mode (8 lessons, read aloud, 3-question quiz), Kids' corner (#kids, 10 cards + quiz).
- Accessibility: global text size (A-/A+ on Home), skip link, page title + focus on route change, quiz feedback announced, heading order, table keyboard access, dark-mode button contrast, bigger tabs and tap targets, html lang follows language.
- Spanish interface: tabs, headings, tiles, Ladder, Build, Guides, About, hazard list. Still English: old idea-guide bodies, benchmark checklists, Kit/Family/Community tool fields, hazard guide bodies, stress scenarios, Church resources, Sources paragraph (a banner says so).
- Backup: Download backup file / Restore from file. Install steps card on Home.
- Cache name readyground-v8. New files: simple.js, es_ui.js.

v9: renamed to Family Ark for testers only (name check found overlaps: FamilyArk document vault app, 'The Ark' apps, ARK OF SAFETY trademark filing). Re-check before any public release. Storage key unchanged so data persists. Cache familyark-v9.

v10 (2026-11-30): Print or save my plans page (#print). Filled-in binder (family plan, community plan, readiness checklist, kit lists, autonomy numbers, ICE cards), individual prints, blank worksheets (family, community, ICE, readiness, kit), PDF-saving steps for iPhone/Android/computer, backup reminder. Printed plan tables now have column headings. Cache familyark-v10.

v11 (2026-12-01): Documents Vault (#vault, EN/ES): 54-item checklist of important papers by category, starred hardest-to-replace items, progress, where-my-copies-are fields, safe-storage tips (encrypt, two copies, 6-12 month refresh), print filled/blank checklist and blank drive index; added to binder and Print page. Cache familyark-v11.

v12 (red-team fixes)
- Help now: 18 cards (added heart attack, stroke, choking, CPR, severe allergy, fire when you cannot get out, tornado, wildfire evacuation, extreme heat, extreme cold). Wording checked against Red Cross, AHA, CDC and American Stroke Association pages. Spanish needs native review.
- Home: plain-language, 3 big buttons (Help now, Start in 5 minutes, My plan), Start here picker (#here), More section.
- A- / A+ in the header on every page; bigger Help buttons; no sideways scroll at 320px with largest text.
- Lessons: labels (Hook/Summary) removed; notices moved to the end; friendly track labels.
- About: Erase moved to its own section at the bottom with stronger confirm; Send feedback; last-reviewed line.
- Backup reminder on Family Plan; Get-the-app print card; read aloud on Help now, Kids, Teens.
- Teens corner (#teens, 8 cards + 5 quiz); Kids quiz now 13 questions.
- Service worker cache: familyark-v12.

v13: Practice scenarios (#missions) with Mission 1 "The Message Didn't Go Through" (EN/ES); 8 "Things we did" milestones (Home + Print binder); soft "days practiced" counter (no streaks). Spanish is unreviewed by a native speaker.

v14: House picture (8 pieces, one per "Things we did" milestone) on Home; Family binder page (#binder, 5 sections) with printable fill-in pages. Spanish unreviewed by a native speaker.

v15: Welcome card on Home (first launch, after the notice) and "How this works" page (#how, "?" in header, link in Home footer). EN/ES; Spanish unreviewed by a native speaker.

v16 (2026-12-14, red-team fixes, four batches)
- Data safety: bad or old backups no longer crash the app (restore is checked and filled with defaults); wrong-type saved data is repaired on load; damaged data is kept as a downloadable copy; a safety screen replaces a blank page if a page fails; storage.persist() asked for; backup reminder on Home (10+ filled fields, none in 30 days, 7-day snooze); update bar when a new version is ready; service worker split into must-have and optional files.
- Honesty and wording: Help cards show "Last checked: December 2026" and a first-aid-course/doctor disclaimer; vault warns not to type passwords, bank or ID numbers; "Planned X of 8 / Practiced Y of 8" on the house and binder, with "We practiced this" boxes and a Revisit chip after 180 days.
- Reach and polish: Privacy page (#privacy), Share button and QR code (About and Print), install steps for iPhone and Android, Tester sheet on Print, reduced-motion CSS.
- Region: "Where you live" setting (Utah / Other). Other adds banners on hazards and Help and swaps 911 wording outside the number rows.
- Spanish: Family, Kit, Community, Autonomy, Stress (all 8 scenarios) and Church pages are now translated (new file es_tools.js). They show a "Borrador" note: not yet reviewed by a native speaker. Still English: hazard guide bodies, benchmark checklists, old idea-guide bodies, Sources paragraph (banner says so).
- Not built: two new missions (scripts need a separate approval round), vault passcode encryption.
- Cache name familyark-v16. New file: es_tools.js (upload it too).

v17 (2026-12-17, Home redesign by Patrick + fixes)
- New Home: foothills hero image (home-foothills.webp) with the house, Planned / Practiced counters, one featured scenario or at-home mission, My plan and Personalize buttons; the rest of the old Home is under "Readiness overview". Scenario ends by choosing an at-home mission (#task-<id>) with a "We did it" button.
- Fix: "Practiced" can now be raised from the mission page (new "We practiced this" button, with Undo), and Home shows a one-line explanation of Planned vs Practiced plus a "Practice together" link to the next planned-but-not-practiced mission.
- Fix: screen-reader line "N of 8 planned, X of 7 practiced" on Home (visually hidden).
- Cache name familyark-v17b. New file: home-foothills.webp (upload it too).
