// FixWise shared code: sample quotes, rendering helpers, saving and the Saved checks sidebar.
// Used by both Version A (step by step) and Version B (one page), so only the layout differs.

import { SERVICES, SYMPTOMS, SIGNS, NOQUOTE_QUESTIONS } from "./services.js";

const KEY = "fixwise:checks";
const THEME_KEY = "fixwise:theme";

const SOURCE = {
  publisher: "RepairPal",
  url: "https://repairpal.com/estimator",
  business: "RepairPal earns money from a network of certified shops that agree to honor its ranges.",
  checked: "checked by our team in Dec 2026",
};

const FTC_QUESTIONS = [
  { id: "approval", text: "Will you call me for approval before doing any work that goes over this estimate?", why: "FTC Auto Repair Basics" },
  { id: "written", text: "Can I get this estimate in writing, with the parts and labor listed?", why: "FTC Auto Repair Basics" },
];

export { SERVICES, SYMPTOMS };
export const getSymptom = (id) => SYMPTOMS.find((y) => y.id === id);

export const URGENCY = {
  now: { label: "Safety: fix now", cls: "now", rank: 0 },
  soon: { label: "Soon", cls: "soon", rank: 1 },
  wait: { label: "Can wait", cls: "wait", rank: 2 },
};

export const money = (n) => "$" + n.toLocaleString("en-US");
export const lineTotal = (l) => l.parts + l.labor;
export const quoteTotal = (s) => s.lines.reduce((t, l) => t + lineTotal(l), 0);
export const getService = (id) => SERVICES.find((s) => s.id === id);
export const mostUrgent = (s) => [...s.lines].sort((a, b) => URGENCY[a.urgency].rank - URGENCY[b.urgency].rank)[0];
export const questionsFor = (s) => [...s.questions, ...FTC_QUESTIONS];

const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const stamp = (u) => `<span class="stamp ${URGENCY[u].cls}">${URGENCY[u].label}</span>`;

// ---------- rendering helpers ----------
export function serviceOptionsHTML(name = "service") {
  return SERVICES.map((s) => `
    <label class="svc" data-group="${s.group}" data-symptoms="${s.symptoms.join(" ")}" data-search="${esc((s.name + " " + s.blurb + " " + s.lines.map((l) => l.name).join(" ")).toLowerCase())}">
      <input type="radio" name="${name}" value="${s.id}">
      <span class="ico" aria-hidden="true">${s.icon}</span>
      <b>${esc(s.name)}</b><span>${esc(s.blurb)}</span>
      <span class="meta"><span class="badge ${s.group}">${s.group === "major" ? "Major" : "Minor"}</span><span class="price">${money(quoteTotal(s))}</span></span></label>`).join("");
}

// Picker: "What did you notice?" symptom buttons, Major/Minor filter, search box, then repair cards.
export function pickerHTML() {
  return `<div class="picker">
    <p class="pick-h" id="notice-h">What did you notice?</p>
    <div class="chips" role="group" aria-labelledby="notice-h">
      ${SYMPTOMS.map((y) => `<button type="button" class="chip" data-symptom="${y.id}" aria-pressed="false"><span aria-hidden="true">${y.icon}</span> ${esc(y.label)}</button>`).join("")}
      <button type="button" class="chip" data-symptom="" aria-pressed="true">Show all repairs</button>
    </div>
    <div class="filters">
      <div class="seg" role="group" aria-label="Major or minor">
        <button type="button" data-group="" aria-pressed="true">All</button>
        <button type="button" data-group="major" aria-pressed="false">Major</button>
        <button type="button" data-group="minor" aria-pressed="false">Minor</button>
      </div>
      <label class="search"><span>Search repairs</span><input type="search" id="repair-search" placeholder="Try “brake” or “battery”" autocomplete="off"></label>
    </div>
    <p class="tag legend"><b>Major:</b> can leave you stranded or costs over $500. <b>Minor:</b> routine or under $500.</p>
    <fieldset class="services" id="services"><legend>Pick the repair on your quote</legend>${serviceOptionsHTML()}</fieldset>
    <p class="tag" id="match-count" role="status"></p>
  </div>`;
}

export function setupPicker(root) {
  root.insertAdjacentHTML("beforeend", pickerHTML());
  const state = { symptom: "", group: "", q: "" };
  const cards = [...root.querySelectorAll(".svc")];
  const apply = () => {
    let n = 0;
    for (const c of cards) {
      const show = (!state.symptom || c.dataset.symptoms.split(" ").includes(state.symptom))
        && (!state.group || c.dataset.group === state.group)
        && (!state.q || c.dataset.search.includes(state.q));
      const checked = c.querySelector("input").checked;
      c.hidden = !show && !checked;
      if (show) n++;
    }
    root.querySelector("#match-count").textContent = n ? `${n} repair${n === 1 ? "" : "s"} shown` : "No repairs match. Try Show all repairs or a different word.";
  };
  const press = (sel, btn) => root.querySelectorAll(sel).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
  root.querySelectorAll(".chip").forEach((b) => b.addEventListener("click", () => { state.symptom = b.dataset.symptom; press(".chip", b); apply(); }));
  root.querySelectorAll(".seg button").forEach((b) => b.addEventListener("click", () => { state.group = b.dataset.group; press(".seg button", b); apply(); }));
  root.querySelector("#repair-search").addEventListener("input", (e) => { state.q = e.target.value.trim().toLowerCase(); apply(); });
  apply();
}

export function urgentHTML(s) {
  const l = mostUrgent(s);
  return `<span>${stamp(l.urgency)}</span><span><b>Most urgent line:</b> ${esc(l.name)}</span>`;
}

export function quoteHTML(s) {
  return `<div class="ro" role="figure" aria-label="Sample ${esc(s.name)} quote explained">
    <div class="ro-h"><span>Sample quote: ${esc(s.name.toLowerCase())}</span><small>Written for this demo, not a real shop's quote</small></div>
    ${s.lines.map((l) => `
      <div class="line">
        <div><b>${esc(l.name)}</b><div class="split">Parts ${money(l.parts)} · Labor ${money(l.labor)}</div></div>
        <div class="amt">${money(lineTotal(l))}</div>
        <div class="why">${stamp(l.urgency)}<span>${esc(l.why)}</span></div>
      </div>`).join("")}
    <div class="total"><span>Quote total</span><span class="amt">${money(quoteTotal(s))}</span></div>
  </div>`;
}

export function rangesHTML(s) {
  if (!s.ranges.length) return `<p>We don't have a checked price range for this repair yet. Ask the shop for a written estimate with parts and labor listed.</p>`;
  return s.ranges.map((r) => `
    <div class="range">
      <div>${esc(r.label)}: <b>${money(r.low)}–${money(r.high)}</b></div>
      <p class="who">Published by <a href="${r.source}">${SOURCE.publisher}</a>, ${SOURCE.checked}. ${SOURCE.business}</p>
    </div>`).join("") + `
    <p class="differ"><b>Why your quote may differ:</b> each shop sets its own labor rate and parts prices, ranges are national averages, and your car's make, model and location change the cost. A quote outside the range is a reason to ask questions, not proof of anything.</p>`;
}

export function questionsHTML(s, name = "asked") {
  return `<ul class="qs">${questionsFor(s).map((q) => `
    <li><label><input type="checkbox" name="${name}" value="${q.id}"><span>${esc(q.text)}${q.why ? `<small>From ${q.why}</small>` : ""}</span></label></li>`).join("")}</ul>`;
}

export function recallHTML() {
  return `<p>Some repairs are free. If your car has an open safety recall, a dealer fixes it at no cost.</p>
    <p><a href="https://www.nhtsa.gov/recalls" target="_blank" rel="noopener">Check open safety recalls on NHTSA.gov</a> (opens a new tab). NHTSA shows open recalls from the last 15 years. You type your VIN or plate on their site, not ours.</p>`;
}

export function confirmationHTML(c) {
  const s = getService(c.service);
  const asked = questionsFor(s).filter((q) => c.askedQuestions.includes(q.id));
  return `<div class="done" tabindex="-1" id="done">
    <h2>Quote check saved</h2>
    <div class="ref">${esc(c.reference)}</div>
    <p><b>${esc(s.name)}</b> · Quote total ${money(c.quoteTotal)} · Saved ${esc(new Date(c.date).toLocaleString())}</p>
    ${quoteHTML(s)}
    ${rangesHTML(s)}
    <h3>Questions to ask the shop</h3>
    <ul>${questionsFor(s).map((q) => `<li>${esc(q.text)}${asked.includes(q) ? " <b>(already asked)</b>" : ""}</li>`).join("")}</ul>
    <p>This check is in <b>Saved checks</b>. It will still be there after you reload, in this browser.</p>
    <p class="disclaimer">Demo, not advice. FixWise does not book repairs and is not paid by any shop.</p>
  </div>`;
}


// ---------- "No quote yet" path ----------
export function symptomChipsHTML(name = "symptom") {
  return `<fieldset class="chips sym" id="sym-${name}"><legend class="pick-h">What did you notice?</legend>
    ${SYMPTOMS.map((y) => `<label class="chip"><input type="radio" name="${name}" value="${y.id}" class="sr"><span aria-hidden="true">${y.icon}</span> ${esc(y.label)}</label>`).join("")}</fieldset>`;
}

export function safetyHTML(y, name = "safety") {
  return `<div class="safety"><fieldset><legend>${esc(y.safety.q)}</legend>
    <div class="yn"><label><input type="radio" name="${name}" value="yes"> Yes</label><label><input type="radio" name="${name}" value="no"> No</label></div></fieldset>
    <p class="stop" role="alert" hidden>${esc(y.safety.stop)}</p>
    <p class="okay" hidden>Good. It is probably safe to drive to a shop, but get it checked soon.</p></div>`;
}

export function wireSafety(root, name = "safety") {
  root.addEventListener("change", (e) => {
    if (e.target.name !== name) return;
    root.querySelector(".stop").hidden = e.target.value !== "yes";
    root.querySelector(".okay").hidden = e.target.value !== "no";
  });
}

export const causesFor = (y) => SERVICES.filter((s) => s.symptoms.includes(y.id));

export function causesHTML(y) {
  return `<p class="note-dx">These are <b>possible causes to ask a shop about</b>, not a diagnosis. Only a mechanic who looks at your car can tell you what is wrong.</p>
    <ul class="causes">${causesFor(y).map((s) => {
      const r = s.ranges[0];
      return `<li><span class="ico" aria-hidden="true">${s.icon}</span><b>${esc(s.name)}</b>
        <span class="badge ${s.group}">${s.group === "major" ? "Major" : "Minor"}</span>
        <p>${esc(SIGNS[s.id] || s.blurb)}</p>
        <div class="rng">${r ? `Typical: ${money(r.low)}–${money(r.high)} <small class="tag">(${SOURCE.publisher})</small>` : "No checked price range yet"}</div></li>`;
    }).join("")}</ul>
    <p class="tag">Price ranges are published by RepairPal, ${SOURCE.checked}. RepairPal earns money from certified shops. Your price may differ.</p>`;
}

export function tellHTML(y) {
  return `<ul class="tell">${y.tell.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
}

export function noQuoteQuestionsHTML(name = "nq-asked") {
  return `<ul class="qs">${NOQUOTE_QUESTIONS.map((q) => `
    <li><label><input type="checkbox" name="${name}" value="${q.id}"><span>${esc(q.text)}<small>From ${q.why}</small></span></label></li>`).join("")}</ul>`;
}

export function noQuoteConfirmationHTML(c) {
  const y = getSymptom(c.symptom);
  return `<div class="done" tabindex="-1" id="done">
    <h2>Before-you-call checklist saved</h2>
    <div class="ref">${esc(c.reference)}</div>
    <p><b>${esc(y.label)}</b> · Saved ${esc(new Date(c.date).toLocaleString())}</p>
    ${c.safetyYes ? `<p class="stop">${esc(y.safety.stop)}</p>` : ""}
    <h3>Tell the mechanic</h3>${tellHTML(y)}
    <h3>Possible causes to ask about</h3>${causesHTML(y)}
    <h3>Questions to ask when you call</h3>
    <ul>${NOQUOTE_QUESTIONS.map((q) => `<li>${esc(q.text)}${c.askedQuestions.includes(q.id) ? " <b>(already asked)</b>" : ""}</li>`).join("")}</ul>
    <p>When the shop gives you a quote, come back and use <b>I have a quote</b> to check it line by line.</p>
    <p class="disclaimer">Demo, not advice. FixWise does not diagnose cars, book repairs, or get paid by any shop.</p>
  </div>`;
}

// ---------- saving ----------
export function loadChecks() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(data) ? data.filter((c) => c && (c.kind === "noquote" ? getSymptom(c.symptom) : getService(c.service))) : [];
  } catch {
    return [];
  }
}

function makeReference(date) {
  const ymd = date.toISOString().slice(0, 10).replaceAll("-", "");
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const rnd = crypto.getRandomValues(new Uint8Array(4));
  return `FW-${ymd}-${[...rnd].map((n) => chars[n % chars.length]).join("")}`;
}

function store(check) {
  const checks = loadChecks();
  checks.unshift(check);
  localStorage.setItem(KEY, JSON.stringify(checks));
  renderSaved();
  return check;
}

export function saveNoQuote(symptomId, safetyYes, askedQuestions) {
  const date = new Date();
  return store({ kind: "noquote", reference: makeReference(date), symptom: symptomId, safetyYes, date: date.toISOString(), askedQuestions });
}

export function saveCheck(serviceId, askedQuestions) {
  const s = getService(serviceId);
  const date = new Date();
  const check = { kind: "quote", reference: makeReference(date), service: s.id, quoteTotal: quoteTotal(s), date: date.toISOString(), askedQuestions };
  const checks = loadChecks();
  checks.unshift(check);
  localStorage.setItem(KEY, JSON.stringify(checks));
  renderSaved();
  return check;
}

// ---------- Saved checks sidebar + Clear history ----------
export function renderSaved() {
  const list = document.getElementById("saved-list");
  const clear = document.getElementById("clear-history");
  if (!list) return;
  const checks = loadChecks();
  clear.disabled = checks.length === 0;
  if (!checks.length) {
    list.innerHTML = `<li class="empty">No saved checks yet. Anything you save shows up here, even after a reload.</li>`;
    return;
  }
  list.innerHTML = checks.map((c) => {
    if (c.kind === "noquote") {
      const y = getSymptom(c.symptom);
      return `<li><b>${esc(c.reference)}</b>No quote yet: ${esc(y.label)}<br>
        <span>${esc(new Date(c.date).toLocaleDateString())}</span>
        <div>${c.safetyYes ? "Safety warning shown" : "Before-you-call checklist"}</div></li>`;
    }
    const s = getService(c.service);
    const asked = questionsFor(s).filter((q) => c.askedQuestions.includes(q.id));
    return `<li><b>${esc(c.reference)}</b>${esc(s.name)} · ${money(c.quoteTotal)}<br>
      <span>${esc(new Date(c.date).toLocaleDateString())}</span>
      ${asked.length ? `<ul class="asked">${asked.map((q) => `<li>Asked: ${esc(q.text)}</li>`).join("")}</ul>` : `<div>No questions asked yet</div>`}</li>`;
  }).join("");
}

function setupClear() {
  const btn = document.getElementById("clear-history");
  const dlg = document.getElementById("confirm-clear");
  if (!btn || !dlg) return;
  btn.addEventListener("click", () => dlg.showModal());
  dlg.addEventListener("close", () => {
    if (dlg.returnValue === "delete") {
      localStorage.removeItem(KEY);
      renderSaved();
      document.getElementById("saved-status").textContent = "All saved checks deleted.";
    }
    btn.focus();
  });
}

// ---------- dark mode ----------
function setupTheme() {
  const btn = document.getElementById("theme");
  const root = document.documentElement;
  const apply = (t) => {
    if (t) root.dataset.theme = t; else delete root.dataset.theme;
    const dark = t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    if (btn) { btn.textContent = dark ? "Light mode" : "Dark mode"; btn.setAttribute("aria-pressed", String(dark)); }
  };
  apply(localStorage.getItem(THEME_KEY));
  btn?.addEventListener("click", () => {
    const next = btn.getAttribute("aria-pressed") === "true" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, next);
    apply(next);
  });
}

export function setupPaths(onChange) {
  const btns = [...document.querySelectorAll(".paths button")];
  const set = (path) => {
    btns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.path === path)));
    document.querySelectorAll(".path").forEach((el) => (el.hidden = el.dataset.path !== path));
    onChange?.(path);
  };
  btns.forEach((b) => b.addEventListener("click", () => {
    set(b.dataset.path);
    const u = new URL(location.href); u.searchParams.set("path", b.dataset.path); history.replaceState(null, "", u);
  }));
  const p = new URLSearchParams(location.search).get("path");
  set(p === "noquote" ? "noquote" : "quote");
}

function setupMenu() {
  const btn = document.getElementById("menu-btn");
  const nav = document.getElementById("main-nav");
  if (!btn || !nav) return;
  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? "Close" : "Menu";
    nav.classList.toggle("open", open);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) { btn.click(); btn.focus(); }
  });
}

export function init() {
  setupMenu();
  setupTheme();
  setupClear();
  renderSaved();
}
