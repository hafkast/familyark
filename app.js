(function () {
"use strict";
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const KEY = "readyground.v1";
let mem = null;
function load() { try { const r = localStorage.getItem(KEY); if (r) return JSON.parse(r); } catch (e) {} return mem || {}; }
let S = load();
S.quiz = S.quiz || {}; S.bench = S.bench || {}; S.kit = S.kit || {}; S.hh = S.hh || { people: 4, pets: 0 };
S.kitDays = S.kitDays || {}; S.ld = S.ld || {}; S.lc = S.lc || {}; S.lb = S.lb || {}; S.fs = S.fs || 0; S.family = S.family || {}; S.community = S.community || {}; S.stress = S.stress || {}; S.refl = S.refl || {}; S.auto = S.auto || { people: 4, water: 0, kcal: 0, meds: 7 };
function save() { mem = S; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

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

/* ---------- views ---------- */
const V = {};
V.home = function () {
  const o = overall();
  const nxl = LS().find(z => !S.ld[z.id]);
  const step = nextStep(o.weakest.c);
  return `
  <header class="hero"><h1>Family Ark</h1><p class="sub">Think in capabilities. Climb the ladder. Build the circle.</p></header>
  <p><a class="btn helpbtn" href="#help">🆘 ${SU().help}: ${SU().helpSub}</a></p>
  ${V.noticeCard()}
  ${V.s5card()}
  <section class="card scorecard">
    <div class="ring" style="--p:${o.pct}"><span>${o.pct}%</span></div>
    <div><h2>Your readiness</h2>
      <p class="muted">Weakest-link tier: <b>${o.minLevel === 0 ? "Aware (Tier 0)" : "Tier " + o.minLevel + ": " + RG.tierNames[o.minLevel]}</b></p>
      <p class="muted">${UI[LG()].readN}: <b>${LS().filter(z => S.ld[z.id]).length} / ${LS().length}</b></p>
      </div>
  </section>
  <section class="card"><h2>Your capabilities</h2>
    <div class="bars">${o.st.map(x => `<a class="bar" href="#bench-${x.c.id}"><span class="bl">${x.c.icon} ${x.c.name}</span><span class="bt"><i style="width:${x.s.pct}%"></i></span><span class="bb">${x.s.level === 0 ? "T0" : "T" + x.s.level}</span></a>`).join("")}</div>
    <p class="muted small">T0 = Aware, T1 = 72 hours, T2 = 2 weeks, T3 = 3 months, T4 = Community anchor.</p>
  </section>
  <section class="card accent"><h2>Raise your weakest link</h2>
    <p>Your resilience is limited by <b>${o.weakest.c.icon} ${o.weakest.c.name}</b> (${o.weakest.s.level === 0 ? "Tier 0" : "Tier " + o.weakest.s.level}).</p>
    ${step ? `<p class="next"><b>Next step:</b> ${esc(step.text)}</p><a class="btn" href="#bench-${o.weakest.c.id}">Open ${esc(o.weakest.c.name)} benchmarks</a>` : `<p>All benchmarks complete here. Strong work.</p>`}
  </section>
  ${nxl ? `<section class="card"><h2>Continue learning</h2><a class="row-link" href="#lib-${nxl.id}"><span class="ic">📖</span><span><b>${esc(nxl.title)}</b><br><span class="muted small">${nxl.mins || ""} min · ${esc(nxl.code || "")}</span></span></a></section>` : ""}
  <section class="grid2">
    <a class="tile" href="#kit"><span>🎒</span><b>Kit Builder</b><small>Quantities for your household</small></a>
    <a class="tile" href="#family"><span>📋</span><b>Family Plan</b><small>Contacts, roles, triggers</small></a>
    <a class="tile" href="#community"><span>🏘️</span><b>Community Plan</b><small>Skills map and roles</small></a>
    <a class="tile" href="#autonomy"><span>📊</span><b>Autonomy Calculator</b><small>Days you can sustain</small></a>
    <a class="tile" href="#lib"><span>📖</span><b>Lessons library</b><small>26 full lessons, EN/ES</small></a>
    <a class="tile" href="#kids"><span>🧒</span><b>${SU().kids}</b><small>${SU().kidsSub}</small></a>
    <a class="tile" href="#hazards"><span>⚠️</span><b>Hazard Guides</b><small>By situation</small></a>
    <a class="tile" href="#stress"><span>🧪</span><b>Stress Tests</b><small>Break your plan on paper</small></a>
  </section>
  <section class="card"><h2>${LG()==="es"?"Tamaño del texto":"Text size"}</h2><div class="bar-actions" role="group" aria-label="${LG()==="es"?"Tamaño del texto":"Text size"}"><button class="btn ghost small" data-act="fs" data-d="-1" aria-label="A−, ${LG()==="es"?"texto más pequeño":"smaller text"}">A−</button><button class="btn ghost small" data-act="fs" data-d="1" aria-label="A+, ${LG()==="es"?"texto más grande":"larger text"}">A+</button><button class="btn ghost small" data-act="lang">${LG()==="es"?"English":"Español"}</button></div>
  <label class="chk"><input type="checkbox" data-simple="1" ${S.simple ? "checked" : ""}><span><b>${SU().simple}</b><br><span class="small muted">${SU().simpleDesc}</span></span></label></section>
  ${V.installCard()}
  <div id="installbox"></div>`;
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
const LS = () => (window.LESSONS && window.LESSONS[LG()]) || [];
function inl(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>").replace(/`(.+?)`/g, "<code>$1</code>"); }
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
  <article class="lesson prose">${hasS ? `<p><button class="btn small" data-act="simpleon-lesson">${SU().switchSimple}</button></p>` : ""}<h1>${esc(x.code)}. ${esc(x.title)}</h1><p><span class="chip">${esc(x.track)}</span><span class="chip">${esc(x.mins)}</span>${S.ld[x.id] ? `<span class="chip ok">${u.isread}</span>` : ""}</p>
  <div class="bar-actions" role="group" aria-label="${u.sizeA}"><button class="btn ghost small" data-act="fs" data-d="-1" aria-label="A−, ${LG()==="es"?"texto más pequeño":"smaller text"}">A−</button><button class="btn ghost small" data-act="fs" data-d="1" aria-label="A+, ${LG()==="es"?"texto más grande":"larger text"}">A+</button><button class="btn ghost small" data-act="printlib">🖨 ${u.print}</button></div>
  ${(x.body.match(/^## .*/gm) || []).length > 2 ? `<details class="deeper"><summary>${u.jump}</summary><ol>${(x.body.match(/^## .*/gm) || []).map((h, k) => `<li><a href="#lib-${x.id}" data-act="jump" data-i="${k}">${esc(h.slice(3).replace(/\*/g, ""))}</a></li>`).join("")}</ol></details>` : ""}
  ${mdr(x.body)}
  <section id="quizbox" class="card"><h2>${u.quiz}</h2>${libQ(x, 0, 0)}</section>
  <p><button class="btn ghost small" data-act="markread" data-id="${x.id}">${S.ld[x.id] ? u.isread : u.read}</button></p>
  <div class="pager">${p ? `<a class="btn ghost" href="#lib-${p.id}">← ${esc(p.code)}</a>` : "<span></span>"}${n ? `<a class="btn" href="#lib-${n.id}">${esc(n.code)} →</a>` : ""}</div></article>`;
};
let LQ = null;
function libQ(x, i, score) {
  const u = UI[LG()]; LQ = { id: x.id, i, score };
  if (i >= x.quiz.length) { S.ld[x.id] = true; const tot = x.quiz.filter(z => !z.flash).length; if (tot) S.lb[x.id] = Math.max(S.lb[x.id] || 0, Math.round(100 * score / tot)); save(); }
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
  const d = S[id]; let r = blank ? null : d[f.k];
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
V.family = () => formView("family");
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
  else if (w === "binder") { const r = iceRows(false); h = `<h1>Family Ark emergency binder</h1><p>Printed ${new Date().toLocaleDateString()}. Keep this with your go-bag. In an emergency, call 911.</p><p class="small">General guidance only. For your home, ask your city, utility, doctor or provider.</p>${PB}${planHTML("family")}${PB}${planHTML("community")}${PB}${readyHTML(false)}${PB}${kitPrintHTML(false)}${PB}${autoPrintHTML()}${r.length ? PB + iceHTML(r, false) : ""}`; }
  else return;
  $("#printout").innerHTML = h;
  try { window.print(); } catch (x) { msg("Printing isn't available here. Use Copy as text on the plan pages."); }
}
V.print = function () {
  const t = PRT[LG()], b = (w, label, sub, cls) => `<button class="btn ${cls || "ghost"} prb" data-act="pr" data-w="${w}">${label}${sub ? `<br><span class="small">${sub}</span>` : ""}</button>`;
  return `<a class="back" href="#build">${t.back}</a><h1>${t.title}</h1><p class="muted">${t.intro}</p>${t.esn ? `<p class="small muted">${t.esn}</p>` : ""}
  <section class="card"><h2>${t.howH}</h2><ol>${t.how.map(x => `<li>${x}</li>`).join("")}</ol></section>
  <section class="card"><h2>${t.filled}</h2><div class="prgrid">${b("binder", "🗂 " + t.bind, t.bindS, "")}${b("family", t.fam)}${b("community", t.com)}${b("ice", t.ice)}${b("ready", t.ready)}${b("kit", t.kit)}</div></section>
  <section class="card"><h2>${t.blankH}</h2><p class="muted small">${t.blankIntro}</p><div class="prgrid">${b("bfamily", t.bfam)}${b("bcommunity", t.bcom)}${b("bice", t.bice)}${b("bready", t.bready)}${b("bkit", t.bkit)}</div></section>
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
  return `<h1>Stress Tests</h1><p class="muted">Red-team your own plan. Read the scenario, answer every prompt in writing, then compare with what strong plans tend to do. Every gap you find is a free improvement.</p>${RG.stress.map(s => { const n = Object.values(S.stress[s.id] || {}).filter(Boolean).length; return `<a class="row-link card" href="#stress-${s.id}"><span class="ic">${s.icon}</span><span><b>${esc(s.name)}</b><br><span class="muted small">${esc(s.setup.slice(0, 110))}...</span><br><span class="chip ${n === s.prompts.length ? "ok" : ""}">${n}/${s.prompts.length} answered</span></span></a>`; }).join("")}`;
};


V.church = () => {
  const L = (u, t, d) => `<a class="row-link card ext" href="${u}" target="_blank" rel="noopener"><span class="ic">↗</span><span><b>${esc(t)}</b><br><span class="muted small">${esc(d)}</span></span></a>`;
  return `<a class="back" href="#guides">← Guides</a><h1>Church Resources</h1>
  <p class="muted">How Family Ark lines up with the emergency preparedness materials from The Church of Jesus Christ of Latter-day Saints. The summaries are in our own words; open the official pages for the full text, forms, and current guidance.</p>
  <div class="note big"><b>The guiding idea</b>The Church's counsel is built on Doctrine and Covenants 38:30: "If ye are prepared ye shall not fear." Its materials describe preparedness as emergency planning, home storage and production, financial preparedness, and emotional preparedness.</div>
  <section class="card"><h2>How the Church's family plan maps to this app</h2>
  <table class="xwalk"><tr><th>Church plan element</th><th>In Family Ark</th></tr>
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
  <tr><td>Coordinate with ward, stake, and community plans</td><td>Community Plan Builder, with a ward and stake plan field and Ladder Tier 4.</td></tr></table></section>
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
 <a class="row-link card" href="#print"><span class="ic">🖨️</span><span><b>${LG() === "es" ? "Imprimir o guardar mis planes" : "Print or save my plans"}</b><br><span class="muted small">${LG() === "es" ? "PDF para su teléfono o la nube, y hojas en blanco para escribir a mano" : "PDFs for your phone or cloud, plus blank worksheets to write by hand"}</span></span></a>`;
V.guides = () => `<h1>Guides</h1>${landing("guides")}
 <a class="row-link card" href="#hazards"><span class="ic">⚠️</span><span><b>Hazard Guides</b><br><span class="muted small">A quick guide for each major situation, with before, during, after, and a thinking prompt</span></span></a>
 <a class="row-link card" href="#stress"><span class="ic">🧪</span><span><b>Stress Tests</b><br><span class="muted small">Eight scenarios to break your plan on paper</span></span></a>
 <a class="row-link card" href="#church"><span class="ic">📖</span><span><b>Church Resources</b><br><span class="muted small">How this app lines up with the Church's family emergency planning materials, with official links</span></span></a>
 <a class="row-link card" href="#about"><span class="ic">ℹ️</span><span><b>About, install, and backup</b><br><span class="muted small">Add to your home screen, back up or reset your data, sources</span></span></a>`;
V.about = () => `<a class="back" href="#guides">← Guides</a><h1>About Family Ark</h1>
 <section class="card accent"><h2>Good to know / Es bueno saber</h2><p>${esc(NOTICE.en)}</p><p>${esc(NOTICE.es)}</p></section>
 <section class="card"><h2>Purpose</h2><p>Family Ark teaches preparedness as <b>concepts first</b>: think in consequences, measure in days of autonomy, find weak links, and scale from one household to a neighborhood. Details are here too, but the goal is judgment you can use in situations no checklist predicted.</p></section>
 <section class="card"><h2>Install on your phone</h2><ul><li><b>iPhone (Safari):</b> tap Share, then <b>Add to Home Screen</b>.</li><li><b>Android (Chrome):</b> tap the menu, then <b>Install app</b> or <b>Add to Home screen</b>.</li></ul><p class="muted small">After the first load it works offline.</p><div id="installbox2"></div></section>
 <section class="card"><h2>Your data stays on your device</h2><p>Nothing is sent anywhere. Your plans, checklists, and notes live in this browser's storage. Clearing browser data erases them, so keep a backup.</p>
  <button class="btn" data-act="dlbackup">Download backup file</button> <button class="btn ghost" data-act="export">Copy backup to clipboard</button> <button class="btn ghost" data-act="restorefile">Restore from file</button><input type="file" id="bkfile" accept=".json,application/json" hidden> <button class="btn ghost" data-act="import">Restore from backup</button> <button class="btn ghost danger" data-act="reset">Erase all my data</button>
  <textarea id="bk" rows="4" placeholder="Paste a backup here and press Restore" hidden></textarea><div id="msg" class="muted small"></div></section>
 <section class="card warn-card"><h2>Important</h2><p>This app is educational and does not replace training, professional medical care, or instructions from local officials. In an emergency, call your local emergency number (911 in the United States). Laws and conditions vary by location; verify local rules for radios, rainwater, fuel storage, and generators.</p></section>
 <section class="card"><h2>Sources of guidance</h2><p class="small">Content draws on public guidance from Ready.gov and FEMA (kit contents, one gallon of water per person per day), the CDC (emergency water treatment: boil 1 minute, 3 minutes above 5,000 ft by our safer-number rule; unscented 5-9% bleach at 16 drops per gallon with a 30-minute wait; strain cloudy water first), the FDA and USDA (refrigerator about 4 hours, full freezer about 48 hours, discard perishables above 40°F for 4 hours or more), plus the American Red Cross, NOAA, and CERT programs. Church-aligned content summarizes public materials of The Church of Jesus Christ of Latter-day Saints (see Church Resources); this app is independent and not an official Church publication. Always check the current version of official guidance.</p></section>`;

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
  ${m.help.map(h => `<details class="card helpd"><summary><b>${esc(h[0])}</b></summary><ol class="bigsteps">${h[1].map(t => `<li>${esc(t)}</li>`).join("")}</ol></details>`).join("")}
  <p class="muted small">${u.hlpFoot}</p>`;
};
V.kids = function () {
  const u = SU(), m = SM(), K = m.kids, total = K.length + 1;
  if (KC < 0) KC = 0; if (KC > K.length) KC = K.length;
  const nav = `<div class="pager"><button class="btn ghost" data-act="kc" data-d="-1" ${KC === 0 ? "disabled" : ""}>← ${u.back}</button><button class="btn" data-act="kc" data-d="1" ${KC >= K.length ? "disabled" : ""}>${u.next} →</button></div>`;
  if (KC === K.length) return `<a class="back" href="#home">← ${LG() === "es" ? "Inicio" : "Home"}</a><h1>🧒 ${u.kids}</h1><p class="muted small">${total} ${u.of} ${total}</p><section class="card"><h2>${u.kidsQuiz}</h2>${sqBlock("kids", m.kq)}</section>${nav}`;
  const c = K[KC];
  return `<a class="back" href="#home">← ${LG() === "es" ? "Inicio" : "Home"}</a><h1>🧒 ${u.kids}</h1><p class="muted small">${KC + 1} ${u.of} ${total}</p>
  <section class="card kidcard"><div class="kbig" aria-hidden="true">${c.e}</div><h2>${esc(c.t)}</h2><p class="kbody">${esc(c.b)}</p>
  ${c.f ? `<label class="small muted" for="kidin">${u.fillIn} ${esc(c.fl)}</label><input id="kidin" class="search" data-kid="${c.f}" value="${esc(S.kid[c.f] || "")}" autocomplete="off">` : ""}
  <p class="muted small">${u.kidsAsk}</p></section>${nav}`;
};
V.s5card = function () {
  const u = SU(), items = SM().s5, done = items.filter((_, i) => S.s5[i]).length;
  return `<section class="card accent"><h2>⏱ ${u.s5t}</h2><p>${u.s5i}</p>
  ${items.map((it, i) => `<label class="chk"><input type="checkbox" data-s5="${i}" ${S.s5[i] ? "checked" : ""}><span><b>${esc(it[0])}</b><br><span class="small muted">${esc(it[1])}</span></span></label>`).join("")}
  ${done === items.length ? `<div class="note tip" role="status"><span style="font-weight:700">${u.s5done}</span></div><a class="btn" href="#kit">${u.s5kit}</a>` : `<p class="muted small" role="status">${done} / ${items.length}</p>`}</section>`;
};

const TAB = { home: "home", learn: "learn", bench: "bench", build: "build", kit: "build", family: "build", community: "build", autonomy: "build", lib: "learn", libg: "learn", guides: "guides", hazards: "guides", stress: "guides", about: "guides", church: "guides", help: "home", kids: "learn", print: "build" };
function route() {
  const h = (location.hash || "#home").slice(1) || "home";
  const k = h.indexOf("-"); const name = k < 0 ? h : h.slice(0, k), arg = k < 0 ? null : h.slice(k + 1);
  if (name !== "kids") KC = 0;
  const view = name === "libg" ? () => V.libg(arg) : name === "lib" && arg ? () => V.libl(arg) : name === "learn" && arg ? () => V.lesson(arg) : (V[name] ? () => V[name](arg) : V.home);
  $("#app").innerHTML = view(); window.scrollTo(0, 0);
  document.documentElement.lang = LG(); applyFs(); { const hl = $(".helplink"); if (hl) hl.textContent = "🆘 " + SU().help; const sk = $(".skip"); if (sk) sk.textContent = LG() === "es" ? "Saltar al contenido" : "Skip to main content"; }
  { const h1 = $("#app h1"); const t = h1 ? h1.textContent.replace(/\s+/g, " ").trim() : ""; document.title = (t && t !== "Family Ark" ? t + " · " : "") + "Family Ark";
    if (window.__routed) { const f = h1 || $("#app"); f.setAttribute("tabindex", "-1"); f.focus({ preventScroll: true }); } window.__routed = true; }
  $$("#tabs a").forEach(a => a.classList.toggle("on", a.dataset.tab === (TAB[name] || "home")));
  enOnlyBanner(name === "lib" ? "" : (name === "learn" ? "learn" : name));
  { const tl = { home: ["Home", "Inicio"], learn: ["Learn", "Aprender"], bench: ["Ladder", "Escalera"], build: ["Build", "Construir"], guides: ["Guides", "Guías"] }; $$("#tabs a").forEach(a => { const t = tl[a.dataset.tab]; if (t && a.lastChild) a.lastChild.nodeValue = LG() === "es" ? t[1] : t[0]; }); }
  trUI();
  if (deferredPrompt) showInstall();
}
window.addEventListener("hashchange", route);


/* ---------- v8: Spanish interface pass ---------- */
const ESX = () => window.ES_UI || {};
const ENONLY = new Set(["bench", "kit", "family", "community", "autonomy", "hazards", "stress", "church", "learn", "about"]);
function trText(t) {
  const m = t.match(/^(\s*)([\s\S]*?)(\s*)$/); if (!m || !m[2]) return t;
  const core = m[2].replace(/\s+/g, " "), D = ESX();
  let r = D[core];
  if (r == null) {
    if (core === NOTICE.en) r = NOTICE.es;
    else if ((r = core.match(/^Tier (\d)(?:: (.*))?$/))) { const tn = { "72 hours": "72 horas", "2 weeks": "2 semanas", "3 months": "3 meses", "Community anchor": "Ancla de la comunidad", "Aware": "Consciente" }; r = "Nivel " + r[1] + (r[2] ? ": " + (tn[r[2]] || r[2]) : ""); }
    else if ((r = core.match(/^\((Tier (\d))\)\.?$/))) r = "(Nivel " + r[2] + ")" + (core.endsWith(".") ? "." : "");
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
    }
  } finally { TRBUSY = false; }
}
function enOnlyBanner(name) {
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
  else if (act === "say") { try { const ss = window.speechSynthesis, b = $("#saybtn"); if (ss.speaking) { ss.cancel(); b.textContent = SU().read; return; } const t = $("#simpletext").innerText; const ut = new SpeechSynthesisUtterance(t); ut.lang = LG() === "es" ? "es-US" : "en-US"; ut.rate = 0.9; ut.onend = () => { b.textContent = SU().read; }; b.textContent = SU().stop; ss.speak(ut); } catch (e) {} }
  else if (act === "sq") { const id = el.dataset.id, qi = +el.dataset.qi, k = +el.dataset.k; const qs = id === "kids" ? SM().kq : SM().lessons[id].quiz, q = qs[qi]; const fs = el.closest("fieldset"); fs.querySelectorAll(".opt").forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add("right"); else if (j === k) b.classList.add("wrong"); }); fs.querySelector(".sqfb").innerHTML = `<div class="note ${k === q.a ? "tip" : "warn"}"><b>${k === q.a ? SU().ok : SU().no}</b> ${esc(q.why)}</div>`; }
  else if (act === "kc") { KC += +el.dataset.d; $("#app").innerHTML = V.kids(); window.scrollTo(0, 0); const h = $("#app h1"); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); } }
  else if (act === "skip") { e.preventDefault(); const m = $("#app"); m.focus(); }
  else if (act === "markread") { const id = el.dataset.id; S.ld[id] = !S.ld[id]; if (!S.ld[id]) delete S.lb[id]; save(); keepScroll(route); }
  else if (act === "jump") { e.preventDefault(); const hs = $$(".prose h2[data-s]"); const h = hs[+el.dataset.i]; if (h) h.scrollIntoView({ behavior: "smooth", block: "start" }); }
  else if (act === "printlib") { const x = LS().find(z => location.hash.slice(5) === z.id); if (x) { $("#printout").innerHTML = `<h1>${esc(x.code)}. ${esc(x.title)}</h1>` + mdr(x.body); try { window.print(); } catch (z) {} } }
  else if (act === "lang") { S.lang = LG() === "es" ? "en" : "es"; save(); keepScroll(route); }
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
  else if (act === "dlbackup") { try { const bl = new Blob([JSON.stringify(S)], { type: "application/json" }), a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = "familyark-backup-" + new Date().toISOString().slice(0, 10) + ".json"; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); msg(LG() === "es" ? "Respaldo descargado. Guárdelo en un lugar seguro." : "Backup downloaded. Keep it somewhere safe."); } catch (x) { msg("Could not download. Use Copy backup instead."); } }
  else if (act === "restorefile") { $("#bkfile").click(); }
  else if (act === "export") copy(JSON.stringify(S), "Backup copied. Paste it somewhere safe, such as Notes.");
  else if (act === "import") { const b = $("#bk"); if (b.hidden) { b.hidden = false; msg("Paste your backup, then press Restore again."); } else { try { const o = JSON.parse(b.value); S = Object.assign({}, o); save(); msg("Restored."); setTimeout(route, 400); } catch (x) { msg("That doesn't look like a valid backup."); } } }
  else if (act === "reset") { if (confirm("Erase all progress, plans, and notes on this device?")) { S = {}; try { localStorage.removeItem(KEY); } catch (x) {} mem = null; location.hash = "#home"; location.reload(); } }
  else if (act === "install") { if (deferredPrompt) { deferredPrompt.prompt(); deferredPrompt = null; } }
});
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
  else if (t.dataset.kid) { S.kid[t.dataset.kid] = t.value; save(); }
  else if (t.id === "search") { S.q = t.value; const pos = t.selectionStart; $("#app").innerHTML = V.learn(); const s = $("#search"); s.focus(); s.setSelectionRange(pos, pos); }
});
document.addEventListener("change", e => {
  const t = e.target;
  if (t.id === "bkfile") { const f = t.files && t.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { try { const o = JSON.parse(r.result); if (!o || typeof o !== "object") throw 0; S = Object.assign({}, o); save(); msg(LG() === "es" ? "Restaurado." : "Restored."); setTimeout(route, 400); } catch (x) { msg(LG() === "es" ? "Ese archivo no parece un respaldo válido." : "That file doesn't look like a valid backup."); } }; r.readAsText(f); return; }
  if (t.dataset.bench) { S.bench[t.dataset.bench] = t.checked; save(); const f = t.dataset.bench.split(".")[0]; keepScroll(route); }
  else if (t.dataset.s5 != null) { S.s5[t.dataset.s5] = t.checked; save(); keepScroll(route); }
  else if (t.dataset.simple) { S.simple = t.checked; save(); applyFs(); keepScroll(route); }
  else if (t.dataset.kit) { S.kit[t.dataset.kit] = t.checked; save(); keepScroll(route); }
  else if (t.dataset.kitdays) { S.kitDays[t.dataset.kitdays] = +t.value; save(); keepScroll(route); }
  else if (t.dataset.check) { const [id, k, o] = t.dataset.check.split("|"); const a = new Set(S[id][k] || []); t.checked ? a.add(o) : a.delete(o); S[id][k] = Array.from(a); save(); }
});

/* ---------- install + service worker ---------- */
let deferredPrompt = null;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredPrompt = e; showInstall(); });
function showInstall() { ["installbox", "installbox2"].forEach(id => { const b = $("#" + id); if (b) b.innerHTML = `<button class="btn" data-act="install">Install Family Ark on this device</button>`; }); }
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) { window.addEventListener("load", () => { try { navigator.serviceWorker.register("sw.js").catch(() => {}); } catch (e) {} }); }
route();
})();
