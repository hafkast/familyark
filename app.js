(function () {
"use strict";
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const KEY = "readyground.v1";
let mem = null;
function isObj(x) { return !!x && typeof x === "object" && !Array.isArray(x); }
const OBJK = ["ms", "mp", "mdone", "quiz", "bench", "kit", "kitDays", "ld", "lc", "lb", "family", "community", "stress", "refl", "s5", "kid", "pick"];
const NUMD = { hh: { people: 4, pets: 0 }, auto: { people: 4, water: 0, kcal: 0, meds: 7 } };
function norm(o) {
  const s = isObj(o) ? o : {};
  OBJK.forEach(k => { if (!isObj(s[k])) s[k] = {}; });
  if (!isObj(s.vault)) s.vault = {};
  if (!isObj(s.vault.c)) s.vault.c = {};
  ["d1", "d2", "rf"].forEach(f => { if (typeof s.vault[f] !== "string") s.vault[f] = ""; });
  Object.keys(NUMD).forEach(k => { if (!isObj(s[k])) s[k] = {}; Object.keys(NUMD[k]).forEach(f => { if (typeof s[k][f] !== "number" || !isFinite(s[k][f])) s[k][f] = NUMD[k][f]; }); });
  s.days = Array.isArray(s.days) ? s.days.filter(d => typeof d === "string") : [];
  if (typeof s.fs !== "number" || !isFinite(s.fs)) s.fs = 0;
  if (s.lang !== "en" && s.lang !== "es") delete s.lang;
  if (s.region !== "ut" && s.region !== "other") delete s.region;
  s.simple = !!s.simple;
  return s;
}
function load() {
  try {
    const r = localStorage.getItem(KEY);
    if (r) { try { return JSON.parse(r); } catch (e) { try { if (!localStorage.getItem(KEY + ".damaged")) localStorage.setItem(KEY + ".damaged", r); } catch (e2) {} return {}; } }
  } catch (e) {}
  return mem || {};
}
let S = norm(load());
let PERST = false;
function save() { mem = S; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} if (!PERST) { PERST = true; try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) {} } }

const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");
function body(items) {
  return items.map(b => {
    if (typeof b === "string") return `<p>${md(b)}</p>`;
    if (b.ul) return `<ul>${b.ul.map(x => `<li>${md(x)}</li>`).join("")}</ul>`;
    if (b.ol) return `<ol>${b.ol.map(x => `<li>${md(x)}</li>`).join("")}</ol>`;
    if (b.tip) return `<div class="note tip"><b>Tip</b>${md(b.tip)}</div>`;
    if (b.warn) return `<div class="note warn"><b>Safety</b>${md(b.warn)}</div>`;
    if (b.callout) return `<div class="note big">${md(b.callout)}</div>`;
    if (b.deeper) return `<details class="deeper"><summary>${esc(b.deeper.h)}</summary>${body(b.deeper.body)}</details>`;
    return "";
  }).join("");
}

/* ---------- derived data ---------- */
function capStats(c) {
  let tot = 0, done = 0, level = 0, ok = true;
  for (let t = 1; t <= 4; t++) {
    const items = c.tiers[t] || [];
    const d = items.filter((_, i) => S.bench[`${c.id}.${t}.${i}`]).length;
    tot += items.length; done += d;
    if (ok && d === items.length) level = t; else ok = false;
  }
  return { tot, done, pct: tot ? Math.round(100 * done / tot) : 0, level };
}
function overall() {
  const st = RG.capabilities.map(c => ({ c, s: capStats(c) }));
  const pct = Math.round(st.reduce((a, x) => a + x.s.pct, 0) / st.length);
  const weakest = st.slice().sort((a, b) => a.s.level - b.s.level || a.s.pct - b.s.pct)[0];
  const minLevel = Math.min(...st.map(x => x.s.level));
  return { st, pct, weakest, minLevel };
}
function nextStep(c) {
  for (let t = 1; t <= 4; t++) {
    const items = c.tiers[t] || [];
    for (let i = 0; i < items.length; i++) if (!S.bench[`${c.id}.${t}.${i}`]) return { t, i, text: items[i] };
  }
  return null;
}

const QRSVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 33 33" width="170" height="170" role="img" aria-label="QR code for hafkast.github.io/familyark" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path stroke="#000" d="M2 2.5h7m1 0h4m3 0h1m1 0h3m2 0h7m-29 1h1m5 0h1m1 0h2m1 0h1m2 0h1m1 0h1m1 0h1m1 0h1m1 0h1m5 0h1m-29 1h1m1 0h3m1 0h1m2 0h2m2 0h1m1 0h1m6 0h1m1 0h3m1 0h1m-29 1h1m1 0h3m1 0h1m1 0h2m2 0h1m4 0h1m4 0h1m1 0h3m1 0h1m-29 1h1m1 0h3m1 0h1m2 0h1m3 0h3m3 0h1m2 0h1m1 0h3m1 0h1m-29 1h1m5 0h1m4 0h1m2 0h1m4 0h2m1 0h1m5 0h1m-29 1h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7m-21 1h2m1 0h1m1 0h3m1 0h2m-19 1h1m1 0h2m1 0h3m1 0h3m1 0h8m1 0h1m2 0h1m1 0h2m-28 1h4m3 0h3m1 0h1m3 0h9m3 0h1m-29 1h2m4 0h4m4 0h1m3 0h1m1 0h1m3 0h1m1 0h2m-28 1h1m1 0h3m2 0h1m5 0h4m1 0h2m1 0h2m1 0h1m3 0h1m-29 1h1m3 0h1m1 0h3m2 0h1m3 0h5m5 0h2m-27 1h5m3 0h2m3 0h1m1 0h2m2 0h1m1 0h2m3 0h3m-29 1h1m5 0h3m1 0h2m2 0h1m2 0h3m2 0h1m1 0h1m1 0h3m-28 1h4m4 0h3m1 0h1m1 0h1m4 0h1m1 0h3m2 0h1m-28 1h2m1 0h2m1 0h4m1 0h2m5 0h1m2 0h1m1 0h3m1 0h1m-27 1h3m1 0h1m3 0h3m1 0h1m1 0h1m4 0h2m1 0h1m1 0h3m-28 1h1m2 0h1m2 0h2m1 0h1m1 0h1m3 0h3m2 0h1m2 0h2m1 0h1m-24 1h1m1 0h1m1 0h2m2 0h2m4 0h1m2 0h1m2 0h1m2 0h1m-26 1h4m1 0h2m1 0h2m1 0h2m1 0h1m1 0h2m1 0h7m-19 1h3m1 0h3m1 0h1m1 0h1m1 0h1m3 0h5m-29 1h7m1 0h1m2 0h3m3 0h1m1 0h2m1 0h1m1 0h2m1 0h1m-28 1h1m5 0h1m1 0h2m2 0h1m5 0h1m1 0h1m3 0h2m2 0h1m-29 1h1m1 0h3m1 0h1m7 0h1m2 0h1m2 0h5m1 0h1m-27 1h1m1 0h3m1 0h1m1 0h1m1 0h1m3 0h3m2 0h1m3 0h3m2 0h1m-29 1h1m1 0h3m1 0h1m1 0h1m2 0h4m3 0h1m4 0h1m2 0h1m1 0h1m-29 1h1m5 0h1m7 0h2m4 0h1m1 0h1m1 0h2m1 0h1m-28 1h7m1 0h2m1 0h2m1 0h2m2 0h3m1 0h3m2 0h1"/></svg>';
/* ---------- views ---------- */
const V = {};
V.crash = () => { const es = LG() === "es"; return `<section class="card warn-card" role="alert"><h1>${es ? "Algo salió mal con su plan guardado." : "Something went wrong with your saved plan."}</h1><p>${es ? "Es posible que su plan esté dañado. Puede descargar una copia primero y luego empezar de nuevo." : "Your plan may be damaged. You can download a copy first, then start fresh."}</p><p><button class="btn" data-act="dlbackup">${es ? "Descargar lo que tengo" : "Download what I have"}</button> <button class="btn ghost" data-act="startfresh">${es ? "Empezar de nuevo" : "Start fresh"}</button></p><p><a href="#home">${es ? "Probar con Inicio" : "Try Home"}</a></p><div id="msg" class="muted small" role="status"></div></section>`; };
function filledCount() { let n = 0; const w = v => { if (typeof v === "string") { if (v.trim()) n++; } else if (Array.isArray(v)) v.forEach(w); else if (isObj(v)) Object.keys(v).forEach(k => w(v[k])); else if (v === true) n++; }; ["family", "community", "stress", "kit", "vault"].forEach(k => w(S[k])); n += Object.keys(S.ms).length; return n; }
function needBackup() { const now = Date.now(); return filledCount() >= 10 && (!S.bkAt || now - S.bkAt > 30 * 864e5) && !(S.bkSnooze && now - S.bkSnooze < 7 * 864e5); }
V.safetyCards = () => {
  let h = "", dmg = false; try { dmg = !!localStorage.getItem(KEY + ".damaged"); } catch (e) {}
  if (dmg) h += `<section class="card warn-card"><h2>⚠️ ${T2("Some saved data was damaged", "Se dañaron algunos datos guardados")}</h2><p>${T2("Part of your saved data could not be read. We kept a copy of it on this device.", "No se pudo leer una parte de sus datos guardados. Guardamos una copia en este dispositivo.")}</p><button class="btn" data-act="dldamaged">${T2("Download the damaged copy", "Descargar la copia dañada")}</button> <button class="btn ghost" data-act="deldamaged">${T2("Delete it", "Borrarla")}</button></section>`;
  if (needBackup()) h += `<section class="card warn-card"><h2>💾 ${T2("Back up your plan", "Haga una copia de su plan")}</h2><p>${S.bkAt ? T2("It's been a while. Back up your plan so you don't lose it.", "Ha pasado un tiempo. Haga una copia de su plan para no perderlo.") : T2("Your plan is saved only on this device. Back it up so you don't lose it.", "Su plan se guarda solo en este dispositivo. Haga una copia para no perderlo.")}</p><button class="btn" data-act="dlbackup">${T2("Back up now", "Hacer copia ahora")}</button> <button class="btn ghost" data-act="bksnooze">${T2("Not now", "Ahora no")}</button><div id="msg" class="muted small" role="status"></div></section>`;
  return h;
};
V.regionCard = () => S.region || !S.noticeSeen ? "" : `<section class="card"><h2>🌎 ${T2("Where do you live?", "¿Dónde vive?")}</h2><p class="muted small">${T2("This app is written for Utah, USA. Pick one so the wording fits you.", "Esta app está escrita para Utah, EE. UU. Elija una opción para que el texto le quede bien.")}</p><button class="btn" data-act="region" data-v="ut">${T2("Utah, USA", "Utah, EE. UU.")}</button> <button class="btn ghost" data-act="region" data-v="other">${T2("Somewhere else (general)", "Otro lugar (general)")}</button></section>`;
V.privacy = () => `<a class="back" href="#home">← ${T2("Home", "Inicio")}</a><h1>${T2("Privacy and terms", "Privacidad y términos")}</h1>
  <section class="card"><h2>${T2("Your data", "Sus datos")}</h2><p>${T2("Family Ark has no accounts and no tracking. What you type stays on your device. It leaves only if you make a backup, print, or email feedback yourself.", "Family Ark no tiene cuentas ni rastreo. Lo que escribe se queda en su dispositivo. Solo sale si usted hace una copia, imprime o envía comentarios por correo.")}</p><p>${T2("Clearing your browser data erases your plan. Download a backup from About to keep it safe.", "Borrar los datos del navegador borra su plan. Descargue una copia desde Acerca de para protegerlo.")}</p></section>
  <section class="card"><h2>${T2("Not professional advice", "No es asesoría profesional")}</h2><p>${T2("Family Ark is for learning and planning. It does not replace a first-aid course, a doctor, or instructions from your local officials. In an emergency, call your local emergency number (911 in the United States). It is not an official Church publication.", "Family Ark es para aprender y planear. No sustituye un curso de primeros auxilios, a un médico ni las instrucciones de las autoridades locales. En una emergencia, llame a su número local de emergencias (911 en Estados Unidos). No es una publicación oficial de la Iglesia.")}</p></section>
  <p class="muted small">${T2("Test version. These pages are plain-language summaries, not legal documents.", "Versión de prueba. Estas páginas son resúmenes en lenguaje sencillo, no documentos legales.")}</p>`;
V.home = function () {
  const o = overall();
  const nxl = LS().find(z => !S.ld[z.id]);
  const step = nextStep(o.weakest.c);
  return `
  ${V.homeBase()}
  ${V.noticeCard()}
  ${V.safetyCards()}
  ${V.regionCard()}
  ${V.welcomeCard()}
  <details class="card more"><summary><b>${T2("Readiness overview", "Resumen de preparación")}</b></summary>
  <section class="card scorecard">
    <div class="ring" style="--p:${o.pct}"><span>${o.pct}%</span></div>
    <div><h2>${T2("How ready you are", "Qué tan preparado está")}</h2>
      <p class="muted">${T2("Your weakest area", "Su área más débil")}: <b>${o.weakest.c.icon} ${o.weakest.c.name}</b></p>
      <p class="muted">${UI[LG()].readN}: <b>${LS().filter(z => S.ld[z.id]).length} / ${LS().length}</b></p>
      </div>
  </section>
  <section class="card accent"><h2>${T2("Work on your weakest area", "Trabaje en su área más débil")}</h2>
    ${step ? `<p class="next"><b>Next step:</b> ${esc(step.text)}</p><a class="btn" href="#bench-${o.weakest.c.id}">Open ${esc(o.weakest.c.name)} benchmarks</a>` : `<p>${T2("All steps are done here. Strong work.", "Todos los pasos están hechos aquí. Buen trabajo.")}</p>`}
  </section>
  </details>
  ${V.didCard()}
  ${nxl ? `<section class="card"><h2>Continue learning</h2><a class="row-link" href="#lib-${nxl.id}"><span class="ic">📖</span><span><b>${esc(nxl.title)}</b><br><span class="muted small">${esc(nxl.mins || "")} · ${esc(nxl.code || "")}</span></span></a></section>` : ""}
  <details class="card more"><summary><b>${T2("More", "Más")}</b></summary>
  <section class="grid2">
    <a class="tile" href="#kit"><span>🎒</span><b>Kit Builder</b><small>Quantities for your household</small></a>
    <a class="tile" href="#family"><span>📋</span><b>Family Plan</b><small>Contacts, roles, triggers</small></a>
    <a class="tile" href="#community"><span>🏘️</span><b>Community Plan</b><small>Skills map and roles</small></a>
    <a class="tile" href="#autonomy"><span>📊</span><b>Autonomy Calculator</b><small>Days you can sustain</small></a>
    <a class="tile" href="#lib"><span>📖</span><b>Lessons library</b><small>26 full lessons, EN/ES</small></a>
    <a class="tile" href="#kids"><span>🧒</span><b>${SU().kids}</b><small>${SU().kidsSub}</small></a>
    <a class="tile" href="#missions"><span>🎯</span><b>${MU().ui.title}</b><small>${T2("Short stories with choices", "Historias cortas con decisiones")}</small></a>
    <a class="tile" href="#teens"><span>🧑‍🎓</span><b>${T2("Teens' corner", "Rincón de adolescentes")}</b><small>${T2("Cards and a quiz for teens", "Tarjetas y un repaso para adolescentes")}</small></a>
    <a class="tile" href="#hazards"><span>⚠️</span><b>Hazard Guides</b><small>By situation</small></a>
    <a class="tile" href="#stress"><span>🧪</span><b>Stress Tests</b><small>Break your plan on paper</small></a>
    <a class="tile" href="#bench"><span>🪜</span><b>${T2("Steps ladder", "Escalera de pasos")}</b><small>${T2("See how far along you are in each area", "Vea su avance en cada área")}</small></a>
  </section>
  <h2>${T2("Your areas", "Sus áreas")}</h2>
  <div class="bars">${o.st.map(x => `<a class="bar" href="#bench-${x.c.id}"><span class="bl">${x.c.icon} ${x.c.name}</span><span class="bt"><i style="width:${x.s.pct}%"></i></span><span class="bb">${x.s.level}/4</span></a>`).join("")}</div>
  <p class="muted small">${T2("Each bar shows how far along you are, from 0 to 4. 0 = just learning. 1 = ready for 3 days. 2 = ready for 2 weeks. 3 = ready for 3 months. 4 = helping others too.", "Cada barra muestra su avance, de 0 a 4. 0 = apenas aprendiendo. 1 = listo para 3 días. 2 = listo para 2 semanas. 3 = listo para 3 meses. 4 = ayudando también a otros.")}</p>
  </details>
  <section class="card"><h2>${LG()==="es"?"Tamaño del texto":"Text size"}</h2><div class="bar-actions" role="group" aria-label="${LG()==="es"?"Tamaño del texto":"Text size"}"><button class="btn ghost small" data-act="fs" data-d="-1" aria-label="A−, ${LG()==="es"?"texto más pequeño":"smaller text"}">A−</button><button class="btn ghost small" data-act="fs" data-d="1" aria-label="A+, ${LG()==="es"?"texto más grande":"larger text"}">A+</button><button class="btn ghost small" data-act="lang">${LG()==="es"?"English":"Español"}</button></div>
  <label class="chk"><input type="checkbox" data-simple="1" ${S.simple ? "checked" : ""}><span><b>${SU().simple}</b><br><span class="small muted">${SU().simpleDesc}</span></span></label></section>
  ${V.installCard()}
  <div id="installbox"></div>
  <p class="small muted foot"><a href="#how">${HWU().link}</a> · <a href="#privacy">${T2("Privacy", "Privacidad")}</a> · ${REVIEWED()} · <a href="${FBMAIL}">${T2("Send feedback", "Enviar comentarios")}</a></p>`;
};
V.installCard = function () {
  let standalone = false; try { standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone; } catch (e) {}
  if (standalone || S.instDis) return "";
  const es = LG() === "es";
  return `<section class="card"><h2>📲 ${es ? "Instálela en su teléfono" : "Put it on your phone"}</h2><p class="small">${es ? "Así la abre con un toque y funciona sin internet." : "Then you can open it with one tap, even with no internet."}</p>
  <ol class="bigsteps"><li>${es ? "iPhone: abra esta página en Safari. Toque Compartir, luego Agregar a pantalla de inicio." : "iPhone: open this page in Safari. Tap Share, then Add to Home Screen."}</li><li>${es ? "Android: abra esta página en Chrome. Toque el menú, luego Instalar app." : "Android: open this page in Chrome. Tap the menu, then Install app."}</li></ol>
  <button class="btn ghost small" data-act="instdis">${es ? "Ocultar esto" : "Hide this"}</button></section>`;
};

V.learn = function () {
  const LND = landing("learn");
  const q = (S.q || "").toLowerCase();
  const match = m => !q || (m.title + " " + m.summary + " " + m.concept + " " + m.sections.map(s => s.h + " " + JSON.stringify(s.body)).join(" ")).toLowerCase().includes(q);
  return `<h1>Learn</h1>${LND}<a class="btn" href="#lib" style="margin:8px 0">📖 Start with the full lessons (26, English / Español)</a>
  <h2>Short idea guides</h2><p class="muted">These are quick reads (about 5 minutes) that explain the big ideas. Each ends with a challenge and a quiz. The full lessons above go deeper.</p>
  <input class="search" id="search" type="search" placeholder="Search lessons (try: bleach, generator, triggers)" value="${esc(S.q || "")}">
  ${RG.tracks.map(t => {
    const ms = RG.modules.filter(m => m.track === t.id && match(m));
    if (!ms.length) return "";
    return `<h2 class="track">${esc(t.title)}</h2><p class="muted small">${esc(t.sub)}</p>` + ms.map(m => {
      const b = (S.quiz[m.id] || {}).best;
      return `<a class="row-link card" href="#learn-${m.id}"><span class="ic">${m.icon}</span><span><b>${esc(m.title)}</b><br><span class="muted small">${esc(m.summary)}</span><br><span class="chip">${m.minutes} min</span>${b != null ? `<span class="chip ${b >= 75 ? "ok" : ""}">Quiz ${b}%</span>` : ""}</span></a>`;
    }).join("");
  }).join("")}`;
};

V.lesson = function (id) {
  const i = RG.modules.findIndex(m => m.id === id); const m = RG.modules[i];
  if (!m) return V.learn();
  const prev = RG.modules[i - 1], next = RG.modules[i + 1];
  return `<a class="back" href="#learn">← All lessons</a>
  <article class="lesson">
   <div class="lh"><span class="big-ic">${m.icon}</span><div><h1>${esc(m.title)}</h1><span class="chip">${m.minutes} min</span></div></div>
   <div class="note big"><b>The big idea</b>${md(m.concept)}</div>
   ${m.sections.map(s => `<section><h2>${esc(s.h)}</h2>${body(s.body)}</section>`).join("")}
   <section class="card challenge"><h2>Challenge your thinking</h2><p>${md(m.challenge)}</p>
     <textarea data-refl="${m.id}" placeholder="Write your thoughts here (saved on this device)">${esc(S.refl[m.id] || "")}</textarea></section>
   <section class="card"><h2>Key takeaways</h2><ul>${m.takeaways.map(t => `<li>${md(t)}</li>`).join("")}</ul></section>
   <section id="quizbox" class="card"><h2>Check your understanding</h2>${quizStart(m)}</section>
   <div class="pager">${prev ? `<a class="btn ghost" href="#learn-${prev.id}">← ${esc(prev.title.split(":")[0])}</a>` : "<span></span>"}${next ? `<a class="btn" href="#learn-${next.id}">${esc(next.title.split(":")[0])} →</a>` : ""}</div>
  </article>`;
};

/* ---------- full lessons library (EN/ES) ---------- */
const NOTICE = { en: "Family Ark lessons sum up public guidance from sources like FEMA, CDC, Red Cross and the State of Utah. They are not professional advice. For your home, ask your city, utility, doctor or provider. In an emergency, call 911.", es: "Las lecciones de Family Ark resumen guías públicas de fuentes como FEMA, el CDC, la Cruz Roja y el Estado de Utah. No son consejo profesional. Para su hogar, pregunte a su ciudad, su compañía de servicios, su médico o su proveedor. En una emergencia, llame al 911." };
const UI = { en: { title: "Lessons library", sub: "26 full lessons. Works offline.", all: "← All lessons", quiz: "Check your understanding", next: "Next question", see: "See result", ok: "Correct", no: "Not quite", reveal: "Show answer", notice: "Good to know", got: "Got it", score: "You got", of: "of", again: "Try again", search: "Search lessons", min: "", prev: "Previous", nxt: "Next", lang: "Español", read: "Mark as read", isread: "✓ Read", jump: "Jump to a section", print: "Print", sizeA: "Text size", readN: "Lessons read" },
  es: { title: "Biblioteca de lecciones", sub: "26 lecciones completas. Funciona sin conexión.", all: "← Todas las lecciones", quiz: "Compruebe lo que aprendió", next: "Siguiente pregunta", see: "Ver resultado", ok: "Correcto", no: "No exactamente", reveal: "Mostrar respuesta", notice: "Es bueno saber", got: "Entendido", score: "Acertó", of: "de", again: "Intentar de nuevo", search: "Buscar lecciones", min: "", prev: "Anterior", nxt: "Siguiente", lang: "English", read: "Marcar como leída", isread: "✓ Leída", jump: "Ir a una sección", print: "Imprimir", sizeA: "Tamaño del texto", readN: "Lecciones leídas" } };
const LG = () => (S.lang === "es" ? "es" : "en");
const T2 = (e, es) => (LG() === "es" ? es : e);
const REVIEWED = () => T2("Safety info last reviewed: December 2026", "Información de seguridad revisada por última vez: diciembre de 2026");
const FBMAIL = "mailto:hafkast@gmail.com?subject=Family%20Ark%20feedback";
const LS = () => (window.LESSONS && window.LESSONS[LG()]) || [];
function inl(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>").replace(/`(.+?)`/g, "<code>$1</code>"); }
function lessonSplit(body) {
  const isNote = /^\*\*(Inclusion note|Safety numbers notice|Nota de inclusión|Aviso sobre los números de seguridad):\*\*/;
  const unlabel = /^\*\*(Hook|Summary|Gancho|Resumen):\*\*\s*/;
  const notes = [], out = [];
  body.split("\n\n").forEach(para => {
    if (isNote.test(para)) notes.push(para);
    else out.push(para.replace(unlabel, "").replace(/^Builds on:/, "Helpful to read first:").replace(/^Se apoya en:/, "Conviene leer primero:"));
  });
  return { main: out.join("\n\n"), notes };
}
function trackLabel(t) {
  if (/^Capability, Tier/.test(t)) return "Deeper lesson";
  if (/^Capacidad, profundidad/.test(t)) return "Lección avanzada";
  return t;
}
function mdr(src) {
  const L = src.split("\n"); let o = "", i = 0;
  const cells = r => r.replace(/^\||\|$/g, "").split("|").map(c => c.trim());
  while (i < L.length) {
    const l = L[i];
    if (!l.trim()) { i++; continue; }
    let m;
    if ((m = l.match(/^(#{1,4}) (.*)/))) { const n = Math.max(2, Math.min(m[1].length, 4)); o += `<h${n}${m[1].length === 2 ? " data-s=\"1\"" : ""}>${inl(m[2])}</h${n}>`; i++; continue; }
    if (/^---+\s*$/.test(l)) { o += "<hr>"; i++; continue; }
    if (l.startsWith("|") && L[i + 1] && /^\|[\s:|-]+\|?\s*$/.test(L[i + 1])) {
      const h = cells(l); i += 2; let rows = [];
      while (i < L.length && L[i].startsWith("|")) { rows.push(cells(L[i])); i++; }
      o += `<div class="tw" tabindex="0" role="group" aria-label="Table"><table class="xwalk"><thead><tr>${h.map(c => `<th>${inl(c)}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${inl(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`; continue;
    }
    if (l.startsWith(">")) { let q = []; while (i < L.length && L[i].startsWith(">")) { q.push(L[i].replace(/^>\s?/, "")); i++; } o += `<blockquote>${inl(q.join(" "))}</blockquote>`; continue; }
    if (/^\s*([-*]|\d+\.) /.test(l)) { // list with one nesting level
      const ord = /^\s*\d+\./.test(l); let items = [];
      while (i < L.length && (/^\s*([-*]|\d+\.) /.test(L[i]) || (L[i].startsWith("  ") && L[i].trim() && items.length))) {
        const ln = L[i]; const nested = /^\s{2,}([-*]|\d+\.) /.test(ln);
        if (nested) items[items.length - 1].sub.push(ln.trim().replace(/^([-*]|\d+\.) /, ""));
        else if (/^\s*([-*]|\d+\.) /.test(ln)) items.push({ t: ln.trim().replace(/^([-*]|\d+\.) /, ""), sub: [] });
        else items[items.length - 1].t += " " + ln.trim();
        i++;
      }
      const tag = ord ? "ol" : "ul";
      o += `<${tag}>${items.map(it => `<li>${inl(it.t)}${it.sub.length ? `<ul>${it.sub.map(s => `<li>${inl(s)}</li>`).join("")}</ul>` : ""}</li>`).join("")}</${tag}>`; continue;
    }
    let p = [l]; i++;
    while (i < L.length && L[i].trim() && !/^(#{1,4} |\||>|---|\s*([-*]|\d+\.) )/.test(L[i])) { p.push(L[i]); i++; }
    o += `<p>${inl(p.join(" "))}</p>`;
  }
  return o;
}

const GRP = ["know", "core", "household", "community", "ref"];
function grpOf(code) { const c = code[0], n = parseInt(code.slice(1), 10); if (c === "A") return "know"; if (c === "C") return "community"; if (c === "D") return "ref"; return n <= 6 ? "core" : "household"; }
function landing(key, opts) {
  const L = window.LANDING && window.LANDING[LG()] && window.LANDING[LG()][key]; if (!L) return "";
  const u = UI[LG()], open = S.lc[key] !== false || (opts && opts.page);
  const body = `${L.secs.map(s => `<h2 class="lh3">${esc(s[0])}</h2><p>${inl(s[1])}</p>`).join("")}`;
  if (opts && opts.page) return `<section class="card landing">${body}</section>`;
  return `<details class="card landing" data-lc="${key}" ${open ? "open" : ""}><summary><b>📌 ${esc(L.title)}: ${LG() === "es" ? "Empiece aquí" : "Start here"}</b></summary>${body}<button class="btn ghost small" data-act="lang">${u.lang}</button></details>`;
}
V.libg = function (g) {
  if (!GRP.includes(g)) return V.lib();
  const u = UI[LG()], A = LS().filter(x => grpOf(x.code) === g), L = window.LANDING && window.LANDING[LG()][g];
  return `<a class="back" href="#lib">${u.all}</a> <button class="btn ghost small" data-act="lang" style="float:right">${u.lang}</button>
  <h1>${esc(L.title)}</h1>${landing(g, { page: true })}
  <h2>${LG() === "es" ? "Lecciones en este grupo" : "Lessons in this group"}</h2>
  ${A.map(x => `<a class="row-link card" href="#lib-${x.id}"><span><b>${esc(x.code)}. ${esc(x.title)}</b><br><span class="chip">${esc(x.mins)}</span>${(SM().lessons || {})[x.id] ? `<span class="chip">${SU().simpleChip}</span>` : ""}${S.ld[x.id] ? `<span class="chip ok">${u.isread}</span>` : ""}</span></a>`).join("")}
  <p><a class="btn" href="#lib-${A[0].id}">${LG() === "es" ? "Empezar con" : "Start with"} ${esc(A[0].code)} →</a></p>`;
};
V.lib = function () {
  const u = UI[LG()], q = (S.lq || "").toLowerCase();
  const ls = LS().filter(x => !q || (x.title + " " + x.body).toLowerCase().includes(q));
  const tr = GRP.filter(g => ls.some(x => grpOf(x.code) === g));
  return `<div class="lh"><div style="flex:1"><h1>${u.title}</h1><p class="muted">${u.sub}</p><p class="small muted">${u.readN}: <b>${LS().filter(z => S.ld[z.id]).length}/${LS().length}</b></p></div><button class="btn ghost small" data-act="lang">${u.lang}</button></div>
  <input class="search" id="lsearch" type="search" placeholder="${u.search}" value="${esc(S.lq || "")}">
  ${q ? "" : `<p class="muted small">${LG() === "es" ? "Toque un grupo para ver su introducción." : "Tap a group name for its introduction."}</p>`}
  ${tr.map(t => `<h2 class="track"><a href="#libg-${t}" style="text-decoration:none">${esc(window.LANDING[LG()][t].title)} ›</a></h2>` + ls.filter(x => grpOf(x.code) === t).map(x => `<a class="row-link card" href="#lib-${x.id}"><span><b>${esc(x.code)}. ${esc(x.title)}</b><br><span class="chip">${esc(x.mins)}</span>${S.ld[x.id] ? `<span class="chip ok">${u.isread}${S.lb[x.id] != null ? " " + S.lb[x.id] + "%" : ""}</span>` : ""}</span></a>`).join("")).join("")}`;
};
V.libl = function (id) {
  const u = UI[LG()], A = LS(), i = A.findIndex(x => x.id === id), x = A[i];
  if (!x) return V.lib();
  const p = A[i - 1], n = A[i + 1];
  if (S.simple && SM().lessons && SM().lessons[x.id]) return V.simple(x);
  const hasS = !!(SM().lessons && SM().lessons[x.id]);
  return `<a class="back" href="#lib">${u.all}</a> <button class="btn ghost small" data-act="lang" style="float:right">${u.lang}</button>
  <article class="lesson prose">${hasS ? `<p><button class="btn small" data-act="simpleon-lesson">${SU().switchSimple}</button></p>` : ""}<h1>${esc(x.code)}. ${esc(x.title)}</h1><p><span class="chip">${esc(trackLabel(x.track))}</span> <span class="chip">${esc(x.mins)}</span> ${S.ld[x.id] ? `<span class="chip ok">${u.isread}</span>` : ""}</p>
  <div class="bar-actions" role="group" aria-label="${u.sizeA}"><button class="btn ghost small" data-act="fs" data-d="-1" aria-label="A−, ${LG()==="es"?"texto más pequeño":"smaller text"}">A−</button><button class="btn ghost small" data-act="fs" data-d="1" aria-label="A+, ${LG()==="es"?"texto más grande":"larger text"}">A+</button><button class="btn ghost small" data-act="printlib">🖨 ${u.print}</button></div>
  ${(x.body.match(/^## .*/gm) || []).length > 2 ? `<details class="deeper"><summary>${u.jump}</summary><ol>${(x.body.match(/^## .*/gm) || []).map((h, k) => `<li><a href="#lib-${x.id}" data-act="jump" data-i="${k}">${esc(h.slice(3).replace(/\*/g, ""))}</a></li>`).join("")}</ol></details>` : ""}
  ${(() => { const L = lessonSplit(x.body); return mdr(L.main) + (L.notes.length ? `<section class="card warn-card"><h2>${T2("Before you rely on this lesson", "Antes de confiar en esta lección")}</h2>${mdr(L.notes.join("\n\n"))}</section>` : ""); })()}
  <section id="quizbox" class="card"><h2>${u.quiz}</h2>${libQ(x, 0, 0)}</section>
  <p><button class="btn ghost small" data-act="markread" data-id="${x.id}">${S.ld[x.id] ? u.isread : u.read}</button></p>
  <div class="pager">${p ? `<a class="btn ghost" href="#lib-${p.id}">← ${esc(p.code)}</a>` : "<span></span>"}${n ? `<a class="btn" href="#lib-${n.id}">${esc(n.code)} →</a>` : ""}</div></article>`;
};
let LQ = null;
function libQ(x, i, score) {
  const u = UI[LG()]; LQ = { id: x.id, i, score };
  if (i >= x.quiz.length) { S.ld[x.id] = true; markDay(); const tot = x.quiz.filter(z => !z.flash).length; if (tot) S.lb[x.id] = Math.max(S.lb[x.id] || 0, Math.round(100 * score / tot)); save(); }
  if (i >= x.quiz.length) return `<p class="q">${u.score} ${score} ${u.of} ${x.quiz.filter(z => !z.flash).length || x.quiz.length}.</p><button class="btn ghost" data-act="lq0">${u.again}</button>`;
  const q = x.quiz[i];
  if (q.flash) return `<p class="muted small">${i + 1}/${x.quiz.length}</p><p class="q">${inl(q.q)}</p><div id="fb" role="status" aria-live="polite"><button class="btn" data-act="lflash">${u.reveal}</button></div>`;
  return `<p class="muted small">${i + 1}/${x.quiz.length}</p><p class="q">${inl(q.q)}</p><div class="opts">${q.opts.map((o, k) => `<button class="opt" data-act="lans" data-k="${k}">${inl(o)}</button>`).join("")}</div><div id="fb" role="status" aria-live="polite"></div>`;
}
V.noticeCard = () => { const u = UI[LG()]; return S.noticeSeen ? "" : `<section class="card accent"><h2>${u.notice}</h2><p>${esc(NOTICE[LG()])}</p><button class="btn" data-act="gotit">${u.got}</button> <button class="btn ghost small" data-act="lang">${u.lang}</button></section>`; };

let QZ = null;
function quizStart(m) {
  const b = (S.quiz[m.id] || {}).best;
  return `<p class="muted">${m.quiz.length} questions. ${b != null ? "Your best score: <b>" + b + "%</b>." : ""} Passing is 75%.</p><button class="btn" data-act="qstart" data-id="${m.id}">${b != null ? "Retake quiz" : "Start quiz"}</button>`;
}
function quizRender() {
  const m = RG.modules.find(x => x.id === QZ.id); const box = $("#quizbox"); if (!box) return;
  if (QZ.i >= m.quiz.length) {
    const pct = Math.round(100 * QZ.score / m.quiz.length);
    const prev = (S.quiz[m.id] || {}).best; S.quiz[m.id] = { best: Math.max(prev || 0, pct) }; save();
    box.innerHTML = `<h2>Result: ${QZ.score} of ${m.quiz.length} (${pct}%)</h2><p>${pct >= 75 ? "Lesson passed. Nice work." : "Review the sections and try again. Passing is 75%."}</p><button class="btn" data-act="qstart" data-id="${m.id}">Retake</button>`;
    return;
  }
  const q = m.quiz[QZ.i];
  box.innerHTML = `<h2>Question ${QZ.i + 1} of ${m.quiz.length}</h2><p class="q">${esc(q.q)}</p>
   <div class="opts">${q.o.map((o, k) => `<button class="opt" data-act="qans" data-k="${k}">${esc(o)}</button>`).join("")}</div><div id="fb" role="status" aria-live="polite"></div>`;
}

V.bench = function (cid) {
  if (cid) return benchDetail(cid);
  const o = overall();
  return `<h1>Readiness Ladder</h1>${landing("bench")}
  <p class="muted">Rate yourself honestly in each capability. A tier counts as complete only when every item is checked, because <b>your weakest capability sets your real resilience</b>.</p>
  <div class="ladder">${[0, 1, 2, 3, 4].map(t => `<span class="rung"><b>T${t}</b>${RG.tierNames[t]}</span>`).join("")}</div>
  ${o.st.map(x => `<a class="row-link card" href="#bench-${x.c.id}"><span class="ic">${x.c.icon}</span><span style="flex:1"><b>${x.c.name}</b> <span class="chip ${x.s.level >= 2 ? "ok" : ""}">${x.s.level === 0 ? "Tier 0" : "Tier " + x.s.level + ": " + RG.tierNames[x.s.level]}</span><br><span class="muted small">${esc(x.c.why)}</span><span class="bt mt"><i style="width:${x.s.pct}%"></i></span></span></a>`).join("")}`;
};
const CAPL = { plan: ["01_utah_hazards", "26_money_documents_recovery", "11_neighborhood_plan"], info: ["01_utah_hazards", "08_communication_ii"], water: ["05_water_ii", "23_dam_canal_lake_dust"], food: ["06_food_ii"], sanitation: ["24_sanitation_hygiene", "25_illness_home_care"], power: ["07_power_ii", "07b_fuel_fire_heat"], comms: ["08_communication_ii"], shelter: ["09_shelter_ii", "03_winter_storms", "21_extreme_heat_drought"], medical: ["10_medical_ii", "25_illness_home_care", "28_stress_children_pfa"] };
function benchDetail(cid) {
  const c = RG.capabilities.find(x => x.id === cid); if (!c) return V.bench();
  const s = capStats(c);
  return `<a class="back" href="#bench">← All capabilities</a><h1>${c.icon} ${c.name}</h1><p class="muted">${esc(c.why)} Currently: <b>${s.level === 0 ? "Tier 0" : "Tier " + s.level + ": " + RG.tierNames[s.level]}</b> (${s.pct}% of all items).</p>
  ${landing("c_" + cid)}
  ${[1, 2, 3, 4].map(t => `<section class="card"><h2>Tier ${t}: ${RG.tierNames[t]}</h2>${(c.tiers[t] || []).map((it, i) => `<label class="chk"><input type="checkbox" data-bench="${c.id}.${t}.${i}" ${S.bench[`${c.id}.${t}.${i}`] ? "checked" : ""}><span>${esc(it)}</span></label>`).join("")}</section>`).join("")}
  <h2>${LG() === "es" ? "Lecciones completas" : "Full lessons"}</h2><p>${(CAPL[cid] || []).map(id => LS().find(z => z.id === id)).filter(Boolean).map(z => `<a class="btn ghost small" href="#lib-${z.id}" style="margin:3px 4px 3px 0">${esc(z.code)}. ${esc(z.title.split(":")[0])}</a>`).join("")}</p>
  <p class="muted small">Related lessons: ${RG.modules.filter(m => m.id === cid || (cid === "plan" && m.id === "plan") || (cid === "info" && m.id === "informed") || (cid === "comms" && m.id === "comms")).map(m => `<a href="#learn-${m.id}">${esc(m.title.split(":")[0])}</a>`).join(", ") || `<a href="#learn">Browse lessons</a>`}</p>`;
}

/* ----- kit ----- */
function kitQty(it, layer) {
  const days = S.kitDays[layer] || RG.kitLayers[layer].days, p = +S.hh.people || 1, pets = +S.hh.pets || 0;
  let q = (it.ppd || 0) * days * p + (it.pp || 0) * p + (it.hh || 0) + (it.petd || 0) * days * pets;
  if (it.petd && !pets) return 0;
  return Math.ceil(q - 1e-9);
}
V.kit = function () {
  const layer = S.kitLayer || "home"; const L = RG.kitLayers;
  const items = RG.kit.filter(i => i.layers.includes(layer) && kitQty(i, layer) > 0);
  const got = items.filter(i => S.kit[layer + "_" + i.id]).length;
  const cats = [...new Set(items.map(i => i.cat))];
  const days = S.kitDays[layer] || L[layer].days;
  return `<h1>Kit Builder</h1><p class="muted">Quantities scale to your household and target days. Check items you already have.</p><p><a class="btn ghost small" href="#print">Print or save as PDF</a></p>
  <div class="seg">${Object.keys(L).map(k => `<button class="${k === layer ? "on" : ""}" data-act="layer" data-k="${k}">${L[k].name}</button>`).join("")}</div>
  <section class="card form"><div class="two"><label>People<input type="number" min="1" max="30" data-hh="people" value="${S.hh.people}"></label><label>Pets<input type="number" min="0" max="20" data-hh="pets" value="${S.hh.pets}"></label></div>
  <label>Target days for this layer<select data-kitdays="${layer}">${[1, 2, 3, 5, 7, 14, 30, 60, 90].map(d => `<option ${d === days ? "selected" : ""}>${d}</option>`).join("")}</select></label></section>
  <div class="progress"><b>${got} of ${items.length}</b> items ready<span class="bt"><i style="width:${items.length ? Math.round(100 * got / items.length) : 0}%"></i></span></div>
  ${cats.map(c => `<section class="card"><h2>${esc(c)}</h2>${items.filter(i => i.cat === c).map(i => `<label class="chk"><input type="checkbox" data-kit="${layer}_${i.id}" ${S.kit[layer + "_" + i.id] ? "checked" : ""}><span><b>${kitQty(i, layer)} ${esc(i.unit)}</b> ${esc(i.name)}${i.note ? `<br><span class="muted small">${esc(i.note)}</span>` : ""}</span></label>`).join("")}</section>`).join("")}`;
};

/* ----- autonomy ----- */
V.autonomy = function () {
  const a = S.auto, p = Math.max(1, +a.people || 1);
  const rows = [
    { n: "💧 Water", d: (+a.water || 0) / p, h: "gallons stored ÷ people (1 gal/person/day)" },
    { n: "🥫 Food", d: (+a.kcal || 0) / (p * 2000), h: "total calories ÷ people ÷ 2,000" },
    { n: "💊 Medication", d: +a.meds || 0, h: "days of essential medication on hand" }
  ];
  const min = Math.min(...rows.map(r => r.d));
  const tier = min >= 90 ? 3 : min >= 14 ? 2 : min >= 3 ? 1 : 0;
  return `<a class="back" href="#build">← Build</a><h1>Autonomy Calculator</h1><p class="muted">How many days could your household sustain each critical resource, with no outside help? The lowest number is your honest autonomy.</p>
  <section class="card form"><label>People in household<input type="number" min="1" data-auto="people" value="${a.people}"></label>
  <label>Gallons of drinking water stored<input type="number" min="0" data-auto="water" value="${a.water}"></label>
  <label>Total calories of food stored <span class="muted small">(add up Calories × servings from labels; a 20 lb bag of rice is roughly 30,000)</span><input type="number" min="0" data-auto="kcal" value="${a.kcal}"></label>
  <label>Days of essential medication<input type="number" min="0" data-auto="meds" value="${a.meds}"></label></section>
  <section class="card" id="autores">${autoRes(rows, min, tier)}</section>`;
};
function autoRes(rows, min, tier) {
  const sc = d => Math.min(100, d / 90 * 100);
  return `<h2>Results</h2>${rows.map(r => `<div class="arow"><div><b>${r.n}</b> <span class="muted small">${esc(r.h)}</span></div><div class="abar"><i style="width:${sc(r.d)}%"></i><u style="left:${3 / 90 * 100}%"></u><u style="left:${14 / 90 * 100}%"></u></div><div class="aval">${r.d >= 10 ? Math.round(r.d) : r.d.toFixed(1)} days</div></div>`).join("")}
  <p class="muted small">Ticks mark 3 days and 14 days; the bar ends at 90.</p>
  <div class="note ${tier >= 2 ? "tip" : "warn"}"><b>Weakest link: ${min >= 10 ? Math.round(min) : min.toFixed(1)} days</b>${tier === 0 ? "Below the 72-hour baseline. Start with the lowest resource above." : tier === 1 ? "You have the 72-hour baseline. Raise the lowest resource toward 14 days." : tier === 2 ? "Two-week resilience on these. Add power, communication, and sanitation checks on the Ladder." : "Three-month depth on these. Consider the community tier."}</div>`;
}

/* ----- forms (family + community plans) ----- */
const SCHEMAS = {
  family: {
    title: "Family Plan", intro: "Everything is saved only on this device. Keep it short and specific; print a copy for each go-bag.",
    sections: [
      { h: "Household", fields: [{ k: "members", t: "rows", label: "People and animals", cols: ["Name", "Age", "Medical needs / medications / allergies"] }] },
      { h: "Risks and disruptions", hint: "List the disasters likely where you live, plus personal crises such as job loss or illness. Then note what you would need for each disruption over three time frames.", fields: [
        { k: "risks", t: "area", label: "Likely disasters and personal or family crises" },
        { k: "disrupt", t: "rows", label: "Resources needed, by disruption and time frame", cols: ["Disruption", "Short term (1-3 days)", "Midterm (3 days to 2 weeks)", "Long term (2 weeks to 2+ months)"], preset: ["Food and water", "Shelter", "Heating and cooling", "Communication", "Power", "Medical services", "Sewer and water (sanitation)", "Transportation and fuel"] }] },
      { h: "Contacts", hint: "Include family, neighbors, congregation or work contacts, and medical, community, and school contacts. Memorize the key numbers in case your phone is unavailable.", fields: [
        { k: "outcontact", t: "rows", label: "Out-of-area contact (everyone can reach)", cols: ["Name", "Phone", "Relationship"], fixed: 1 },
        { k: "contacts", t: "rows", label: "Other important contacts (doctor, school, work, neighbor)", cols: ["Name", "Phone", "Role"] }] },
      { h: "Meeting places", hint: "Ring 1 right outside, Ring 2 nearby, Ring 3 regional with two routes.", fields: [
        { k: "ring1", t: "text", label: "Ring 1: right outside the home" }, { k: "ring2", t: "text", label: "Ring 2: nearby, if you can't return home" },
        { k: "ring3", t: "text", label: "Ring 3: regional destination" },
        { k: "gschool", t: "text", label: "School or child-care gathering place" },
        { k: "gward", t: "text", label: "Ward, stake, or community gathering place (if your congregation or city has one)" }, { k: "route1", t: "text", label: "Route A to Ring 3" }, { k: "route2", t: "text", label: "Route B to Ring 3" }] },
      { h: "Communication (PACE)", fields: [
        { k: "cP", t: "text", label: "Primary (call)" }, { k: "cA", t: "text", label: "Alternate (text, app)" },
        { k: "cC", t: "text", label: "Contingency (radio channel, other device)" }, { k: "cE", t: "text", label: "Emergency (meeting time and place if nothing works)" },
        { k: "checkin", t: "text", label: "Check-in times and message format" }] },
      { h: "Roles", fields: [{ k: "roles", t: "rows", label: "Primary and backup for each role", cols: ["Role", "Primary", "Backup"], preset: ["Decision lead", "Kids and pets", "Grabs go-bags", "Utilities shutoff", "Communicator", "First aid"] }] },
      { h: "Special needs", hint: "Medications, mobility aids, oxygen, allergies, and the needs of children or older adults. Name who is responsible for each.", fields: [{ k: "special", t: "rows", label: "Needs and who is responsible", cols: ["Person", "Need", "Responsible person"] }] },
      { h: "In Case of Emergency cards", hint: "One card per person to carry in a wallet, backpack, or vehicle. Do not include ID or account numbers. Press Print ICE cards at the top when done.", fields: [{ k: "ice", t: "rows", label: "Card details", cols: ["Full name and nickname", "Date of birth", "Blood type, medications, allergies, conditions", "Parent or emergency contact: name, phone, relationship"] }] },
      { h: "Triggers: if X, then Y", fields: [
        { k: "tShelter", t: "area", label: "We shelter in place if..." }, { k: "tEvac", t: "area", label: "We evacuate if..." },
        { k: "tWater", t: "area", label: "If water or power is out more than ___, we..." }, { k: "tOther", t: "area", label: "Other triggers" }] },
      { h: "Where things are", fields: [
        { k: "shutoffs", t: "area", label: "Shutoffs (water, gas, electric) and the tool to use" }, { k: "kits", t: "area", label: "Go-bags, first aid kit, water, fire extinguisher" },
        { k: "docs", t: "area", label: "Documents (paper and digital locations; do not store ID numbers here)" }, { k: "pets", t: "area", label: "Pet plan (carriers, records, pet-friendly destinations)" }] },
      { h: "After a disaster", hint: "Immediately: get medical care, secure basic necessities, locate separated family, and report each person's condition. Soon after: help with losses and distress, and connect anyone overwhelmed with support.", fields: [
        { k: "report", t: "area", label: "Who we report each person's status to (relatives, ministering contacts, congregation leaders, workplace)" },
        { k: "support", t: "area", label: "Where we'd find emotional and disaster mental-health support" }] },
      { h: "Practice and action items", fields: [{ k: "drills", t: "area", label: "Drill schedule and notes (last drill, what failed, fixes)" }, { k: "actions", t: "area", label: "Action items: missing information, resources, gaps, and next steps" }, { k: "updated", t: "text", label: "Date last updated" }] }
    ]
  },
  community: {
    title: "Community Plan", intro: "Only record what neighbors have agreed to share. Keep this on the device and share a printed copy with the group.",
    sections: [
      { h: "Neighborhood", fields: [
        { k: "name", t: "text", label: "Neighborhood or street name" }, { k: "coord", t: "text", label: "Coordinator and backup (names and phones)" },
        { k: "gather", t: "text", label: "Primary gathering point" }, { k: "gather2", t: "text", label: "Backup gathering point" },
        { k: "wardplan", t: "area", label: "Ward, stake, or city emergency plan: who coordinates it, its gathering place, and how this street connects to it" }] },
      { h: "Households", fields: [{ k: "homes", t: "rows", label: "Contact list (with permission)", cols: ["Household / name", "Phone", "Notes (skills, needs shared)"] }] },
      { h: "Skills in the neighborhood", fields: [{ k: "skills", t: "checks", label: "Check what exists on your street", opts: ["Nurse / EMT / doctor", "CPR or first aid trained", "Ham or GMRS radio operator", "Electrician", "Plumber", "Carpenter / builder", "Mechanic", "Heavy equipment", "Chainsaw / tree work", "Cooking for groups", "Childcare / teacher", "Counseling / chaplain", "Veterinary / animal care", "Translator", "Gardener / food producer", "Welder / metalworker", "Search and rescue / CERT", "Security / safety professional"] }] },
      { h: "Resources", fields: [{ k: "res", t: "rows", label: "Shared resources neighbors will offer", cols: ["Resource (generator, water, tools, truck...)", "Who has it", "Conditions / location"] }] },
      { h: "Neighbors who may need extra help", hint: "Record only with permission. Share only with those who need to know.", fields: [{ k: "needs", t: "rows", label: "Welfare checks", cols: ["Who", "Help needed", "Assigned helper"] }] },
      { h: "Roles", fields: [{ k: "roles", t: "rows", label: "Neighborhood roles", cols: ["Role", "Primary", "Backup"], preset: ["Coordinator", "Safety / utilities", "Medical / care", "Communication", "Supplies / shelter", "Welfare checks"] }] },
      { h: "Signals and communication", fields: [
        { k: "signal", t: "area", label: "Help / OK signal (for example green or red card in the window) and welfare check procedure" },
        { k: "radio", t: "area", label: "Radio plan: channel, backup channel, check-in time" },
        { k: "tree", t: "area", label: "Phone tree or message chain" }] },
      { h: "Practice", fields: [{ k: "drill", t: "area", label: "Annual drill date, what to test, debrief notes" }] }
    ]
  }
};
function rowsData(id, f, blank) {
  const d = S[id]; let r = blank ? null : d[f.k]; if (r && !(Array.isArray(r) && r.every(Array.isArray))) r = null;
  if (blank && !f.preset && !f.fixed) r = [0, 1, 2, 3, 4].map(() => f.cols.map(() => ""));
  if (!r) { r = f.preset ? f.preset.map(p => [p].concat(f.cols.slice(1).map(() => ""))) : [f.cols.map(() => "")]; if (f.fixed) r = r.slice(0, f.fixed); }
  return r;
}
function fieldHTML(id, f) {
  const d = S[id];
  if (f.t === "text") return `<label>${esc(f.label)}<input data-form="${id}" data-k="${f.k}" value="${esc(d[f.k] || "")}"></label>`;
  if (f.t === "area") return `<label>${esc(f.label)}<textarea rows="3" data-form="${id}" data-k="${f.k}">${esc(d[f.k] || "")}</textarea></label>`;
  if (f.t === "checks") { const sel = d[f.k] || []; return `<div class="lab">${esc(f.label)}</div><div class="checks">${f.opts.map(o => `<label class="chk"><input type="checkbox" data-check="${id}|${f.k}|${esc(o)}" ${sel.includes(o) ? "checked" : ""}><span>${esc(o)}</span></label>`).join("")}</div>`; }
  if (f.t === "rows") {
    const rows = rowsData(id, f);
    return `<div class="lab">${esc(f.label)}</div>${rows.map((r, ri) => `<div class="rowset">${f.cols.map((c, ci) => `<input placeholder="${esc(c)}" aria-label="${esc(c)}" data-form="${id}" data-k="${f.k}" data-r="${ri}" data-c="${ci}" value="${esc(r[ci] || "")}" ${f.preset && ci === 0 ? "readonly" : ""}>`).join("")}${!f.preset && !f.fixed ? `<button class="x" data-act="delrow" data-f="${id}|${f.k}|${ri}" aria-label="Remove row">✕</button>` : ""}</div>`).join("")}${!f.preset && !f.fixed ? `<button class="btn ghost small" data-act="addrow" data-f="${id}|${f.k}">+ Add row</button>` : ""}`;
  }
  return "";
}
function formView(id) {
  const sc = SCHEMAS[id];
  return `<a class="back" href="#build">← Build</a><h1>${sc.title}</h1><p class="muted">${esc(sc.intro)}</p>
  ${id === "family" ? `<p class="small">Follows the structure of the Church's Family Emergency Planning Guide. <a href="#church">See the Church resources</a>.</p>` : `<p class="small">Coordinate with your ward, stake, or city plan. <a href="#church">See the Church resources</a>.</p>`}
  <div class="bar-actions"><button class="btn" data-act="print" data-f="${id}">Print / save as PDF</button>${id === "family" ? `<button class="btn ghost" data-act="printice">Print ICE cards</button>` : ""}<button class="btn ghost" data-act="copyplan" data-f="${id}">Copy as text</button><a class="btn ghost" href="#print">More print options</a></div><p class="muted small">To save a PDF, choose Save as PDF on the print screen. <a href="#print">How?</a></p><div id="msg" class="muted small"></div>
  ${sc.sections.map(s => `<section class="card form"><h2>${esc(s.h)}</h2>${s.hint ? `<p class="muted small">${esc(s.hint)}</p>` : ""}${s.fields.map(f => fieldHTML(id, f)).join("")}</section>`).join("")}`;
}
const bkReminder = id => {
  const filled = JSON.stringify(S[id] || {}).replace(/[{}\[\]",:\s]|true|false|null/g, "").length > 0;
  return filled && !S.bk ? `<section class="card warn-card"><h2>💾 ${T2("Download a backup", "Descargue un respaldo")}</h2><p>${T2("Your plan is saved only on this device. Download a backup so you do not lose it if the phone is lost or the browser is cleared.", "Su plan se guarda solo en este dispositivo. Descargue un respaldo para no perderlo si pierde el teléfono o se borra el navegador.")}</p><button class="btn" data-act="dlbackup">${T2("Download backup file", "Descargar archivo de respaldo")}</button><div id="msg" class="muted small" role="status"></div></section>` : "";
};
V.family = () => formView("family") + bkReminder("family");
V.community = () => formView("community");
function planText(id) {
  const sc = SCHEMAS[id], d = S[id]; const out = [sc.title.toUpperCase(), "Updated " + new Date().toLocaleDateString(), ""];
  sc.sections.forEach(s => {
    out.push("== " + s.h + " ==");
    s.fields.forEach(f => {
      if (f.t === "rows") { const r = rowsData(id, f).filter(x => x.some(c => c && (!f.preset || c !== x[0]) )); out.push(f.label + ":"); if (!r.length) out.push("  (blank)"); r.forEach(x => out.push("  - " + x.filter(Boolean).join(" | "))); }
      else if (f.t === "checks") out.push(f.label + ": " + ((d[f.k] || []).join(", ") || "(none)"));
      else out.push(f.label + ": " + (d[f.k] || "(blank)"));
    });
    out.push("");
  });
  return out.join("\n");
}
function planHTML(id, blank) {
  const sc = SCHEMAS[id], d = blank ? {} : S[id];
  return `<h1>${esc(sc.title)}</h1><p class="small">${blank ? "Blank worksheet. Write in pen or pencil." : "Updated " + new Date().toLocaleDateString()}</p>` + sc.sections.map(s => `<h2>${esc(s.h)}</h2>` + s.fields.map(f => {
    if (f.t === "rows") { const r = rowsData(id, f, blank); return `<h3>${esc(f.label)}</h3><table class="${blank ? "blank" : ""}"><tr>${f.cols.map(c => `<th>${esc(c)}</th>`).join("")}</tr>${r.map(x => `<tr>${x.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table>`; }
    if (f.t === "checks") return blank ? `<p><b>${esc(f.label)}:</b> ${f.opts.map(o => "&#9744; " + esc(o)).join("&nbsp;&nbsp; ")}</p>` : `<p><b>${esc(f.label)}:</b> ${esc((d[f.k] || []).join(", ") || "-")}</p>`;
    if (blank) return `<p><b>${esc(f.label)}:</b></p><div class="wl"></div>${f.t === "area" ? `<div class="wl"></div><div class="wl"></div>` : ""}`;
    return `<p><b>${esc(f.label)}:</b><br>${esc(d[f.k] || "").replace(/\n/g, "<br>") || "&nbsp;"}</p>`;
  }).join("")).join("");
}

/* ---------- v10: print and save as PDF ---------- */
const PRT = {
  en: { title: "Print or save my plans", intro: "Make paper copies for your go-bag and a PDF to keep on your phone or in the cloud. Everything is built from what you entered on this device.", howH: "How to save as a PDF", how: ["Tap a button below. Your print screen opens.", "<b>iPhone or iPad:</b> on the print preview, pinch outward with two fingers to turn it into a PDF, then tap Share and Save to Files.", "<b>Android:</b> choose <b>Save as PDF</b> as the printer, then tap the PDF button.", "<b>Computer:</b> choose <b>Save as PDF</b> as the destination.", "Move the PDF to your cloud (Google Drive, iCloud, OneDrive, Dropbox) and print a paper copy for your go-bag."], filled: "Filled in with my information", blankH: "Blank worksheets to write by hand", blankIntro: "For power outages, older family members, or anyone who prefers paper.", bind: "Everything in one binder", bindS: "Family plan, community plan, readiness checklist, kit lists, autonomy numbers, and ICE cards", fam: "Family plan", com: "Community plan", ice: "ICE cards (In Case of Emergency)", ready: "Readiness checklist", kit: "Kit lists", bfam: "Blank family plan", bcom: "Blank community plan", bice: "Blank ICE cards", bready: "Blank readiness checklist", bkit: "Blank kit checklist", bkH: "Printing does not back up your data", bkP: "Download a backup file too, and save it with your PDFs. If you clear your browser or change phones, a backup lets you restore everything.", bkBtn: "Download backup file", priv: "Printed pages may include phone numbers, medical notes, and addresses you typed. Keep paper copies in a safe place and share PDFs carefully.", noice: "Add at least one person under In Case of Emergency cards in the Family Plan first.", esn: "", back: "← Build" },
  es: { title: "Imprimir o guardar mis planes", intro: "Haga copias en papel para su mochila de emergencia y un PDF para guardar en su teléfono o en la nube. Todo se arma con lo que usted escribió en este dispositivo.", howH: "Cómo guardar como PDF", how: ["Toque un botón de abajo. Se abre la pantalla de impresión.", "<b>iPhone o iPad:</b> en la vista previa, separe dos dedos para convertirla en PDF, luego toque Compartir y Guardar en Archivos.", "<b>Android:</b> elija <b>Guardar como PDF</b> como impresora y toque el botón de PDF.", "<b>Computadora:</b> elija <b>Guardar como PDF</b> como destino.", "Pase el PDF a su nube (Google Drive, iCloud, OneDrive, Dropbox) e imprima una copia en papel para su mochila."], filled: "Con mi información", blankH: "Hojas en blanco para escribir a mano", blankIntro: "Para cortes de luz, familiares mayores o quien prefiera papel.", bind: "Todo en una carpeta", bindS: "Plan familiar, plan comunitario, lista de preparación, listas de equipo, números de autonomía y tarjetas ICE", fam: "Plan familiar", com: "Plan comunitario", ice: "Tarjetas ICE (en caso de emergencia)", ready: "Lista de preparación", kit: "Listas de equipo", bfam: "Plan familiar en blanco", bcom: "Plan comunitario en blanco", bice: "Tarjetas ICE en blanco", bready: "Lista de preparación en blanco", bkit: "Lista de equipo en blanco", bkH: "Imprimir no guarda una copia de sus datos", bkP: "Descargue también un archivo de respaldo y guárdelo con sus PDF. Si borra los datos del navegador o cambia de teléfono, el respaldo le permite restaurar todo.", bkBtn: "Descargar archivo de respaldo", priv: "Las páginas impresas pueden incluir teléfonos, notas médicas y direcciones que usted escribió. Guarde las copias en un lugar seguro y comparta los PDF con cuidado.", noice: "Primero agregue al menos una persona en las tarjetas ICE del Plan familiar.", esn: "Los formularios todavía se imprimen en inglés.", back: "← Construir" }
};
function iceHTML(rows, blank) {
  const oc = blank ? "" : ((S.family.outcontact || [[]])[0] || []).filter(Boolean).join(", ");
  return `<h1>In Case of Emergency cards</h1><p class="small">Cut out, fold, and carry one per person.</p><div class="icegrid">${rows.map(r => `<div class="ice"><b>IN CASE OF EMERGENCY</b><p><u>Name:</u> ${esc(r[0] || "")}</p><p><u>Date of birth:</u> ${esc(r[1] || "")}</p><p><u>Medical:</u> ${esc(r[2] || "")}</p><p><u>Contact:</u> ${esc(r[3] || "")}</p><p><u>Out-of-town contact:</u> ${esc(oc)}</p></div>`).join("")}</div>`;
}
function iceRows(blank) { if (blank) return [0, 1, 2, 3, 4, 5].map(() => ["", "", "", ""]); return rowsData("family", findField("family", "ice")).filter(r => r.some(Boolean)); }
function readyHTML(blank) {
  return `<h1>Readiness checklist</h1><p class="small">${blank ? "Blank checklist. Tick each item when it is done." : "Printed " + new Date().toLocaleDateString()}</p>` + RG.capabilities.map(c => `<h2>${esc(c.name)}</h2>` + [1, 2, 3, 4].map(t => `<h3>Tier ${t}: ${esc(RG.tierNames[t])}</h3>` + (c.tiers[t] || []).map((it, i) => `<p class="ck">${!blank && S.bench[`${c.id}.${t}.${i}`] ? "&#9745;" : "&#9744;"} ${esc(it)}</p>`).join("")).join("")).join("");
}
function kitPrintHTML(blank) {
  const L = RG.kitLayers;
  return `<h1>Kit lists</h1><p class="small">${blank ? "Blank checklist. Quantities are for a household of " + (+S.hh.people || 1) + "." : "For " + (+S.hh.people || 1) + " people, " + (+S.hh.pets || 0) + " pets. Printed " + new Date().toLocaleDateString()}</p>` + Object.keys(L).map(layer => {
    const items = RG.kit.filter(i => i.layers.includes(layer) && kitQty(i, layer) > 0), cats = [...new Set(items.map(i => i.cat))], days = S.kitDays[layer] || L[layer].days;
    return `<h2>${esc(L[layer].name)} (${days} days)</h2>` + cats.map(c => `<h3>${esc(c)}</h3>` + items.filter(i => i.cat === c).map(i => `<p class="ck">${!blank && S.kit[layer + "_" + i.id] ? "&#9745;" : "&#9744;"} <b>${kitQty(i, layer)} ${esc(i.unit)}</b> ${esc(i.name)}</p>`).join("")).join("");
  }).join("");
}
function autoPrintHTML() {
  const a = S.auto, p = Math.max(1, +a.people || 1), f = n => (n >= 10 ? Math.round(n) : n.toFixed(1));
  const rows = [["Water (gallons stored)", +a.water || 0, (+a.water || 0) / p], ["Food (total calories)", +a.kcal || 0, (+a.kcal || 0) / (p * 2000)], ["Medication (days on hand)", +a.meds || 0, +a.meds || 0]];
  return `<h1>Autonomy numbers</h1><p class="small">Printed ${new Date().toLocaleDateString()}. ${p} people.</p><table><tr><th>Resource</th><th>Amount</th><th>Days you can sustain</th></tr>${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${f(r[2])}</td></tr>`).join("")}</table><p><b>Weakest link: ${f(Math.min(...rows.map(r => r[2])))} days</b></p>`;
}
/* ---------- v11: Documents vault ---------- */
const VAULT = {
  en: {
    title: "Documents Vault", intro: "Make copies of your most important papers and keep them on an encrypted thumb drive, in a fireproof bag, or in secure cloud storage. Tick each item once it is scanned or copied. Items marked ★ are the hardest to replace.",
    copiesNote: "Keep copies, not originals. Protect these files like cash.",
    secs: [
      ["Identity and civil records", [["Birth certificates for everyone in the family", 1], ["Marriage certificate, and any divorce decrees or name-change orders", 1], ["Social Security cards, front and back", 1], ["Passports and passport cards", 1], ["Driver licenses and state IDs"], ["Other licenses and certifications (professional, concealed carry, radio)"], ["Military discharge papers, if any"], ["Citizenship or naturalization papers, if any"], ["Adoption or guardianship papers, if any"], ["A recent photo of each family member, for IDs and reunification"]]],
      ["Legal and estate", [["Wills, trusts, and powers of attorney (financial and medical)", 1], ["Healthcare directives and living wills"], ["Guardian choices for your children"], ["Important contracts and agreements"], ["Business formation documents, if you have a business"]]],
      ["Property and housing", [["Home deed, title, and mortgage or loan papers", 1], ["Vehicle titles and registrations", 1], ["Property tax statements, and a survey or plat map"], ["Permits for pools, sheds, and other improvements"], ["Lease and landlord contact, if renting (and any move-in condition records)"]]],
      ["Insurance", [["Policy declaration pages: home or renters, auto, life, health, dental, vision"], ["Insurance claim phone numbers and your policy numbers"], ["Flood or umbrella policies, if you have them"]]],
      ["Financial", [["Last 2 to 3 years of tax returns"], ["Recent bank, retirement, and investment statements"], ["List of every account with institution, type, and phone number (no passwords)"], ["Loan documents and payoff information"], ["Credit card list with issuer phone numbers, for reporting a loss"], ["Pay stubs, W-2s, and employer benefit papers"], ["Safe-deposit box inventory, if any"]]],
      ["Medical", [["Immunization records for everyone", 1], ["Medication lists with doses, prescriber, and pharmacy"], ["Allergy and health condition summaries"], ["Glasses and contact lens prescriptions"], ["Medical device information"], ["Insurance cards, front and back"], ["Doctor, dentist, and specialist contacts"], ["Pet vet and vaccination records (shelters and boarding ask for them)"]]],
      ["Family and school", [["School records and report cards"], ["Diplomas, transcripts, and professional credentials"], ["Faith community membership and ordinance records"], ["Irreplaceable family photos and family history files"]]],
      ["Home and belongings", [["Photo and video inventory of every room, with serial numbers of valuables (for insurance claims)", 1], ["Receipts, warranties, and manuals for key equipment (water heater, generator, radios)"], ["Utility account numbers and shutoff locations, with a simple home diagram"]]],
      ["Emergency plans and contacts", [["Family contact list with phones, addresses, and out-of-area contacts", 1], ["Rally point maps and evacuation routes"], ["Radio plans, channel lists, and frequencies"], ["Work, school, and community emergency contacts"], ["Local, county, and state maps"]]],
      ["Digital access", [["Password manager recovery kit (keep it encrypted)"], ["Two-factor backup codes"], ["Recovery keys for devices and accounts"], ["Domain, hosting, and business account information, if any"]]]
    ],
    howH: "How to store it safely",
    how: ["<b>Encrypt the drive.</b> Use BitLocker (Windows), an encrypted disk image or encrypted drive (Mac), or VeraCrypt. This matters most for the ★ items. Write the password down and keep it somewhere safe and separate.", "<b>Keep two copies in two places,</b> such as one at home and one with a trusted family member or in secure cloud storage.", "<b>Make a printed index</b> of what is on each drive. Leave sensitive numbers off it.", "<b>Check and refresh your drives every 6 to 12 months.</b> Flash drives can fail without warning.", "<b>Scan as PDF at 300 dpi,</b> front and back, and name files the same way each time, for example ID_Birth-Cert_Maria.pdf.", "<b>Keep a small paper copy</b> of the most important items in your go-bag, in a waterproof bag."],
    whereH: "Where my copies are", d1: "Drive or copy 1: what it is and where it is kept", d2: "Drive or copy 2: what it is and where it is kept", rf: "Last refreshed (date)", whereNote: "Do not write passwords or account numbers here.",
    prog: "scanned or copied", pr1: "Print my checklist", pr2: "Print blank checklist", pr3: "Print drive index", save: "To save a PDF, choose Save as PDF on the print screen.", idxTitle: "Drive index", idxNote: "List what is on each drive. Do not write passwords or account numbers here.", idxCols: ["Folder or file group", "Drive 1", "Drive 2", "Last updated"]
  },
  es: {
    title: "Bóveda de documentos", intro: "Haga copias de sus papeles más importantes y guárdelas en una memoria USB cifrada, en una bolsa a prueba de fuego o en almacenamiento seguro en la nube. Marque cada artículo cuando ya lo haya escaneado o copiado. Los artículos con ★ son los más difíciles de reemplazar.",
    copiesNote: "Guarde copias, no originales. Proteja estos archivos como si fueran dinero en efectivo.",
    secs: [
      ["Identidad y registros civiles", [["Actas de nacimiento de todos en la familia", 1], ["Acta de matrimonio y, si las hay, sentencias de divorcio u órdenes de cambio de nombre", 1], ["Tarjetas del Seguro Social, frente y reverso", 1], ["Pasaportes y tarjetas de pasaporte", 1], ["Licencias de conducir e identificaciones estatales"], ["Otras licencias y certificaciones (profesionales, portación de armas, radio)"], ["Papeles de baja militar, si los hay"], ["Papeles de ciudadanía o naturalización, si los hay"], ["Papeles de adopción o tutela, si los hay"], ["Una foto reciente de cada familiar, para identificaciones y para reunirse"]]],
      ["Legal y herencia", [["Testamentos, fideicomisos y poderes notariales (financieros y médicos)", 1], ["Directivas médicas anticipadas y testamentos vitales"], ["Quién cuidaría a sus hijos (tutores elegidos)"], ["Contratos y acuerdos importantes"], ["Documentos de constitución de su negocio, si tiene uno"]]],
      ["Propiedad y vivienda", [["Escritura de la casa, título y papeles de la hipoteca o del préstamo", 1], ["Títulos y registros de vehículos", 1], ["Estados de impuestos de la propiedad y un plano o mapa del terreno"], ["Permisos de piscinas, cobertizos y otras mejoras"], ["Contrato de renta y contacto del propietario, si renta (y registros del estado de la vivienda al mudarse)"]]],
      ["Seguros", [["Páginas de declaraciones de las pólizas: casa o inquilino, auto, vida, salud, dental, vista"], ["Teléfonos de reclamos de las aseguradoras y números de póliza"], ["Pólizas de inundación o de responsabilidad adicional, si las tiene"]]],
      ["Finanzas", [["Declaraciones de impuestos de los últimos 2 a 3 años"], ["Estados recientes de cuentas bancarias, de jubilación y de inversión"], ["Lista de todas las cuentas con institución, tipo y teléfono (sin contraseñas)"], ["Documentos de préstamos e información para pagarlos"], ["Lista de tarjetas de crédito con los teléfonos de cada emisor, para reportar una pérdida"], ["Talones de pago, formularios W-2 y papeles de beneficios del empleo"], ["Inventario de la caja de seguridad del banco, si la tiene"]]],
      ["Médico", [["Registros de vacunas de todos", 1], ["Listas de medicamentos con dosis, quién los receta y farmacia"], ["Resúmenes de alergias y afecciones de salud"], ["Recetas de lentes y lentes de contacto"], ["Información de aparatos médicos"], ["Tarjetas del seguro médico, frente y reverso"], ["Contactos del médico, dentista y especialistas"], ["Registros del veterinario y vacunas de mascotas (los refugios y hoteles para mascotas los piden)"]]],
      ["Familia y escuela", [["Registros escolares y boletas de calificaciones"], ["Diplomas, certificados de estudios y credenciales profesionales"], ["Registros de membresía y ordenanzas de su comunidad de fe"], ["Fotos familiares y archivos de historia familiar que no se pueden reemplazar"]]],
      ["Casa y pertenencias", [["Inventario de fotos y videos de cada cuarto, con números de serie de objetos de valor (para reclamos al seguro)", 1], ["Recibos, garantías y manuales de equipo importante (calentador de agua, generador, radios)"], ["Números de cuenta de servicios y ubicación de las llaves de paso, con un dibujo sencillo de la casa"]]],
      ["Planes de emergencia y contactos", [["Lista de contactos de la familia con teléfonos, direcciones y contactos fuera del área", 1], ["Mapas de los puntos de reunión y rutas de evacuación"], ["Planes de radio, lista de canales y frecuencias"], ["Contactos de emergencia del trabajo, la escuela y la comunidad"], ["Mapas locales, del condado y del estado"]]],
      ["Acceso digital", [["Kit de recuperación del administrador de contraseñas (manténgalo cifrado)"], ["Códigos de respaldo de la verificación en dos pasos"], ["Claves de recuperación de dispositivos y cuentas"], ["Información de dominio, alojamiento web y cuentas del negocio, si las hay"]]]
    ],
    howH: "Cómo guardarlo de forma segura",
    how: ["<b>Cifre la unidad.</b> Use BitLocker (Windows), una imagen de disco cifrada o una unidad cifrada (Mac), o VeraCrypt. Es lo más importante para los artículos con ★. Anote la contraseña y guárdela en un lugar seguro y aparte.", "<b>Guarde dos copias en dos lugares,</b> por ejemplo una en casa y otra con un familiar de confianza o en almacenamiento seguro en la nube.", "<b>Haga un índice impreso</b> de lo que hay en cada unidad. No anote en él números delicados.", "<b>Revise y renueve sus unidades cada 6 a 12 meses.</b> Las memorias USB pueden fallar sin aviso.", "<b>Escanee en PDF a 300 ppp,</b> frente y reverso, y ponga los nombres de archivo siempre de la misma forma, por ejemplo ID_Acta-Nacimiento_Maria.pdf.", "<b>Guarde una copia en papel</b> de lo más importante en su mochila de emergencia, dentro de una bolsa impermeable."],
    whereH: "Dónde están mis copias", d1: "Unidad o copia 1: qué es y dónde se guarda", d2: "Unidad o copia 2: qué es y dónde se guarda", rf: "Última renovación (fecha)", whereNote: "No escriba aquí contraseñas ni números de cuenta.",
    prog: "escaneados o copiados", pr1: "Imprimir mi lista", pr2: "Imprimir lista en blanco", pr3: "Imprimir índice de unidades", save: "Para guardar un PDF, elija Guardar como PDF en la pantalla de impresión.", idxTitle: "Índice de unidades", idxNote: "Anote lo que hay en cada unidad. No escriba aquí contraseñas ni números de cuenta.", idxCols: ["Carpeta o grupo de archivos", "Unidad 1", "Unidad 2", "Última actualización"]
  }
};
function vaultTotals() { const v = VAULT[LG()]; let n = 0, d = 0; v.secs.forEach((s, si) => s[1].forEach((it, ii) => { n++; if (S.vault.c[si + "." + ii]) d++; })); return { n, d }; }
V.vault = function () {
  const v = VAULT[LG()], t = vaultTotals();
  return `<a class="back" href="#build">${LG() === "es" ? "← Construir" : "← Build"}</a><h1>🗄️ ${v.title}</h1><p class="muted">${v.intro}</p><div class="note warn"><b>${LG() === "es" ? "Importante" : "Important"}</b> ${v.copiesNote}</div>
  <div class="bar-actions"><button class="btn" data-act="pr" data-w="vault">${v.pr1}</button><button class="btn ghost" data-act="pr" data-w="bvault">${v.pr2}</button><button class="btn ghost" data-act="pr" data-w="vindex">${v.pr3}</button></div><p class="muted small">${v.save}</p><div id="msg" class="muted small" role="status"></div>
  <div class="progress"><b>${t.d} / ${t.n}</b> ${v.prog}<span class="bt"><i style="width:${Math.round(100 * t.d / t.n)}%"></i></span></div>
  ${v.secs.map((s, si) => `<section class="card"><h2>${s[0]}</h2>${s[1].map((it, ii) => `<label class="chk"><input type="checkbox" data-vault="${si}.${ii}" ${S.vault.c[si + "." + ii] ? "checked" : ""}><span>${it[1] ? "★ " : ""}${it[0]}</span></label>`).join("")}</section>`).join("")}
  <section class="card form"><h2>${v.whereH}</h2><p class="muted small">${v.whereNote}</p><div class="note warn"><b>${T2("Important", "Importante")}</b> ${T2("Don't type passwords, bank numbers or ID numbers here. Write where the paper copy is kept instead.", "No escriba contraseñas, números de banco ni de identificación aquí. Escriba dónde está la copia en papel.")}</div><label>${v.d1}<input data-vf="d1" value="${esc(S.vault.d1 || "")}"></label><label>${v.d2}<input data-vf="d2" value="${esc(S.vault.d2 || "")}"></label><label>${v.rf}<input type="date" data-vf="rf" value="${esc(S.vault.rf || "")}"></label></section>
  <section class="card"><h2>${v.howH}</h2><ul>${v.how.map(x => `<li>${x}</li>`).join("")}</ul></section>
  <p class="muted small">${LG() === "es" ? "Esta herramienta da orientación general. Para su caso, pregunte a su abogado, banco o aseguradora." : "General guidance only. For your own situation, ask your attorney, bank, or insurer."}</p>`;
};
function vaultPrintHTML(blank) {
  const v = VAULT[LG()], d = new Date().toLocaleDateString();
  return `<h1>${v.title}</h1><p class="small">${blank ? "" : d + ". "}${v.copiesNote}</p>` + v.secs.map((s, si) => `<h2>${s[0]}</h2>` + s[1].map((it, ii) => `<p class="ck">${!blank && S.vault.c[si + "." + ii] ? "&#9745;" : "&#9744;"} ${it[1] ? "&#9733; " : ""}${it[0]}</p>`).join("")).join("") + `<h2>${v.whereH}</h2><p><b>${v.d1}:</b> ${blank ? "" : esc(S.vault.d1 || "")}</p>${blank || !S.vault.d1 ? '<div class="wl"></div>' : ""}<p><b>${v.d2}:</b> ${blank ? "" : esc(S.vault.d2 || "")}</p>${blank || !S.vault.d2 ? '<div class="wl"></div>' : ""}<p><b>${v.rf}:</b> ${blank ? "" : esc(S.vault.rf || "")}</p>` + `<h2>${v.howH}</h2><ul>${v.how.map(x => `<li>${x}</li>`).join("")}</ul>`;
}
function vaultIndexHTML() {
  const v = VAULT[LG()];
  return `<h1>${v.idxTitle}</h1><p class="small">${v.idxNote}</p><table class="blank"><tr>${v.idxCols.map(c => `<th>${c}</th>`).join("")}</tr>${[...Array(18)].map(() => `<tr>${v.idxCols.map(() => "<td></td>").join("")}</tr>`).join("")}</table>`;
}

const PB = '<div class="pb"></div>';
function printDoc(w) {
  const t = PRT[LG()]; let h = "";
  if (w === "family" || w === "community") h = planHTML(w);
  else if (w === "bfamily") h = planHTML("family", true);
  else if (w === "bcommunity") h = planHTML("community", true);
  else if (w === "ready") h = readyHTML(false);
  else if (w === "bready") h = readyHTML(true);
  else if (w === "kit") h = kitPrintHTML(false);
  else if (w === "bkit") h = kitPrintHTML(true);
  else if (w === "bice") h = iceHTML(iceRows(true), true);
  else if (w === "ice") { const r = iceRows(false); if (!r.length) { msg(t.noice); return; } h = iceHTML(r, false); }
  else if (w === "mybinder") h = myBinderHTML();
  else if (w === "vault") h = vaultPrintHTML(false);
  else if (w === "bvault") h = vaultPrintHTML(true);
  else if (w === "vindex") h = vaultIndexHTML();
  else if (w === "tester") { const es = LG() === "es", ln = '<div style="border-bottom:1px solid #000;height:1.9em;margin:.2em 0"></div>', q = es ? ["¿Dónde se atoró o se confundió?", "¿Qué fue difícil de leer o entender?", "¿Qué estaba muy pequeño, muy rápido o difícil de oír?", "¿Qué cambiaría?", "¿La usaría en una emergencia? ¿Por qué sí o por qué no?"] : ["Where did you get stuck or confused?", "What was hard to read or understand?", "What was too small, too fast or hard to hear?", "What would you change?", "Would you use this in an emergency? Why or why not?"]; h = `<h1>${es ? "Hoja para probadores de Family Ark" : "Family Ark tester sheet"}</h1><p>${es ? "Nombre (opcional):" : "Name (optional):"} ______________________ ${es ? "Edad:" : "Age:"} ______ ${es ? "Idioma:" : "Language:"} ______</p><p>${es ? "Marque cualquier cosa que fue confusa, pequeña o difícil. No escriba contraseñas ni números de identificación." : "Mark anything that was confusing, too small or hard to use. Please do not write passwords or ID numbers."}</p>${q.map(x => `<p><b>${x}</b></p>${ln}${ln}`).join("")}`; }
  else if (w === "app") { const es = LG() === "es", url = location.href.split("#")[0]; h = `<h1>${es ? "Obtenga Family Ark en su teléfono" : "Get Family Ark on your phone"}</h1><p style="font-size:1.4em;word-break:break-all"><b>${esc(url)}</b></p><div style="margin:12px 0">${QRSVG}</div><ol style="font-size:1.2em"><li>${es ? "iPhone: abra el enlace en Safari. Toque Compartir, luego Agregar a pantalla de inicio." : "iPhone: open the link in Safari. Tap Share, then Add to Home Screen."}</li><li>${es ? "Android: abra el enlace en Chrome. Toque el menú, luego Instalar app." : "Android: open the link in Chrome. Tap the menu, then Install app."}</li><li>${es ? "Ábrala una vez con internet. Después funciona sin internet." : "Open it once with internet. After that it works with no internet."}</li></ol><p>${es ? "En una emergencia, llame al 911." : "In an emergency, call 911."}</p>`; }
  else if (w === "binder") { const r = iceRows(false); h = `<h1>Family Ark emergency binder</h1><p>Printed ${new Date().toLocaleDateString()}. Keep this with your go-bag. In an emergency, call 911.</p><p class="small">General guidance only. For your home, ask your city, utility, doctor or provider.</p>${PB}${planHTML("family")}${PB}${planHTML("community")}${PB}${readyHTML(false)}${PB}${kitPrintHTML(false)}${PB}${autoPrintHTML()}${PB}${vaultPrintHTML(false)}${PB}${milestonesHTML()}${r.length ? PB + iceHTML(r, false) : ""}`; }
  else return;
  $("#printout").innerHTML = h;
  try { window.print(); } catch (x) { msg("Printing isn't available here. Use Copy as text on the plan pages."); }
}
V.print = function () {
  const t = PRT[LG()], b = (w, label, sub, cls) => `<button class="btn ${cls || "ghost"} prb" data-act="pr" data-w="${w}">${label}${sub ? `<br><span class="small">${sub}</span>` : ""}</button>`;
  return `<a class="back" href="#build">${t.back}</a><h1>${t.title}</h1><p class="muted">${t.intro}</p>${t.esn ? `<p class="small muted">${t.esn}</p>` : ""}
  <section class="card"><h2>${t.howH}</h2><ol>${t.how.map(x => `<li>${x}</li>`).join("")}</ol></section>
  <section class="card"><h2>${t.filled}</h2><div class="prgrid">${b("binder", "🗂 " + t.bind, t.bindS, "")}${b("family", t.fam)}${b("community", t.com)}${b("ice", t.ice)}${b("ready", t.ready)}${b("kit", t.kit)}${b("mybinder", "🗂 " + HU().title, HU().printS)}</div></section>
  <section class="card"><h2>${t.blankH}</h2><p class="muted small">${t.blankIntro}</p><div class="prgrid">${b("app", "📲 " + (LG() === "es" ? "Tarjeta para obtener la app" : "Get-the-app card"), LG() === "es" ? "Para compartir con familia y vecinos" : "To share with family and neighbors")}${b("tester", "📝 " + (LG() === "es" ? "Hoja para probadores" : "Tester sheet"), LG() === "es" ? "Para que alguien pruebe la app y anote" : "For someone trying the app to write notes")}${b("vault", "🗄️ " + (LG() === "es" ? "Bóveda de documentos (mi lista)" : "Documents Vault checklist"))}${b("bvault", LG() === "es" ? "Bóveda de documentos en blanco" : "Blank Documents Vault checklist")}${b("vindex", LG() === "es" ? "Índice de unidades (en blanco)" : "Blank drive index")}${b("bfamily", t.bfam)}${b("bcommunity", t.bcom)}${b("bice", t.bice)}${b("bready", t.bready)}${b("bkit", t.bkit)}</div></section>
  <section class="card warn-card"><h2>${t.bkH}</h2><p>${t.bkP}</p><button class="btn" data-act="dlbackup">${t.bkBtn}</button><div id="msg" class="muted small" role="status"></div></section>
  <p class="muted small">${t.priv}</p>`;
};

/* ----- hazards + stress ----- */
V.hazards = function (id) {
  if (id) {
    const h = RG.hazards.find(x => x.id === id); if (!h) return V.hazards();
    const list = (t, a, cls) => `<section class="card ${cls || ""}"><h2>${t}</h2><ul>${a.map(x => `<li>${md(x)}</li>`).join("")}</ul></section>`;
    return `<a class="back" href="#hazards">← All hazards</a><h1>${h.icon} ${esc(h.name)}</h1>
    <div class="note big"><b>What this takes away</b>${esc(h.consequences)}</div>
    ${list("Before", h.before)}${list("During", h.during)}${list("After", h.after)}${list("Common mistakes", h.mistakes, "warncard")}
    <section class="card challenge"><h2>Think outside the box</h2><p>${esc(h.think)}</p></section>
    <p class="muted small">Educational guidance only. In an emergency, follow instructions from local officials and call your emergency number.</p>`;
  }
  return `<h1>Hazard Guides</h1><p class="muted">Situation checklists built on the same capabilities. Each ends with a thinking prompt.</p>${RG.hazards.map(h => `<a class="row-link card" href="#hazards-${h.id}"><span class="ic">${h.icon}</span><span><b>${esc(h.name)}</b><br><span class="muted small">Takes away: ${esc(h.consequences)}</span></span></a>`).join("")}`;
};
V.stress = function (id) {
  if (id) {
    const s = RG.stress.find(x => x.id === id); if (!s) return V.stress();
    const a = S.stress[id] || {};
    return `<a class="back" href="#stress">← All stress tests</a><h1>${s.icon} ${esc(s.name)}</h1>
    <div class="note big"><b>Scenario</b>${esc(s.setup)}</div>
    ${s.prompts.map((p, i) => `<section class="card"><h2>${i + 1}. ${esc(p)}</h2><textarea rows="3" data-stress="${id}|${i}" placeholder="Your answer (saved on this device)">${esc(a[i] || "")}</textarea></section>`).join("")}
    <section class="card accent"><h2>What strong plans tend to do</h2><button class="btn ghost" data-act="reveal">Show after you've answered</button><p id="insight" hidden>${esc(s.insight)}</p></section>`;
  }
  return `<h1>Stress Tests</h1><p class="muted">Red-team your own plan. Read the scenario, answer every prompt in writing, then compare with what strong plans tend to do. Every gap you find is a free improvement.</p>${RG.stress.map(s => { const n = Object.values(S.stress[s.id] || {}).filter(Boolean).length; return `<a class="row-link card" href="#stress-${s.id}"><span class="ic">${s.icon}</span><span><b>${esc(s.name)}</b><br><span class="muted small">${esc(setupExcerpt(s.setup))}</span><br><span class="chip ${n === s.prompts.length ? "ok" : ""}">${n}/${s.prompts.length} answered</span></span></a>`; }).join("")}`;
};


V.church = () => {
  const L = (u, t, d) => `<a class="row-link card ext" href="${u}" target="_blank" rel="noopener"><span class="ic">↗</span><span><b>${esc(t)}</b><br><span class="muted small">${esc(d)}</span></span></a>`;
  return `<a class="back" href="#guides">← Guides</a><h1>Church Resources</h1>
  <p class="muted">How Family Ark lines up with the emergency preparedness materials from The Church of Jesus Christ of Latter-day Saints. The summaries are in our own words; open the official pages for the full text, forms, and current guidance.</p>
  <div class="note big"><b>The guiding idea</b>The Church's counsel is built on Doctrine and Covenants 38:30: "If ye are prepared ye shall not fear." Its materials describe preparedness as emergency planning, home storage and production, financial preparedness, and emotional preparedness.</div>
  <section class="card"><h2>How the Church's family plan maps to this app</h2>
  <div class="tw" tabindex="0" role="group" aria-label="Table"><table class="xwalk"><tr><th>Church plan element</th><th>In Family Ark</th></tr>
  <tr><td>List likely disasters and personal crises; see which disruptions they cause</td><td>Family Plan: Risks and disruptions. Lesson: Think in Consequences.</td></tr>
  <tr><td>Plan resources for short, mid, and long-term disruptions</td><td>Family Plan grid (1-3 days, 3 days to 2 weeks, 2 weeks to 2+ months). Ladder tiers 72 hours, 2 weeks, 3 months.</td></tr>
  <tr><td>Communication plan with an out-of-town contact</td><td>Family Plan: Contacts and Communication (PACE). Lesson: Communication.</td></tr>
  <tr><td>Reunification: family, alternate, school or child-care, and ward or stake gathering places</td><td>Family Plan: Meeting places, with a ward, stake, or community field.</td></tr>
  <tr><td>In Case of Emergency cards for each person</td><td>Family Plan: ICE cards, with a Print ICE cards button.</td></tr>
  <tr><td>Special needs and who is responsible</td><td>Family Plan: Special needs table. Lesson: Make a Plan.</td></tr>
  <tr><td>Evacuation plan, two routes, leave within about 10 minutes</td><td>Family Plan routes. Lesson: Deciding Under Stress, with drills. Stress test: 15 Minutes to Leave.</td></tr>
  <tr><td>Emergency kit for each person, with comfort items for children</td><td>Kit Builder (go-bag, home, vehicle). Lesson: Make a Kit.</td></tr>
  <tr><td>Three-month food supply, then longer-term staples, built gradually</td><td>Ladder Tier 3 for food. Lesson: Food. Autonomy Calculator.</td></tr>
  <tr><td>Financial preparedness</td><td>Lesson: Money and Mind.</td></tr>
  <tr><td>Emotional preparedness</td><td>Lesson: Money and Mind. Medical lesson (morale).</td></tr>
  <tr><td>After a disaster: care, locate family, report status to ministering contacts or leaders</td><td>Family Plan: After a disaster.</td></tr>
  <tr><td>Coordinate with ward, stake, and community plans</td><td>Community Plan Builder, with a ward and stake plan field and Ladder Tier 4.</td></tr></table></div></section>
  <section class="card"><h2>Using this at ward level</h2><p>Church guidance asks wards and stakes to keep their own emergency plan and to encourage members to make family plans and join community preparedness events. Use the Community Plan Builder to connect your street to the ward plan: note who coordinates it, where it gathers, and how each household reports its status.</p>
  <p class="small">Church guidance on emergency communication cautions units against purchasing or accepting donated satellite phone or amateur radio equipment for the building or unit, so check with your stake leaders before planning around shared radio gear. Personal radio use remains your own decision.</p></section>
  <h2>Official pages</h2>
  ${L("https://www.churchofjesuschrist.org/topics/emergency-preparedness?lang=eng", "Emergency Preparedness (Gospel Library topic)", "Overview and links to the Church's preparedness materials.")}
  ${L("https://www.churchofjesuschrist.org/study/manual/make-an-emergency-plan/disaster-planning?lang=eng", "Make an Emergency Plan: Disaster Planning", "Components of a plan: supplies, reunification, communication, evacuation, after a disaster.")}
  ${L("https://assets.churchofjesuschrist.org/b1/fb/b1fbcf540ae211ecba6ceeeeac1e0e9abd990e8a/family_emergency_preparedness_planning_guide.pdf", "Family Emergency Planning Guide (PDF)", "Printable worksheets: disaster review, disruption planning, communication, reunification, ICE cards, special needs.")}
  ${L("https://www.churchofjesuschrist.org/study/manual/food-and-water-storage/preparing-emergency-food-storage", "Preparing an Emergency Food Storage", "Food storage suggestions for building goals that fit your situation.")}
  ${L("https://www.churchofjesuschrist.org/study/manual/leader-resources/stake-and-ward-emergency-preparedness", "Stake and Ward Emergency Preparedness", "The planning guide for ward and stake councils.")}
  ${L("https://www.churchofjesuschrist.org/study/manual/emergency-response/emergency-communication-guidelines", "Emergency Communication Guidelines", "Guidance for leaders on backup communication in disasters.")}
  ${L("https://newsroom.churchofjesuschrist.org/article/principles-of-preparedness-from-financial-planning-to-family-communication-to-food-storage", "Principles of Preparedness (Newsroom)", "Plain-language overview: planning, storage, finances, emotional preparedness, communication plans.")}
  ${L("https://www.churchofjesuschrist.org/life/AreaPreparednessGuides", "Area Preparedness Guides", "Guides written for specific areas of the world.")}
  <p class="muted small">Links open the Church's own sites in your browser and need an internet connection. Church materials change, so check the current versions. Family Ark is an independent educational tool and is not an official Church publication.</p>`;
};

V.build = () => `<h1>Build</h1>${landing("build")}<p class="muted">Tools that turn concepts into a working plan.</p>
 <a class="row-link card" href="#kit"><span class="ic">🎒</span><span><b>Kit Builder</b><br><span class="muted small">Go-bag, home stock, and vehicle quantities for your household</span></span></a>
 <a class="row-link card" href="#family"><span class="ic">📋</span><span><b>Family Plan Builder</b><br><span class="muted small">Contacts, rally points, roles, triggers. Printable.</span></span></a>
 <a class="row-link card" href="#community"><span class="ic">🏘️</span><span><b>Community Plan Builder</b><br><span class="muted small">Skills map, roles, welfare checks. Printable.</span></span></a>
 <a class="row-link card" href="#autonomy"><span class="ic">📊</span><span><b>Autonomy Calculator</b><br><span class="muted small">Days of water, food, and medication you can sustain</span></span></a>
 <a class="row-link card" href="#print"><span class="ic">🖨️</span><span><b>${LG() === "es" ? "Imprimir o guardar mis planes" : "Print or save my plans"}</b><br><span class="muted small">${LG() === "es" ? "PDF para su teléfono o la nube, y hojas en blanco para escribir a mano" : "PDFs for your phone or cloud, plus blank worksheets to write by hand"}</span></span></a>
 <a class="row-link card" href="#vault"><span class="ic">🗄️</span><span><b>${LG() === "es" ? "Bóveda de documentos" : "Documents Vault"}</b><br><span class="muted small">${LG() === "es" ? "Lista de papeles importantes para guardar en una memoria USB cifrada o en la nube" : "Checklist of important papers to store on an encrypted thumb drive or in the cloud"}</span></span></a>`;
V.guides = () => `<h1>Guides</h1>${landing("guides")}
 <a class="row-link card" href="#hazards"><span class="ic">⚠️</span><span><b>Hazard Guides</b><br><span class="muted small">A quick guide for each major situation, with before, during, after, and a thinking prompt</span></span></a>
 <a class="row-link card" href="#stress"><span class="ic">🧪</span><span><b>Stress Tests</b><br><span class="muted small">Eight scenarios to break your plan on paper</span></span></a>
 <a class="row-link card" href="#church"><span class="ic">📖</span><span><b>Church Resources</b><br><span class="muted small">How this app lines up with the Church's family emergency planning materials, with official links</span></span></a>
 <a class="row-link card" href="#about"><span class="ic">ℹ️</span><span><b>About, install, and backup</b><br><span class="muted small">Add to your home screen, back up or reset your data, sources</span></span></a>`;
V.about = () => `<a class="back" href="#guides">← Guides</a><h1>About Family Ark</h1>
 <section class="card accent"><h2>Good to know / Es bueno saber</h2><p>${esc(NOTICE.en)}</p><p>${esc(NOTICE.es)}</p></section>
 <section class="card"><h2>Purpose</h2><p>Family Ark teaches preparedness as <b>concepts first</b>: think in consequences, measure in days of autonomy, find weak links, and scale from one household to a neighborhood. Details are here too, but the goal is judgment you can use in situations no checklist predicted.</p></section>
 <section class="card"><h2>${T2("Install on your phone", "Instalar en su teléfono")}</h2><h3>iPhone (Safari)</h3><div class="istep"><b aria-hidden="true">1️⃣</b><span>${T2("Open the link in Safari. Tap the Share button (a square with an arrow).", "Abra el enlace en Safari. Toque el botón Compartir (un cuadro con una flecha).")}</span></div><div class="istep"><b aria-hidden="true">2️⃣</b><span>${T2("Scroll down and tap Add to Home Screen.", "Baje y toque Agregar a pantalla de inicio.")}</span></div><div class="istep"><b aria-hidden="true">3️⃣</b><span>${T2("Tap Add. Open it once with internet. After that it works with no internet.", "Toque Agregar. Ábrala una vez con internet. Después funciona sin internet.")}</span></div><h3>Android (Chrome)</h3><div class="istep"><b aria-hidden="true">1️⃣</b><span>${T2("Open the link in Chrome. Tap the menu (three dots).", "Abra el enlace en Chrome. Toque el menú (tres puntos).")}</span></div><div class="istep"><b aria-hidden="true">2️⃣</b><span>${T2("Tap Install app or Add to Home screen.", "Toque Instalar app o Agregar a pantalla de inicio.")}</span></div><div id="installbox2"></div><p><button class="btn" data-act="share">📤 ${T2("Share this app", "Compartir esta app")}</button></p><div class="qrbox">${QRSVG}</div><p class="muted small">${T2("Scan to open Family Ark.", "Escanee para abrir Family Ark.")}</p></section>
 <section class="card"><h2>Your data stays on your device</h2><p>${T2("Your plan stays on this device only. Back it up to keep it safe.", "Su plan se queda solo en este dispositivo. Haga una copia para protegerlo.")} <a href="#privacy">${T2("Privacy and terms", "Privacidad y términos")}</a></p><p>Nothing is sent anywhere. Your plans, checklists, and notes live in this browser's storage. Clearing browser data erases them, so keep a backup.</p>
  <button class="btn" data-act="dlbackup">Download backup file</button> <button class="btn ghost" data-act="export">Copy backup to clipboard</button> <button class="btn ghost" data-act="restorefile">Restore from file</button><input type="file" id="bkfile" accept=".json,application/json" hidden> <button class="btn ghost" data-act="import">Restore from backup</button>
  <textarea id="bk" rows="4" placeholder="Paste a backup here and press Restore" hidden></textarea><div id="msg" class="muted small"></div></section>
 <section class="card"><h2>${T2("Where you live", "Dónde vive")}</h2><p class="small muted">${T2("This app is written for Utah, USA. In other places, numbers and hazards may differ.", "Esta app está escrita para Utah, EE. UU. En otros lugares, los números y los peligros pueden ser distintos.")}</p><button class="btn ${S.region === "other" ? "ghost" : ""}" aria-pressed="${S.region !== "other"}" data-act="region" data-v="ut">${T2("Utah, USA", "Utah, EE. UU.")}</button> <button class="btn ${S.region === "other" ? "" : "ghost"}" aria-pressed="${S.region === "other"}" data-act="region" data-v="other">${T2("Somewhere else (general)", "Otro lugar (general)")}</button></section>
 <section class="card"><h2>${T2("Send feedback", "Enviar comentarios")}</h2><p>${T2("Found a mistake or something hard to use? Tell us.", "¿Encontró un error o algo difícil de usar? Cuéntenos.")}</p><a class="btn" href="${FBMAIL}">✉ ${T2("Send feedback", "Enviar comentarios")}</a><p class="small muted">${REVIEWED()}</p></section>
 <section class="card warn-card"><h2>Important</h2><p>This app is educational and does not replace training, professional medical care, or instructions from local officials. In an emergency, call your local emergency number (911 in the United States). Laws and conditions vary by location; verify local rules for radios, rainwater, fuel storage, and generators.</p></section>
 <section class="card"><h2>Sources of guidance</h2><p class="small">Content draws on public guidance from Ready.gov and FEMA (kit contents, one gallon of water per person per day), the CDC (emergency water treatment: boil 1 minute, 3 minutes above 5,000 ft by our safer-number rule; unscented 5-9% bleach at 16 drops per gallon with a 30-minute wait; strain cloudy water first), the FDA and USDA (refrigerator about 4 hours, full freezer about 48 hours, discard perishables above 40°F for 4 hours or more), plus the American Red Cross, NOAA, and CERT programs. Church-aligned content summarizes public materials of The Church of Jesus Christ of Latter-day Saints (see Church Resources); this app is independent and not an official Church publication. Always check the current version of official guidance.</p></section>
 <section class="card danger-zone"><h2>${T2("Erase everything", "Borrar todo")}</h2><p class="small">${T2("This removes all your plans, checklists, and notes from this device. It cannot be undone. Download a backup first.", "Esto borra todos sus planes, listas y notas de este dispositivo. No se puede deshacer. Descargue un respaldo primero.")}</p><button class="btn ghost danger" data-act="reset">${T2("Erase all my data", "Borrar todos mis datos")}</button></section>`;

/* ---------- router ---------- */

/* ---------- v8: Simple mode, Help now, Start in 5, Kids ---------- */
const SM = () => (window.SIMPLE || { en: {}, es: {} })[LG()];
const SU = () => SM().ui;
S.s5 = S.s5 || {}; S.kid = S.kid || {}; S.simple = !!S.simple;
let KC = 0;
const effFs = () => (S.simple ? Math.max(S.fs || 0, 1) : (S.fs || 0));
function applyFs() { document.documentElement.className = "fs" + effFs(); }
function speak() { try { return !!(window.speechSynthesis && window.SpeechSynthesisUtterance); } catch (e) { return false; } }
function sqBlock(id, qs) {
  return qs.map((q, qi) => `<fieldset class="sq" data-qi="${qi}"><legend class="q">${qi + 1}. ${esc(q.q)}</legend><div class="opts">${q.o.map((o, k) => `<button class="opt" data-act="sq" data-id="${esc(id)}" data-qi="${qi}" data-k="${k}">${esc(o)}</button>`).join("")}</div><div role="status" aria-live="polite" class="sqfb"></div></fieldset>`).join("");
}
V.simple = function (x) {
  const d = SM().lessons[x.id], u = SU(), A = LS(), i = A.findIndex(z => z.id === x.id), p = A[i - 1], n = A[i + 1];
  return `<a class="back" href="#lib">${UI[LG()].all}</a> <button class="btn ghost small" data-act="lang" style="float:right">${UI[LG()].lang}</button>
  <article class="lesson simple"><p class="chip">${esc(u.simpleTitle)}</p><h1>${esc(x.code)}. ${esc(x.title)}</h1>
  <div class="bar-actions">${speak() ? `<button class="btn small" data-act="say" id="saybtn">${u.read}</button>` : ""}<button class="btn ghost small" data-act="simpleoff-lesson" data-id="${x.id}">${u.switchFull}</button></div>
  <div id="simpletext"><section class="card"><h2>${u.why}</h2><p>${esc(d.why)}</p></section>
  <section class="card"><h2>${u.do}</h2><ol class="bigsteps">${d.steps.map(t => `<li>${esc(t)}</li>`).join("")}</ol></section>
  <section class="note tip"><b>${u.rem}</b> ${esc(d.rem)}</section></div>
  <section class="card"><h2>${u.quiz}</h2>${sqBlock(x.id, d.quiz)}</section>
  <div class="pager">${p ? `<a class="btn ghost" href="#lib-${p.id}">← ${esc(p.code)}</a>` : "<span></span>"}${n ? `<a class="btn" href="#lib-${n.id}">${esc(n.code)} →</a>` : ""}</div></article>`;
};
V.help = function () {
  const u = SU(), m = SM();
  return `<h1>🆘 ${u.help}</h1>
  <div class="note warn big"><b>${u.hlpBanner}</b></div>
  <h2>${u.numbers}</h2>
  <div class="numrows">${m.nums.map(n => `<a class="numrow" href="tel:${n[1]}"><span class="num">${esc(n[0])}</span><span class="small">${esc(n[2])}</span><span class="tapcall">📞 ${u.tap}</span></a>`).join("")}</div>
  <h2>${u.whatNow}</h2>
  ${m.help.map((h, hi) => `<details class="card helpd"><summary><b>${esc(h[0])}</b></summary><div id="hc${hi}"><p class="sr">${esc(h[0])}</p><ol class="bigsteps">${h[1].map(t => `<li>${esc(t)}</li>`).join("")}</ol><p class="muted small">${T2("Last checked: December 2026", "Revisado: diciembre de 2026")}</p></div>${speak() ? `<p><button class="btn small" data-act="say" data-t="#hc${hi}">${u.read}</button></p>` : ""}</details>`).join("")}
  <p class="muted small">${u.hlpFoot}</p>
  <p class="muted small">${T2("This app does not replace a first-aid course or a doctor. Last checked: December 2026.", "Esta app no sustituye un curso de primeros auxilios ni a un médico. Revisado por última vez: diciembre de 2026.")}</p>`;
};
V.kids = function () {
  const u = SU(), m = SM(), K = m.kids, total = K.length + 1;
  if (KC < 0) KC = 0; if (KC > K.length) KC = K.length;
  const nav = `<div class="pager"><button class="btn ghost" data-act="kc" data-d="-1" ${KC === 0 ? "disabled" : ""}>← ${u.back}</button><button class="btn" data-act="kc" data-d="1" ${KC >= K.length ? "disabled" : ""}>${u.next} →</button></div>`;
  if (KC === K.length) return `<a class="back" href="#home">← ${LG() === "es" ? "Inicio" : "Home"}</a><h1>🧒 ${u.kids}</h1><p class="muted small">${total} ${u.of} ${total}</p><section class="card"><h2>${u.kidsQuiz}</h2>${sqBlock("kids", m.kq)}</section>${nav}<p><a class="btn ghost small" href="#teens">🧑‍🎓 ${T2("Teens' corner", "Rincón de adolescentes")}</a></p>`;
  const c = K[KC];
  return `<a class="back" href="#home">← ${LG() === "es" ? "Inicio" : "Home"}</a><h1>🧒 ${u.kids}</h1><p class="muted small">${KC + 1} ${u.of} ${total}</p>
  <section class="card kidcard"><div class="kbig" aria-hidden="true">${c.e}</div><div id="kidtext"><h2>${esc(c.t)}</h2><p class="kbody">${esc(c.b)}</p></div>
  ${speak() ? `<p><button class="btn small" data-act="say" data-t="#kidtext">${u.read}</button></p>` : ""}
  ${c.f ? `<label class="small muted" for="kidin">${u.fillIn} ${esc(c.fl)}</label><input id="kidin" class="search" data-kid="${c.f}" value="${esc(S.kid[c.f] || "")}" autocomplete="off">` : ""}
  <p class="muted small">${u.kidsAsk}</p></section>${nav}`;
};
const MU = () => (window.MISSIONS || { en: { ui: {}, ms: [], list: [] }, es: { ui: {}, ms: [], list: [] } })[LG()];
function localDay(d) { return (d || new Date()).toLocaleDateString("en-CA"); }
function markDay() { const d = localDay(); if (!S.days.includes(d)) { S.days.push(d); } }
function daysWeek() { const lim = Date.now() - 6 * 864e5; return S.days.filter(d => { const t = new Date(d + "T12:00:00").getTime(); return t >= lim - 432e5; }).length; }
const houseCap = () => T2("This shows what you've planned, not what you've practiced.", "Esto muestra lo que han planeado, no lo que han practicado.");
const revisit = id => { const d = S.mp[id] || S.ms[id]; if (!d) return false; const t = new Date(d + "T12:00:00").getTime(); return isFinite(t) && Date.now() - t > 180 * 864e5; };
const starterMilestones = ["numbers", "meeting", "water", "flash"];
function msOn(id) {
  const starterIndex = starterMilestones.indexOf(id);
  return !!(S.ms[id] || (starterIndex >= 0 && S.s5[starterIndex]) || (id === "dlbackup" && S.bk));
}
function setMilestone(id, done) {
  const starterIndex = starterMilestones.indexOf(id);
  if (starterIndex >= 0) S.s5[starterIndex] = done;
  if (done) {
    S.ms[id] ||= localDay();
    if (S.mtask === id) delete S.mtask;
  } else delete S.ms[id];
}
function milestoneCounts() {
  const milestones = MU().ms;
  const practice = milestones.filter(m => m.id !== "dlbackup");
  return {
    planned: milestones.filter(m => msOn(m.id)).length,
    practiced: practice.filter(m => msOn(m.id) && (m.id === "checkin" || S.mp[m.id])).length,
    total: milestones.length,
    practiceTotal: practice.length
  };
}
function homeProgress(hint) {
  const { planned, practiced, total, practiceTotal } = milestoneCounts();
  return `<p class="sr" role="status">${T2(`${planned} of ${total} planned, ${practiced} of ${practiceTotal} practiced`, `${planned} de ${total} planeados, ${practiced} de ${practiceTotal} practicados`)}</p><div class="base-progress" aria-hidden="true">
    <div><b>${planned}/${total}</b> <span>${T2("Planned", "Planeado")}</span></div>
    <div><b>${practiced}/${practiceTotal}</b> <span>${T2("Practiced", "Practicado")}</span></div>
  </div>${hint ? `<p class="base-hint">${T2("Planned: you set it up. Practiced: you tried it together.", "Planeado: ya lo prepararon. Practicado: lo probaron juntos.")}</p>` : ""}`;
}
V.homeBase = () => {
  const scenario = missionById("msg");
  const pending = householdTask(S.mtask);
  const active = pending && !msOn(pending.id) ? pending : null;
  const replay = S.mdone[scenario.id];
  const toPractice = ["numbers", "meeting", "backup"].map(id => householdTask(id)).find(t => t && msOn(t.id) && !S.mp[t.id]);
  return `<div class="base-layout">
    <section class="base-hero" aria-labelledby="base-title">
      <div class="base-heading"><h1 id="base-title">Family Ark</h1><p>${T2("Build your household’s readiness one step at a time.", "Prepare a su hogar paso a paso.")}</p></div>
      ${houseSVG(false)}
      ${homeProgress(true)}
    </section>
    <div class="base-aside">
      <section class="base-mission">
        <p class="base-kicker">${active ? T2("At-home mission", "Misión en casa") : T2("Practice scenario", "Escenario de práctica")}</p>
        <h2>${esc(active ? active.title : scenario.title)}</h2>
        <p>${esc(active ? active.detail : scenario.sub)}</p>
        <a class="base-button" href="${active ? `#task-${active.id}` : "#mission-msg"}">${active ? T2("Resume mission", "Continuar misión") : replay ? T2("Replay scenario", "Repetir escenario") : T2("Play scenario", "Jugar escenario")} <span aria-hidden="true">→</span></a>
        ${toPractice ? `<a class="base-secondary" href="#task-${toPractice.id}">${T2("Practice together: ", "Practiquen juntos: ")}${esc(toPractice.title)} <span aria-hidden="true">→</span></a>` : ""}
        <a class="base-secondary" href="#start">${SU().s5t} <span aria-hidden="true">↗</span></a>
      </section>
      <div class="base-links">
        <a href="#family"><span aria-hidden="true">▤</span>${T2("My plan", "Mi plan")}</a>
        <a href="#here"><span aria-hidden="true">◇</span>${T2("Personalize", "Personalizar")}</a>
      </div>
    </div>
  </div>`;
};
V.didCard = () => {
  const M = MU();
  return `<section class="card household-log"><h2>${T2("Household checklist", "Lista del hogar")}</h2>
  <p><a class="btn ghost" href="#binder">🗂 ${HU().open}</a></p>
  ${M.ms.map(m => `<label class="chk"><input type="checkbox" data-ms="${m.id}" ${msOn(m.id) ? "checked" : ""}><span>${esc(m.t)}${msOn(m.id) && revisit(m.id) ? ` <span class="chip">${T2("Revisit", "Repasar")}</span>` : ""}</span></label>
  ${msOn(m.id) && !["dlbackup", "checkin"].includes(m.id) ? `<label class="chk sub"><input type="checkbox" data-mp="${m.id}" ${S.mp[m.id] ? "checked" : ""}><span>${T2("We practiced this", "Lo practicamos")}${S.mp[m.id] ? " · " + esc(S.mp[m.id]) : ""}</span></label>` : ""}`).join("")}
  <p class="small muted">${M.ui.didNote}</p></section>`;
};
function milestonesHTML() { const M = MU(); return `<h1>${M.ui.did}</h1><p>${houseCap()}</p><ul class="chkl">${M.ms.map(m => `<li>${msOn(m.id) ? "☑" : "☐"} ${esc(m.t)}${S.mp[m.id] ? " — " + T2("practiced ", "practicado ") + esc(S.mp[m.id]) : ""}</li>`).join("")}</ul>`; }
let MS = null;
const missionById = id => (MU().list || []).find(m => m.id === id);
V.missions = () => { const M = MU(), u = M.ui; return `<a class="back" href="#home">← ${u.home}</a><h1>🎯 ${u.title}</h1><p class="muted">${u.intro}</p>
  ${M.list.map(m => `<a class="row-link card" href="#mission-${m.id}"><span class="ic">${m.icon}</span><span><b>${esc(m.title)}</b><br><span class="muted small">${esc(m.sub)} ${u.mins}.</span>${S.mdone[m.id] ? `<br><span class="chip ok">${u.done}</span>` : ""}</span></a>`).join("")}<p class="muted small">${u.more}</p>`; };
function householdTask(id) {
  const item = MU().list.find(m => m.id === "msg").steps.find(step => step.type === "action").acts.find(act => act.id === id);
  if (!item) return null;
  const i = starterMilestones.indexOf(id);
  return { ...item, detail: i < 0 ? item.detail : SM().s5[i][1] };
}
V.task = id => {
  const task = householdTask(id);
  if (!task) return V.home();
  const done = msOn(id);
  return `<a class="back" href="#home">← ${MU().ui.home}</a>
  <article class="field-mission">
    <p class="base-kicker">${done ? T2("Milestone recorded", "Logro registrado") : T2("At-home mission", "Misión en casa")}</p>
    <h1>${esc(done ? MU().ms.find(m => m.id === id).t : task.title)}</h1>
    ${done ? `<div class="task-reward">${houseSVG(false)}</div>${homeProgress()}
      <section class="practice-box"><h2>${S.mp[id] ? T2("Practiced ✓", "Practicado ✓") : T2("Now practice it together", "Ahora practíquenlo juntos")}</h2>
      <p>${S.mp[id] ? T2("You practiced this on ", "Lo practicaron el ") + esc(S.mp[id]) + "." : T2("Planning is the first step. Try it once with everyone in your household, then tap the button.", "Planear es el primer paso. Pruébenlo una vez con todos en su hogar y luego toquen el botón.")}</p>
      <button class="base-button" data-act="mpractice" data-id="${id}">${S.mp[id] ? T2("Undo", "Deshacer") : T2("We practiced this", "Lo practicamos")}</button></section>`
      : `<p>${esc(task.detail)}</p><p class="muted small">${T2("Come back here after you do this at home.", "Vuelva aquí después de hacerlo en casa.")}</p>
      <button class="base-button" data-act="mconfirm" data-id="${id}">${T2("We did it", "Lo hicimos")}</button>`}
    <a class="${done ? "base-button" : "base-secondary"}" href="#home">${done ? T2("Back to our house", "Volver a nuestra casa") : T2("Back to Home", "Volver al inicio")}</a>
  </article>`;
};
V.mission = function (id) {
  const m = missionById(id); if (!m) return V.missions();
  if (!MS || MS.id !== id) MS = { id, i: 0, pick: {} };
  const u = MU().ui, n = m.steps.length, i = MS.i, head = `<a class="back" href="#missions">← ${u.all}</a><h1>${m.icon} ${esc(m.title)}</h1>`;
  if (i >= n) return `${head}<section class="card accent"><h2>${u.finishT}</h2><p>${u.finishB}</p></section><div class="pager"><button class="btn ghost" data-act="mrestart">${u.again}</button><a class="btn" href="#missions">${u.all}</a></div>`;
  const st = m.steps[i], pk = MS.pick[i];
  const prog = `<div class="mission-progress"><progress value="${i + 1}" max="${n}" aria-label="${T2("Scenario progress", "Avance del escenario")}"></progress><span>${i + 1} ${u.of} ${n}</span></div>`;
  let body = "";
  if (st.type === "scene") body = `<section class="card mission-scene"><div id="mtext">
    <p>${esc(st.text[0])}</p><p>${esc(st.text[1])}</p>
    <div class="mission-message"><b>Dana</b><p>${esc(st.message)}</p></div>
    <p class="muted small">${esc(st.status)}</p></div>
    ${speak() ? `<p><button class="btn ghost small" data-act="say" data-t="#mtext">${u.read}</button></p>` : ""}</section>`;
  else if (st.type === "choice") { const o = pk != null ? st.opts[pk] : null; body = `<section class="card"><h2>${esc(st.q)}</h2><div class="opts">${st.opts.map((x, k) => `<button class="opt ${pk === k ? (x.good ? "right" : "wrong") : ""}" data-act="mpick" data-k="${k}" aria-pressed="${pk === k}">${esc(x.t)}</button>`).join("")}</div><div id="mres" role="status" aria-live="polite">${o ? `<div class="note ${o.good ? "tip" : "warn"}"><b>${o.good ? u.best : u.risky}</b> ${esc(o.r)}</div>` : `<p class="muted small">${u.pickFirst}</p>`}</div></section>`; }
  else if (st.type === "action") body = `<section class="card mission-scene"><h2>${esc(st.q)}</h2>
    <div class="opts">${st.acts.map(a => `<button class="opt task-option" data-act="mtask" data-id="${a.id}"><span>${esc(a.title)}</span><span aria-hidden="true">${msOn(a.id) ? "✓" : "→"}</span>${msOn(a.id) ? `<span class="sr"> ${u.done}</span>` : ""}</button>`).join("")}</div>
    <p class="small muted">${T2("Choose one to save it on Home. You can do it when your household has time.", "Elija una para guardarla en Inicio. Pueden hacerla cuando tengan tiempo.")}</p></section>`;
  const canNext = st.type !== "choice" || pk != null;
  return `<div class="mission-flow">${head}${prog}${body}<div class="pager"><button class="btn ghost" data-act="mback" ${i === 0 ? "disabled" : ""}>← ${u.back}</button><button class="btn" id="mnext" data-act="mnext" ${canNext ? "" : "disabled"}>${st.type === "action" ? T2("Finish without a mission", "Terminar sin una misión") : u.next} →</button></div></div>`;
};

/* ----- v14: house picture + family binder ----- */
const HSE = {
 en: { title: "Our family binder", intro: "Each section is done when its steps are checked. Nothing here stores names or numbers. You write those on the printed pages.", done: "Done", not: "Not yet", go: "Go to this step", print: "🖨 Print my binder pages", printS: "Unfinished sections print as fill-in pages.", back: "Home", pieces: (n) => n + " of 8 pieces built", alt: (n, names) => "House picture. " + n + " of 8 pieces built" + (names.length ? ": " + names.join(", ") : "") + ".", full: "Your household has a plan. Look it over again in a few months.", open: "Open my family binder", openS: "See which sections are done, and print them", pn: { backup: "roof", checkin: "front door", meeting: "gate sign", numbers: "note in the window", flash: "lit bedroom window", neighbor: "house next door", water: "water barrel", dlbackup: "lock on the door" },
  secs: [
   { id: "s1", t: "How we reach each other", m: ["backup", "checkin"], fill: ["Out-of-town contact (name and phone):", "If we cannot reach each other, we will:", "Our check-in plan:"] },
   { id: "s2", t: "Where we meet", m: ["meeting"], fill: ["Meeting place 1 (near home):", "Meeting place 2 (backup, farther away):"] },
   { id: "s3", t: "Phone numbers on paper", m: ["numbers"], fill: ["1.", "2.", "3.", "4."] },
   { id: "s4", t: "Home supplies", m: ["flash", "water"], fill: ["Flashlight and shoes by each bed:  [  ] done", "Water: how many people? ____  how many days? ____", "Where we keep our supplies:"] },
   { id: "s5", t: "Neighbors and backup copy", m: ["neighbor", "dlbackup"], fill: ["A neighbor we can check on (name and phone):", "A neighbor who can check on us (name and phone):", "Where our backup copy is saved:"] }
  ] },
 es: { title: "Nuestra carpeta familiar", intro: "Cada sección está lista cuando se marcan sus pasos. Aquí no se guardan nombres ni números. Usted los escribe en las hojas impresas.", done: "Listo", not: "Todavía no", go: "Ir a este paso", print: "🖨 Imprimir las hojas de mi carpeta", printS: "Las secciones sin terminar se imprimen para llenar a mano.", back: "Inicio", pieces: (n) => n + " de 8 piezas construidas", alt: (n, names) => "Dibujo de la casa. " + n + " de 8 piezas construidas" + (names.length ? ": " + names.join(", ") : "") + ".", full: "Su hogar tiene un plan. Revíselo otra vez en unos meses.", open: "Abrir mi carpeta familiar", openS: "Vea qué secciones están listas e imprímalas", pn: { backup: "techo", checkin: "puerta", meeting: "letrero del portón", numbers: "nota en la ventana", flash: "ventana del cuarto con luz", neighbor: "casa del vecino", water: "barril de agua", dlbackup: "candado en la puerta" },
  secs: [
   { id: "s1", t: "Cómo nos comunicamos", m: ["backup", "checkin"], fill: ["Contacto fuera de la ciudad (nombre y teléfono):", "Si no podemos comunicarnos, haremos esto:", "Nuestro plan para avisarnos:"] },
   { id: "s2", t: "Dónde nos reunimos", m: ["meeting"], fill: ["Lugar de reunión 1 (cerca de casa):", "Lugar de reunión 2 (de respaldo, más lejos):"] },
   { id: "s3", t: "Números de teléfono en papel", m: ["numbers"], fill: ["1.", "2.", "3.", "4."] },
   { id: "s4", t: "Provisiones en casa", m: ["flash", "water"], fill: ["Linterna y zapatos junto a cada cama:  [  ] listo", "Agua: ¿cuántas personas? ____  ¿cuántos días? ____", "Dónde guardamos las provisiones:"] },
   { id: "s5", t: "Vecinos y copia de respaldo", m: ["neighbor", "dlbackup"], fill: ["Un vecino a quien podemos ayudar (nombre y teléfono):", "Un vecino que puede ayudarnos (nombre y teléfono):", "Dónde está guardada nuestra copia de respaldo:"] }
  ] }
};
const HU = () => HSE[LG()];
const HORDER = ["backup", "checkin", "meeting", "numbers", "flash", "neighbor", "water", "dlbackup"];
function houseSVG(showCaption = true) {
  const on = id => msOn(id), c = id => on(id) ? "hp on" : "hp off", u = HU();
  const built = HORDER.filter(on), names = built.map(id => u.pn[id]);
  const svg = `<svg class="house" viewBox="0 0 260 150" role="img" aria-label="${esc(u.alt(built.length, names))}" focusable="false">
  <line class="hg" x1="4" y1="132" x2="256" y2="132"/>
  <rect class="hb" x="60" y="62" width="110" height="70"/>
  <path class="house-siding" d="M61 72h108m-108 16h108m-108 16h108m-108 16h108"/>
  <polygon class="${c("backup")}" points="52,64 115,18 178,64"/>
  <rect class="${c("checkin")}" x="104" y="96" width="26" height="36"/>
  <circle class="${c("dlbackup")}" cx="125" cy="115" r="4"/>
  <rect class="${c("numbers")}" x="72" y="78" width="22" height="20"/>
  <rect class="${c("flash")}" x="140" y="78" width="22" height="20"/>
  <rect class="${c("meeting")}" x="22" y="104" width="4" height="28"/><rect class="${c("meeting")}" x="12" y="98" width="24" height="12"/>
  <rect class="${c("water")}" x="36" y="112" width="16" height="20" rx="4"/>
  <g class="${c("neighbor")}"><rect x="196" y="98" width="46" height="34"/><polygon points="192,100 219,76 246,100"/></g>
  </svg>`;
  return `<div class="housebox">${svg}${showCaption ? `<p class="small muted" role="status">${esc(u.pieces(built.length))}${built.length === 8 ? " · " + esc(u.full) : ""}</p>` : ""}</div>`;
}
function secDone(sec) { return sec.m.every(msOn); }
V.binder = function () {
  const u = HU(), M = MU();
  const nm = id => (M.ms.find(x => x.id === id) || {}).t || id;
  return `<a class="back" href="#home">← ${u.back}</a><h1>🗂 ${u.title}</h1><p class="muted">${u.intro}</p>${houseSVG()}<p class="muted small">${houseCap()}</p>
  ${u.secs.map(sec => { const d = secDone(sec); return `<section class="card bsec ${d ? "done" : ""}"><h2>${d ? "✅" : "⬜"} ${esc(sec.t)} <span class="chip ${d ? "ok" : ""}">${d ? u.done : u.not}</span></h2><ul class="chkl">${sec.m.map(id => `<li>${msOn(id) ? "☑" : "☐"} ${esc(nm(id))}</li>`).join("")}</ul>${d ? "" : `<a class="btn ghost" href="#home">${u.go}</a>`}</section>`; }).join("")}
  <section class="card"><button class="btn prb" data-act="pr" data-w="mybinder">${u.print}<br><span class="small">${u.printS}</span></button></section>`;
};
function myBinderHTML() {
  const u = HU(), es = LG() === "es";
  return `<h1>${u.title}</h1><p class="small">${new Date().toLocaleDateString()}</p>` + u.secs.map(sec => `<div class="ck"><h2>${secDone(sec) ? "☑" : "☐"} ${esc(sec.t)}</h2>${sec.fill.map(f => `<p>${esc(f)}</p>${/____|\[  \]/.test(f) ? "" : '<div class="wl"></div>'}`).join("")}</div>`).join("") + `<p class="small">${es ? "En una emergencia, llame al 911." : "In an emergency, call 911."}</p>`;
}

/* ----- v15: welcome card + How this works ----- */
const HW = {
 en: {
  wt: "Welcome to Family Ark", w1: "This app helps your family get ready for an emergency, one small step at a time.", w2: "Your goal:", w2b: " a simple family plan, a few supplies, and some practice.", w3: "Not sure where to start?", w3b: " Tap “Start in 5 minutes.”", w4: "In a real emergency?", w4b: " Tap “Help now,” and call 911 if someone is hurt.", got: "Got it", how: "How this works", back: "Home", link: "How this works",
  title: "How this works",
  h1: "What this app is for", p1: "It helps you get ready for emergencies like storms, quakes, fires, and power outages. It teaches in short steps. You can do one in a few minutes.",
  h2: "What “ready” means here", p2: "You have a family plan. You know how to reach each other. You have water, light, and shoes by the bed. You have practiced. You do not have to do everything at once.",
  h3: "What is in the app", feats: [["🆘 Help now", "quick steps for emergencies, like choking, bleeding, or fire."], ["⏱ Start in 5 minutes", "your first small steps."], ["📚 Learn", "short lessons and quizzes."], ["🎯 Practice scenarios", "short stories where you choose and see what happens."], ["✅ Things we did", "check off what your family has done. A house picture fills in as you go."], ["🗂 Family binder", "see what is done, and print pages to fill in by hand."], ["🖨 Print", "plans and checklists on paper."], ["💾 Backup", "save your information in a file."], ["Aa Text size and language", "A− and A+ at the top. English and Spanish."]],
  h4: "Your first week", wk: ["Day 1: tap Start in 5 minutes.", "Day 2: try a practice scenario.", "Day 3: talk with your family about a backup plan.", "Day 4: write 4 phone numbers on paper.", "Day 5: put a flashlight and shoes by the bed."], wkn: "Take your time. There are no deadlines.",
  h5: "Questions", qa: [["Does it need internet?", "Open it once with internet. After that, most of it works without internet."], ["Where is my information stored?", "Only on this phone or computer. We do not collect it. If you clear your browser, it can be erased, so save a backup."], ["Is this official advice?", "No. It is general guidance. In an emergency, call 911. For your home, ask your city, utility, doctor, or provider."], ["Does it cost anything?", "No."]],
  go: "Start in 5 minutes"
 },
 es: {
  wt: "Bienvenido a Family Ark", w1: "Esta app ayuda a su familia a prepararse para una emergencia, un paso pequeño a la vez.", w2: "Su meta:", w2b: " un plan familiar sencillo, algunas provisiones y algo de práctica.", w3: "¿No sabe por dónde empezar?", w3b: " Toque “Empiece en 5 minutos.”", w4: "¿Es una emergencia de verdad?", w4b: " Toque “Ayuda ahora” y llame al 911 si alguien está herido.", got: "Entendido", how: "Cómo funciona", back: "Inicio", link: "Cómo funciona",
  title: "Cómo funciona",
  h1: "Para qué sirve esta app", p1: "Le ayuda a prepararse para emergencias como tormentas, terremotos, incendios y cortes de luz. Enseña en pasos cortos. Puede hacer uno en pocos minutos.",
  h2: "Qué significa “estar listo” aquí", p2: "Tiene un plan familiar. Sabe cómo comunicarse con su familia. Tiene agua, luz y zapatos junto a la cama. Ha practicado. No tiene que hacerlo todo de una vez.",
  h3: "Qué hay en la app", feats: [["🆘 Ayuda ahora", "pasos rápidos para emergencias, como atragantamiento, sangrado o fuego."], ["⏱ Empiece en 5 minutos", "sus primeros pasos pequeños."], ["📚 Aprender", "lecciones cortas y cuestionarios."], ["🎯 Escenarios de práctica", "historias cortas donde usted escoge y ve qué pasa."], ["✅ Lo que hemos hecho", "marque lo que su familia ya hizo. Un dibujo de una casa se llena poco a poco."], ["🗂 Carpeta familiar", "vea qué está listo e imprima hojas para llenar a mano."], ["🖨 Imprimir", "planes y listas en papel."], ["💾 Respaldo", "guarde su información en un archivo."], ["Aa Tamaño del texto e idioma", "A− y A+ arriba. Inglés y español."]],
  h4: "Su primera semana", wk: ["Día 1: toque Empiece en 5 minutos.", "Día 2: pruebe un escenario de práctica.", "Día 3: hable con su familia sobre un plan de respaldo.", "Día 4: escriba 4 números de teléfono en papel.", "Día 5: ponga una linterna y zapatos junto a la cama."], wkn: "Tómese su tiempo. No hay fechas límite.",
  h5: "Preguntas", qa: [["¿Necesita internet?", "Ábrala una vez con internet. Después, casi todo funciona sin internet."], ["¿Dónde se guarda mi información?", "Solo en este teléfono o computadora. No la recopilamos. Si borra los datos del navegador, se puede borrar, así que guarde un respaldo."], ["¿Es un consejo oficial?", "No. Es una guía general. En una emergencia, llame al 911. Para su hogar, pregunte a su ciudad, empresa de servicios, médico o proveedor."], ["¿Cuesta algo?", "No."]],
  go: "Empiece en 5 minutos"
 }
};
const HWU = () => HW[LG()];
V.welcomeCard = () => { if (S.wseen || !S.noticeSeen) return ""; const w = HWU(); return `<section class="card accent" aria-labelledby="wlc"><h2 id="wlc">${w.wt}</h2><p>${w.w1}</p><p><b>${w.w2}</b>${w.w2b}</p><p><b>${w.w3}</b>${w.w3b}</p><p><b>${w.w4}</b>${w.w4b}</p><p><button class="btn" data-act="wgot">${w.got}</button> <a class="btn ghost" href="#how">${w.how}</a></p></section>`; };
V.how = function () {
  const w = HWU();
  return `<a class="back" href="#home">← ${w.back}</a><h1>${w.title}</h1>
  <section class="card"><h2>${w.h1}</h2><p>${w.p1}</p></section>
  <section class="card"><h2>${w.h2}</h2><p>${w.p2}</p></section>
  <section class="card"><h2>${w.h3}</h2><ul>${w.feats.map(f => `<li><b>${f[0]}:</b> ${f[1]}</li>`).join("")}</ul></section>
  <section class="card"><h2>${w.h4}</h2><ul>${w.wk.map(x => `<li>${x}</li>`).join("")}</ul><p class="muted">${w.wkn}</p><a class="btn" href="#start">⏱ ${w.go}</a></section>
  <section class="card"><h2>${w.h5}</h2>${w.qa.map(q => `<p><b>${q[0]}</b><br>${q[1]}</p>`).join("")}</section>`;
};
V.start = () => `<a class="back" href="#home">← ${T2("Home", "Inicio")}</a><h1>⏱ ${SU().s5t}</h1>${V.s5card(true)}`;
const HERE = {
  en: [
    ["🧍", "I live alone", ["Write 4 phone numbers on paper: 911, a friend nearby, a contact out of town, and your doctor.", "Tell one neighbor or friend your plan. Ask them to check on you after a disaster.", "Put a flashlight and your shoes by your bed.", "Plan 1 gallon of water per person per day. Start with 3 days."], [["#start", "Start in 5 minutes"], ["#kit", "Kit Builder"]]],
    ["🏢", "I rent or live in an apartment", ["Learn where your building's fire exits are. Know two ways out and practice them.", "Keep supplies in a small bin or a closet. You do not need a garage.", "Ask your landlord or property manager about shutoffs and emergency plans for your building.", "Ask your insurance provider what your renter's policy covers."], [["#kit", "Kit Builder"], ["#lib", "Lessons library"]]],
    ["👨‍👩‍👧", "I have kids at home", ["Practice one Kids' corner card each week.", "Pick two meeting places together. Write them in the Family Plan.", "Give each child a paper card with a grown-up's phone number.", "Choose one family contact who lives out of town."], [["#kids", "Kids' corner"], ["#teens", "Teens' corner"], ["#family", "Family Plan"]]],
    ["🧓", "I am an older adult", ["Turn on Simple mode on the Home page. It gives short steps, bigger text, and read aloud.", "Make a list of your medicines and doctors. Keep a copy in your go-bag.", "Ask your doctor or pharmacist how many days of medicine you should keep on hand.", "Ask a neighbor or family member to be your check-in buddy.", "If you use equipment that needs power, ask your utility or provider about a backup plan."], [["#home", "Home (Simple mode)"], ["#help", "Help now"]]],
    ["🤲", "I care for someone", ["Write down their medicines, doctors, allergies, and equipment. Keep a copy in the go-bag.", "Ask their doctor or provider about a backup plan for equipment that needs power or cold storage.", "Plan a backup caregiver. Share the plan with them.", "Print the In Case of Emergency cards from the Family Plan."], [["#family", "Family Plan"], ["#print", "Print and save"]]],
    ["💲", "I have a small budget", ["Start with what you already have.", "Buy one item each shopping trip: water, a flashlight, batteries, and a first aid kit.", "Look for the notes marked Free or low-cost in the lessons.", "Dial 211 to ask about local help and free programs."], [["#start", "Start in 5 minutes"], ["#kit", "Kit Builder"]]],
  ],
  es: [
    ["🧍", "Vivo solo", ["Escriba 4 números de teléfono en un papel: el 911, un amigo cercano, un contacto fuera de la ciudad y su médico.", "Cuéntele su plan a un vecino o amigo. Pídale que lo revise después de un desastre.", "Ponga una linterna y sus zapatos junto a su cama.", "Planee 1 galón de agua por persona por día. Empiece con 3 días."], [["#start", "Empiece en 5 minutos"], ["#kit", "Armador de kit"]]],
    ["🏢", "Alquilo o vivo en un apartamento", ["Averigüe dónde están las salidas de incendio de su edificio. Conozca dos salidas y practíquenlas.", "Guarde sus provisiones en una caja pequeña o en un clóset. No necesita un garaje.", "Pregunte al dueño o al administrador sobre las llaves de paso y los planes de emergencia del edificio.", "Pregunte a su compañía de seguros qué cubre su póliza de inquilino."], [["#kit", "Armador de kit"], ["#lib", "Biblioteca de lecciones"]]],
    ["👨‍👩‍👧", "Tengo niños en casa", ["Practique una tarjeta del Rincón de niños cada semana.", "Escojan juntos dos lugares de reunión. Escríbanlos en el Plan familiar.", "Dele a cada niño una tarjeta de papel con el teléfono de un adulto.", "Escojan un contacto de la familia que viva fuera de la ciudad."], [["#kids", "Rincón de niños"], ["#teens", "Rincón de adolescentes"], ["#family", "Plan familiar"]]],
    ["🧓", "Soy una persona mayor", ["Active el Modo sencillo en la página de Inicio. Da pasos cortos, letra más grande y lectura en voz alta.", "Haga una lista de sus medicinas y sus médicos. Guarde una copia en su mochila de emergencia.", "Pregunte a su médico o farmacéutico para cuántos días de medicina debe tener en casa.", "Pídale a un vecino o familiar que sea su compañero de contacto.", "Si usa equipo que necesita electricidad, pregunte a su compañía de servicios o a su proveedor por un plan de respaldo."], [["#home", "Inicio (Modo sencillo)"], ["#help", "Ayuda ya"]]],
    ["🤲", "Cuido a otra persona", ["Anote sus medicinas, sus médicos, sus alergias y su equipo. Guarde una copia en la mochila de emergencia.", "Pregunte a su médico o proveedor por un plan de respaldo para el equipo que necesita electricidad o refrigeración.", "Planee un cuidador de respaldo. Comparta el plan con esa persona.", "Imprima las tarjetas En caso de emergencia del Plan familiar."], [["#family", "Plan familiar"], ["#print", "Imprimir y guardar"]]],
    ["💲", "Tengo poco presupuesto", ["Empiece con lo que ya tiene.", "Compre un artículo en cada viaje de compras: agua, una linterna, pilas y un botiquín.", "Busque las notas marcadas Gratis o de bajo costo en las lecciones.", "Marque el 211 para preguntar por ayuda local y programas gratis."], [["#start", "Empiece en 5 minutos"], ["#kit", "Armador de kit"]]],
  ],
};
V.here = () => `<a class="back" href="#home">← ${T2("Home", "Inicio")}</a><h1>👋 ${T2("Start here", "Empiece aquí")}</h1><p class="muted">${T2("Tap the one that sounds like you. You can open more than one.", "Toque el que se parezca a usted. Puede abrir más de uno.")}</p>
  ${HERE[LG()].map(h => `<details class="card helpd"><summary><b>${h[0]} ${esc(h[1])}</b></summary><ol class="bigsteps">${h[2].map(t => `<li>${esc(t)}</li>`).join("")}</ol><div class="bar-actions">${h[3].map(l => `<a class="btn ghost small" href="${l[0]}">${esc(l[1])}</a>`).join("")}</div></details>`).join("")}
  <p class="muted small">${SU().hlpFoot}</p>`;
let TC = 0;
V.teens = function () {
  const u = SU(), m = SM(), K = m.teens, total = K.length + 1, title = T2("Teens' corner", "Rincón de adolescentes");
  if (TC < 0) TC = 0; if (TC > K.length) TC = K.length;
  const nav = `<div class="pager"><button class="btn ghost" data-act="tc" data-d="-1" ${TC === 0 ? "disabled" : ""}>← ${u.back}</button><button class="btn" data-act="tc" data-d="1" ${TC >= K.length ? "disabled" : ""}>${u.next} →</button></div>`;
  if (TC === K.length) return `<a class="back" href="#home">← ${T2("Home", "Inicio")}</a><h1>🧑‍🎓 ${title}</h1><p class="muted small">${total} ${u.of} ${total}</p><section class="card"><h2>${u.kidsQuiz}</h2>${sqBlock("teens", m.tq)}</section>${nav}<p><a class="btn ghost small" href="#kids">${u.kids}</a></p>`;
  const c = K[TC];
  return `<a class="back" href="#home">← ${T2("Home", "Inicio")}</a><h1>🧑‍🎓 ${title}</h1><p class="muted small">${TC + 1} ${u.of} ${total}</p>
  <section class="card kidcard"><div class="kbig" aria-hidden="true">${c.e}</div><div id="kidtext"><h2>${esc(c.t)}</h2><p class="kbody">${esc(c.b)}</p></div>
  ${speak() ? `<p><button class="btn small" data-act="say" data-t="#kidtext">${u.read}</button></p>` : ""}</section>${nav}`;
};
V.s5card = function (noTitle) {
  const u = SU(), items = SM().s5;
  const isDone = i => i < starterMilestones.length ? msOn(starterMilestones[i]) : S.s5[i];
  const done = items.filter((_, i) => isDone(i)).length;
  return `<section class="card accent">${noTitle ? "" : `<h2>⏱ ${u.s5t}</h2>`}<p>${u.s5i}</p>
  ${items.map((it, i) => `<label class="chk"><input type="checkbox" data-s5="${i}" ${isDone(i) ? "checked" : ""}><span><b>${esc(it[0])}</b><br><span class="small muted">${esc(it[1])}</span></span></label>`).join("")}
  ${done === items.length ? `<div class="note tip" role="status"><span style="font-weight:700">${u.s5done}</span></div><a class="btn" href="#kit">${u.s5kit}</a>` : `<p class="muted small" role="status">${done} / ${items.length}</p>`}</section>`;
};

const TAB = { home: "home", learn: "learn", bench: "bench", build: "build", kit: "build", family: "build", community: "build", autonomy: "build", lib: "learn", libg: "learn", guides: "guides", hazards: "guides", stress: "guides", about: "guides", church: "guides", help: "home", kids: "learn", print: "build", vault: "build", start: "home", here: "home", teens: "learn", missions: "learn", mission: "learn", task: "home", binder: "home", how: "home" };
function route() {
  const h = (location.hash || "#home").slice(1) || "home";
  const k = h.indexOf("-"); const name = k < 0 ? h : h.slice(0, k), arg = k < 0 ? null : h.slice(k + 1);
  if (name !== "kids") KC = 0; if (name !== "teens") TC = 0; if (name !== "mission") MS = null;
  const view = name === "libg" ? () => V.libg(arg) : name === "lib" && arg ? () => V.libl(arg) : name === "learn" && arg ? () => V.lesson(arg) : (V[name] ? () => V[name](arg) : V.home);
  let html; try { html = view(); } catch (err) { try { console.error(err); } catch (e) {} html = V.crash(); } $("#app").innerHTML = html; window.scrollTo(0, 0);
  document.documentElement.lang = LG(); applyFs(); $$(".hdrfs button").forEach((b, i) => b.setAttribute("aria-label", (i ? "A+, " : "A−, ") + (LG() === "es" ? (i ? "texto más grande" : "texto más pequeño") : (i ? "larger text" : "smaller text")))); { { const q = $(".qlink"); if (q) { q.setAttribute("aria-label", LG() === "es" ? "Cómo funciona" : "How this works"); q.title = LG() === "es" ? "Cómo funciona" : "How this works"; } } const hl = $(".helplink"); if (hl) hl.textContent = "🆘 " + SU().help; const sk = $(".skip"); if (sk) sk.textContent = LG() === "es" ? "Saltar al contenido" : "Skip to main content"; }
  { const h1 = $("#app h1"); const t = h1 ? h1.textContent.replace(/\s+/g, " ").trim() : ""; document.title = (t && t !== "Family Ark" ? t + " · " : "") + "Family Ark";
    if (window.__routed) { const f = h1 || $("#app"); f.setAttribute("tabindex", "-1"); f.focus({ preventScroll: true }); } window.__routed = true; }
  $$("#tabs a").forEach(a => a.classList.toggle("on", a.dataset.tab === (TAB[name] || "home")));
  enOnlyBanner(name === "lib" ? "" : (name === "learn" ? "learn" : name));
  { const tl = { home: ["Home", "Inicio"], learn: ["Learn", "Aprender"], bench: ["Ladder", "Escalera"], build: ["Build", "Construir"], guides: ["Guides", "Guías"] }; $$("#tabs a").forEach(a => { const t = tl[a.dataset.tab]; if (t && a.lastChild) a.lastChild.nodeValue = LG() === "es" ? t[1] : t[0]; }); }
  trUI(); regionFix();
  if (deferredPrompt) showInstall();
}
window.addEventListener("hashchange", route);


/* ---------- v8: Spanish interface pass ---------- */
const ESX = () => window.ES_UI || {};
const ENONLY = new Set(["bench", "hazards", "learn", "about"]);
const DRAFTES = new Set(["family", "kit", "community", "autonomy", "stress", "church"]);
function trText(t) {
  const m = t.match(/^(\s*)([\s\S]*?)(\s*)$/); if (!m || !m[2]) return t;
  const core = m[2].replace(/\s+/g, " "), D = ESX();
  let r = D[core];
  if (r == null) {
    if (core === NOTICE.en) r = NOTICE.es;
    else if ((r = core.match(/^Tier (\d)(?:: (.*))?$/))) { const tn = { "72 hours": "72 horas", "2 weeks": "2 semanas", "3 months": "3 meses", "Community anchor": "Ancla de la comunidad", "Aware": "Consciente" }; r = "Nivel " + r[1] + (r[2] ? ": " + (tn[r[2]] || r[2]) : ""); }
    else if ((r = core.match(/^\((Tier (\d))\)\.?$/))) r = "(Nivel " + r[2] + ")" + (core.endsWith(".") ? "." : "");
    else if ((r = core.match(/^(\d+(?:\.\d+)?) (gallons|pcs|pack|packs|person-days|days|bags|rolls|sets|set|kits|copy|copies)$/))) { const U = { gallons: "galones", pcs: "pzas", pack: "paquete", packs: "paquetes", "person-days": "días-persona", days: "días", bags: "bolsas", rolls: "rollos", sets: "juegos", set: "juego", kits: "kits", copy: "copia", copies: "copias" }; r = r[1] + " " + U[r[2]]; }
    else if ((r = core.match(/^(\d+)\/(\d+) answered$/))) r = r[1] + "/" + r[2] + " respondidas";
    else if ((r = core.match(/^Weakest link: (\d+(?:\.\d+)?) days$/))) r = "Eslabón más débil: " + r[1] + " días";
    else if ((r = core.match(/^(\d)\. (.+)$/)) && D[r[2]]) r = r[1] + ". " + D[r[2]];
    else if ((r = core.match(/^(\d+) min$/))) r = null;
    else r = null;
  }
  return r == null ? t : m[1] + r + m[3];
}
let TRBUSY = false;
function trUI() {
  if (LG() !== "es" || TRBUSY) return; TRBUSY = true;
  try {
    for (const root of [$("#app"), $("#tabs")]) {
      if (!root) continue;
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; const list = [];
      while ((n = w.nextNode())) list.push(n);
      list.forEach(n => { const r = trText(n.nodeValue); if (r !== n.nodeValue) n.nodeValue = r; });
      root.querySelectorAll("[placeholder]").forEach(e => { const r = trText(e.getAttribute("placeholder")); if (r !== e.getAttribute("placeholder")) e.setAttribute("placeholder", r); });
      root.querySelectorAll("[aria-label],[title]").forEach(e => { ["aria-label", "title"].forEach(a => { const v = e.getAttribute(a); if (v) { const r = trText(v); if (r !== v) e.setAttribute(a, r); } }); });
    }
  } finally { TRBUSY = false; }
}
function regionFix() {
  if (S.region !== "other") return;
  const app = $("#app"); if (!app) return;
  const es = LG() === "es", repl = es ? "su número local de emergencias" : "your local emergency number";
  const tw = document.createTreeWalker(app, NodeFilter.SHOW_TEXT, null); const nodes = []; let n; while ((n = tw.nextNode())) nodes.push(n);
  nodes.forEach(x => { if (!/\b911\b/.test(x.nodeValue) || (x.parentElement && x.parentElement.closest(".numrows"))) return; x.nodeValue = x.nodeValue.replace(/\b911\b/g, repl); });
  const hs = (location.hash || "#home").slice(1), k = hs.indexOf("-"), name = k < 0 ? hs : hs.slice(0, k), arg = k < 0 ? "" : hs.slice(k + 1);
  let html = ""; if (name === "hazards" || /utah/i.test(arg)) html += T2("This page is written for Utah, USA. Hazards where you live may differ.", "Esta página está escrita para Utah, EE. UU. Los peligros donde usted vive pueden ser distintos.");
  if (name === "help") html += (html ? " " : "") + T2("The phone numbers below are for the United States. Use your local emergency number.", "Los números de abajo son de Estados Unidos. Use su número local de emergencias.");
  if (html && !app.querySelector(".regbanner")) app.insertAdjacentHTML("afterbegin", `<div class="note warn regbanner" role="note">${html}</div>`);
}
function setupExcerpt(t) { const D = ESX(); const k = String(t).replace(/\s+/g, " ").trim(); const x = (LG() === "es" && D[k]) ? D[k] : t; return x.slice(0, 110) + "..."; }
function enOnlyBanner(name) {
  if (LG() === "es" && DRAFTES.has(name)) {
    const ap = $("#app"); if (ap && !ap.querySelector(".enbanner")) ap.insertAdjacentHTML("afterbegin", `<div class="note enbanner" role="note"><b>Borrador</b> La traducción de esta herramienta todavía no la ha revisado una persona de habla hispana. Si ve un error, avísenos.</div>`);
    return;
  }
  if (LG() !== "es" || !ENONLY.has(name)) return;
  const allEn = name === "about" ? false : true;
  if (name === "about" || name === "learn") {
    // About and Learn lists are translated; the old idea guides and the sources paragraph are English
  }
  const app = $("#app"); if (!app || app.querySelector(".enbanner")) return;
  const msg = name === "about" ? "Parte de esta página (las fuentes) todavía está en inglés."
    : name === "learn" ? "Las guías cortas de ideas todavía están en inglés. Las lecciones completas en español están en la Biblioteca de lecciones."
    : "Esta herramienta todavía está en inglés. Las lecciones completas en español están en la Biblioteca de lecciones.";
  app.insertAdjacentHTML("afterbegin", `<div class="note warn enbanner" role="note"><b>Aviso</b> ${msg} <a href="#lib">Abrir la biblioteca →</a></div>`);
}
new MutationObserver(() => trUI()).observe(document.getElementById("app"), { childList: true, subtree: true });

/* ---------- events ---------- */
document.addEventListener("click", e => {
  const el = e.target.closest("[data-act]"); if (!el) return;
  const act = el.dataset.act;
  if (act === "qstart") { QZ = { id: el.dataset.id, i: 0, score: 0 }; quizRender(); }
  else if (act === "qans") {
    const m = RG.modules.find(x => x.id === QZ.id), q = m.quiz[QZ.i], k = +el.dataset.k;
    $$(".opt").forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add("right"); else if (j === k) b.classList.add("wrong"); });
    if (k === q.a) QZ.score++;
    $("#fb").innerHTML = `<div class="note ${k === q.a ? "tip" : "warn"}"><b>${k === q.a ? "Correct" : "Not quite"}</b>${esc(q.why)}</div><button class="btn" data-act="qnext">${QZ.i + 1 >= m.quiz.length ? "See result" : "Next question"}</button>`;
  }
  else if (act === "qnext") { QZ.i++; quizRender(); }
  else if (act === "fs") { S.fs = Math.max(0, Math.min(2, (S.fs || 0) + +el.dataset.d)); save(); applyFs(); }
  else if (act === "simpleon-lesson") { S.simple = true; save(); keepScroll(route); }
  else if (act === "simpleoff-lesson") { S.simple = false; save(); try { window.speechSynthesis.cancel(); } catch (e) {} keepScroll(route); }
  else if (act === "say") { try { const ss = window.speechSynthesis, b = el; if (ss.speaking) { ss.cancel(); b.textContent = SU().read; return; } const t = $(el.dataset.t || "#simpletext").innerText; const ut = new SpeechSynthesisUtterance(t); ut.lang = LG() === "es" ? "es-US" : "en-US"; ut.rate = 0.9; ut.onend = () => { b.textContent = SU().read; }; b.textContent = SU().stop; ss.speak(ut); } catch (e) {} }
  else if (act === "sq") { const id = el.dataset.id, qi = +el.dataset.qi, k = +el.dataset.k; const qs = id === "kids" ? SM().kq : id === "teens" ? SM().tq : SM().lessons[id].quiz, q = qs[qi]; const fs = el.closest("fieldset"); fs.querySelectorAll(".opt").forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add("right"); else if (j === k) b.classList.add("wrong"); }); fs.querySelector(".sqfb").innerHTML = `<div class="note ${k === q.a ? "tip" : "warn"}"><b>${k === q.a ? SU().ok : SU().no}</b> ${esc(q.why)}</div>`; }
  else if (act === "mpick") { const m = missionById(MS.id), st = m.steps[MS.i], k = +el.dataset.k, o = st.opts[k], u = MU().ui; MS.pick[MS.i] = k; el.closest(".opts").querySelectorAll(".opt").forEach((b, j) => { b.classList.remove("right", "wrong"); b.setAttribute("aria-pressed", j === k); if (j === k) b.classList.add(o.good ? "right" : "wrong"); }); $("#mres").innerHTML = `<div class="note ${o.good ? "tip" : "warn"}"><b>${o.good ? u.best : u.risky}</b> ${esc(o.r)}</div>`; const nb = $("#mnext"); if (nb) nb.disabled = false; }
  else if (act === "mtask") {
    const task = householdTask(el.dataset.id);
    if (task && MS) {
      if (!msOn(task.id)) S.mtask = task.id;
      S.mdone[MS.id] = true;
      save();
      location.hash = "#task-" + task.id;
    }
  }
  else if (act === "mpractice") {
    const id = el.dataset.id;
    if (householdTask(id) && msOn(id)) {
      if (S.mp[id]) delete S.mp[id]; else { S.mp[id] = localDay(); markDay(); }
      save();
      route();
    }
  }
  else if (act === "mconfirm") {
    const task = householdTask(el.dataset.id);
    if (task) {
      setMilestone(task.id, true);
      save();
      route();
    }
  }
  else if (act === "mnext") { const m = missionById(MS.id); MS.i++; if (MS.i >= m.steps.length) { S.mdone[m.id] = true; save(); } $("#app").innerHTML = V.mission(MS.id); window.scrollTo(0, 0); const h = $("#app h1"); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); } }
  else if (act === "mback") { MS.i = Math.max(0, MS.i - 1); $("#app").innerHTML = V.mission(MS.id); window.scrollTo(0, 0); }
  else if (act === "mrestart") { const id = MS.id; MS = { id, i: 0, pick: {} }; $("#app").innerHTML = V.mission(id); window.scrollTo(0, 0); }
  else if (act === "tc") { TC += +el.dataset.d; $("#app").innerHTML = V.teens(); window.scrollTo(0, 0); const h = $("#app h1"); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); } }
  else if (act === "kc") { KC += +el.dataset.d; $("#app").innerHTML = V.kids(); window.scrollTo(0, 0); const h = $("#app h1"); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); } }
  else if (act === "skip") { e.preventDefault(); const m = $("#app"); m.focus(); }
  else if (act === "markread") { const id = el.dataset.id; S.ld[id] = !S.ld[id]; if (!S.ld[id]) delete S.lb[id]; save(); keepScroll(route); }
  else if (act === "jump") { e.preventDefault(); const hs = $$(".prose h2[data-s]"); const h = hs[+el.dataset.i]; if (h) h.scrollIntoView({ behavior: "smooth", block: "start" }); }
  else if (act === "printlib") { const x = LS().find(z => location.hash.slice(5) === z.id); if (x) { $("#printout").innerHTML = `<h1>${esc(x.code)}. ${esc(x.title)}</h1>` + mdr(x.body); try { window.print(); } catch (z) {} } }
  else if (act === "lang") { S.lang = LG() === "es" ? "en" : "es"; save(); keepScroll(route); }
  else if (act === "wgot") { S.wseen = true; save(); route(); }
  else if (act === "gotit") { S.noticeSeen = true; save(); route(); }
  else if (act === "lq0") { const x = LS().find(z => z.id === LQ.id); $("#quizbox").innerHTML = `<h2>${UI[LG()].quiz}</h2>` + libQ(x, 0, 0); }
  else if (act === "lflash") { const x = LS().find(z => z.id === LQ.id), q = x.quiz[LQ.i], u = UI[LG()]; $("#fb").innerHTML = `<div class="note tip"><b>${u.reveal}</b>${inl(q.flash)}</div><button class="btn" data-act="lnext">${LQ.i + 1 >= x.quiz.length ? u.see : u.next}</button>`; }
  else if (act === "lans") { const x = LS().find(z => z.id === LQ.id), q = x.quiz[LQ.i], k = +el.dataset.k, u = UI[LG()];
    $$(".opt").forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add("right"); else if (j === k) b.classList.add("wrong"); });
    if (k === q.a) LQ.score++;
    $("#fb").innerHTML = `<div class="note ${k === q.a ? "tip" : "warn"}"><b>${k === q.a ? u.ok : u.no}</b>${q.why ? inl(q.why) : ""}</div><button class="btn" data-act="lnext">${LQ.i + 1 >= x.quiz.length ? u.see : u.next}</button>`; }
  else if (act === "lnext") { const x = LS().find(z => z.id === LQ.id); $("#quizbox").innerHTML = `<h2>${UI[LG()].quiz}</h2>` + libQ(x, LQ.i + 1, LQ.score); }
  else if (act === "layer") { S.kitLayer = el.dataset.k; save(); route(); }
  else if (act === "addrow") { const [id, k] = el.dataset.f.split("|"); const f = findField(id, k); const r = rowsData(id, f).slice(); r.push(f.cols.map(() => "")); S[id][k] = r; save(); keepScroll(route); }
  else if (act === "delrow") { const [id, k, ri] = el.dataset.f.split("|"); const f = findField(id, k); const r = rowsData(id, f).slice(); r.splice(+ri, 1); if (!r.length) r.push(f.cols.map(() => "")); S[id][k] = r; save(); keepScroll(route); }
  else if (act === "pr") { printDoc(el.dataset.w); }
  else if (act === "print") { $("#printout").innerHTML = planHTML(el.dataset.f); try { window.print(); } catch (x) { msg("Printing isn't available here. Use Copy as text."); } }
  else if (act === "printice") { const f = findField("family", "ice"); const rows = rowsData("family", f).filter(r => r.some(Boolean)); if (!rows.length) { msg("Add at least one person under In Case of Emergency cards first."); return; } $("#printout").innerHTML = `<h1>In Case of Emergency cards</h1><p class="small">Cut out, fold, and carry one per person.</p><div class="icegrid">${rows.map(r => `<div class="ice"><b>IN CASE OF EMERGENCY</b><p><u>Name:</u> ${esc(r[0])}</p><p><u>Date of birth:</u> ${esc(r[1])}</p><p><u>Medical:</u> ${esc(r[2])}</p><p><u>Contact:</u> ${esc(r[3])}</p><p><u>Out-of-town contact:</u> ${esc(((S.family.outcontact || [[]])[0] || []).filter(Boolean).join(", "))}</p></div>`).join("")}</div>`; try { window.print(); } catch (x) { msg("Printing isn't available here."); } }
  else if (act === "copyplan") copy(planText(el.dataset.f), "Plan copied. Paste it into Notes or a message.");
  else if (act === "reveal") { $("#insight").hidden = false; el.hidden = true; }
  else if (act === "instdis") { S.instDis = true; save(); keepScroll(route); }
  else if (act === "dlbackup") { try { const bl = new Blob([JSON.stringify(S)], { type: "application/json" }), a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = "familyark-backup-" + new Date().toISOString().slice(0, 10) + ".json"; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); S.bk = true; S.bkAt = Date.now(); save(); msg(LG() === "es" ? "Respaldo descargado. Guárdelo en un lugar seguro." : "Backup downloaded. Keep it somewhere safe."); if (location.hash === "#home" || !location.hash) setTimeout(() => keepScroll(route), 1400); } catch (x) { msg("Could not download. Use Copy backup instead."); } }
  else if (act === "restorefile") { $("#bkfile").click(); }
  else if (act === "export") copy(JSON.stringify(S), "Backup copied. Paste it somewhere safe, such as Notes.");
  else if (act === "import") { const b = $("#bk"); if (b.hidden) { b.hidden = false; msg(T2("Paste your backup, then press Restore again.", "Pegue su copia y presione Restaurar de nuevo.")); } else { restoreText(b.value); } }
  else if (act === "bksnooze") { S.bkSnooze = Date.now(); save(); keepScroll(route); }
  else if (act === "reload") { location.reload(); }
  else if (act === "dldamaged") { try { dlText("familyark-damaged-copy.json", localStorage.getItem(KEY + ".damaged") || ""); } catch (x) { msg("Could not download."); } }
  else if (act === "deldamaged") { if (confirm(T2("Delete the damaged copy from this device? This cannot be undone.", "¿Borrar la copia dañada de este dispositivo? No se puede deshacer."))) { try { localStorage.removeItem(KEY + ".damaged"); } catch (x) {} keepScroll(route); } }
  else if (act === "startfresh") { if (confirm(T2("Start fresh? Your current saved plan will be replaced. A copy of it is kept on this device.", "¿Empezar de nuevo? Se reemplazará su plan guardado. Se guarda una copia en este dispositivo."))) { try { const r = localStorage.getItem(KEY); if (r) localStorage.setItem(KEY + ".damaged", r); localStorage.removeItem(KEY); } catch (x) {} mem = null; location.hash = "#home"; location.reload(); } }
  else if (act === "region") { S.region = el.dataset.v === "other" ? "other" : "ut"; save(); keepScroll(route); }
  else if (act === "share") { const url = location.href.split("#")[0], tx = T2("Family Ark: a free emergency-preparedness app that works offline.", "Family Ark: una app gratuita de preparación para emergencias que funciona sin internet."), ok = T2("Link copied. Paste it in a message.", "Enlace copiado. Péguelo en un mensaje."); try { if (navigator.share) { navigator.share({ title: "Family Ark", text: tx, url }).catch(() => {}); } else copy(tx + " " + url, ok); } catch (x) { copy(tx + " " + url, ok); } }
  else if (act === "reset") { if (confirm(T2("This cannot be undone. Did you download a backup? Erase all progress, plans, and notes on this device?", "Esto no se puede deshacer. ¿Descargó un respaldo? ¿Borrar todo el progreso, los planes y las notas de este dispositivo?"))) { S = {}; try { localStorage.removeItem(KEY); } catch (x) {} mem = null; location.hash = "#home"; location.reload(); } }
  else if (act === "install") { if (deferredPrompt) { deferredPrompt.prompt(); deferredPrompt = null; } }
});
const KNOWN = ["lang", "noticeSeen", "wseen", "ld", "lb", "lc", "family", "community", "kit", "vault", "days", "ms", "mdone", "quiz", "bench", "hh", "auto", "stress", "refl", "fs", "kitDays", "s5", "kid", "bk"];
function restoreText(txt) {
  const es = LG() === "es";
  let o = null; try { o = JSON.parse(txt); } catch (e) { o = null; }
  if (!isObj(o) || !KNOWN.some(k => k in o)) { msg(es ? "Este archivo no parece una copia de Family Ark. No se cambió nada." : "This file doesn't look like a Family Ark backup. Nothing was changed."); return false; }
  S = norm(Object.assign({}, o)); save();
  msg(es ? "Copia restaurada. Lo que faltaba se completó." : "Backup restored. Anything missing was filled in.");
  setTimeout(route, 400); return true;
}
function dlText(name, text) { const bl = new Blob([text], { type: "application/json" }), a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
function msg(t) { const m = $("#msg"); if (m) m.textContent = t; }
function copy(t, ok) { try { navigator.clipboard.writeText(t).then(() => msg(ok), () => fallbackCopy(t, ok)); } catch (e) { fallbackCopy(t, ok); } }
function fallbackCopy(t, ok) { try { const ta = document.createElement("textarea"); ta.value = t; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); msg(ok); } catch (e) { msg("Copy failed. Select the text manually."); } }
function keepScroll(fn) { const y = window.scrollY; fn(); window.scrollTo(0, y); }
function findField(id, k) { for (const s of SCHEMAS[id].sections) for (const f of s.fields) if (f.k === k) return f; }

document.addEventListener("toggle", e => { const k = e.target && e.target.dataset && e.target.dataset.lc; if (k) { S.lc[k] = e.target.open; save(); } }, true);
document.addEventListener("input", e => {
  if (e.target.id === "lsearch") { S.lq = e.target.value; save(); const p = e.target.selectionStart; route(); const s = $("#lsearch"); if (s) { s.focus(); try { s.setSelectionRange(p, p); } catch (x) {} } return; }
  const t = e.target;
  if (t.dataset.form) { const id = t.dataset.form, k = t.dataset.k; if (t.dataset.r != null) { const f = findField(id, k); const r = rowsData(id, f).map(x => x.slice()); r[+t.dataset.r][+t.dataset.c] = t.value; S[id][k] = r; } else S[id][k] = t.value; save(); }
  else if (t.dataset.refl) { S.refl[t.dataset.refl] = t.value; save(); }
  else if (t.dataset.stress) { const [id, i] = t.dataset.stress.split("|"); S.stress[id] = S.stress[id] || {}; S.stress[id][i] = t.value; save(); }
  else if (t.dataset.hh) { S.hh[t.dataset.hh] = Math.max(0, +t.value || 0); save(); keepScroll(route); }
  else if (t.dataset.auto) { S.auto[t.dataset.auto] = t.value === "" ? 0 : +t.value; save(); const a = S.auto, p = Math.max(1, +a.people || 1); const rows = [{ n: "💧 Water", d: (+a.water || 0) / p, h: "gallons stored ÷ people (1 gal/person/day)" }, { n: "🥫 Food", d: (+a.kcal || 0) / (p * 2000), h: "total calories ÷ people ÷ 2,000" }, { n: "💊 Medication", d: +a.meds || 0, h: "days of essential medication on hand" }]; const min = Math.min(...rows.map(r => r.d)); $("#autores").innerHTML = autoRes(rows, min, min >= 90 ? 3 : min >= 14 ? 2 : min >= 3 ? 1 : 0); }
  else if (t.dataset.vf) { S.vault[t.dataset.vf] = t.value; save(); }
  else if (t.dataset.kid) { S.kid[t.dataset.kid] = t.value; save(); }
  else if (t.id === "search") { S.q = t.value; const pos = t.selectionStart; $("#app").innerHTML = V.learn(); const s = $("#search"); s.focus(); s.setSelectionRange(pos, pos); }
});
document.addEventListener("change", e => {
  const t = e.target;
  if (t.id === "bkfile") { const f = t.files && t.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { restoreText(String(r.result)); }; r.onerror = () => { restoreText(""); }; r.readAsText(f); return; }
  if (t.dataset.bench) { S.bench[t.dataset.bench] = t.checked; save(); const f = t.dataset.bench.split(".")[0]; keepScroll(route); }
  else if (t.dataset.s5 != null) {
    const id = starterMilestones[t.dataset.s5];
    if (id) setMilestone(id, t.checked);
    else S.s5[t.dataset.s5] = t.checked;
    save();
    keepScroll(route);
  }
  else if (t.dataset.simple) { S.simple = t.checked; save(); applyFs(); keepScroll(route); }
  else if (t.dataset.mp) { if (t.checked) { S.mp[t.dataset.mp] = localDay(); markDay(); } else delete S.mp[t.dataset.mp]; save(); if (location.hash === "#home" || !location.hash) keepScroll(route); }
  else if (t.dataset.ms) { setMilestone(t.dataset.ms, t.checked); if (t.checked && t.dataset.ms === "checkin") markDay(); save(); if (location.hash === "#home" || !location.hash) keepScroll(route); }
  else if (t.dataset.vault) { S.vault.c[t.dataset.vault] = t.checked; save(); keepScroll(route); }
  else if (t.dataset.kit) { S.kit[t.dataset.kit] = t.checked; save(); keepScroll(route); }
  else if (t.dataset.kitdays) { S.kitDays[t.dataset.kitdays] = +t.value; save(); keepScroll(route); }
  else if (t.dataset.check) { const [id, k, o] = t.dataset.check.split("|"); const a = new Set(S[id][k] || []); t.checked ? a.add(o) : a.delete(o); S[id][k] = Array.from(a); save(); }
});

/* ---------- install + service worker ---------- */
let deferredPrompt = null;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredPrompt = e; showInstall(); });
function showInstall() { ["installbox", "installbox2"].forEach(id => { const b = $("#" + id); if (b) b.innerHTML = `<button class="btn" data-act="install">Install Family Ark on this device</button>`; }); }
function showUpdate() { if ($("#updbar")) return; const d = document.createElement("div"); d.id = "updbar"; d.setAttribute("role", "status"); d.innerHTML = `<span>${T2("A new version is ready.", "Hay una versión nueva.")}</span> <button class="btn small" data-act="reload">${T2("Refresh", "Actualizar")}</button>`; document.body.appendChild(d); }
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (had) showUpdate(); });
  window.addEventListener("load", () => { try { navigator.serviceWorker.register("sw.js").then(r => { document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") { try { r.update().catch(() => {}); } catch (e) {} } }); }).catch(() => {}); } catch (e) {} });
}
route();
})();
