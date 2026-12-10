// FixWise shared code: sample quotes, rendering helpers, saving and the Saved checks sidebar.
// Used by both Version A (step by step) and Version B (one page), so only the layout differs.

const KEY = "fixwise:checks";
const THEME_KEY = "fixwise:theme";

const SOURCE = {
  publisher: "RepairPal",
  url: "https://repairpal.com/estimator",
  business: "RepairPal earns money from a network of certified shops that agree to honor its ranges.",
  checked: "checked Dec 9, 2026",
};

const FTC_QUESTIONS = [
  { id: "approval", text: "Will you call me for approval before doing any work that goes over this estimate?", why: "FTC Auto Repair Basics" },
  { id: "written", text: "Can I get this estimate in writing, with the parts and labor listed?", why: "FTC Auto Repair Basics" },
];

export const SERVICES = [
  {
    id: "front-brakes",
    name: "Front brakes",
    blurb: "Pads, rotors and a fluid flush",
    lines: [
      { name: "Front brake pads", parts: 150, labor: 110, urgency: "now",
        why: "Pads are what stop the car. Fix now if you hear grinding or the shop measured them below the minimum. Ask to see the measurement." },
      { name: "Front rotors (2)", parts: 240, labor: 160, urgency: "soon",
        why: "Rotors are the discs the pads squeeze. Worn rotors can often be resurfaced instead of replaced. Ask which one they need." },
      { name: "Brake fluid flush", parts: 30, labor: 90, urgency: "wait",
        why: "Fresh fluid keeps brakes working well, but it is usually done on a schedule. Check your owner's manual for the interval." },
    ],
    ranges: [
      { label: "Brake pad replacement", low: 335, high: 394, source: "https://repairpal.com/estimator/brake-pad-replacement-cost" },
      { label: "Brake rotor replacement", low: 574, high: 698, source: "https://repairpal.com/estimator" },
    ],
    questions: [
      { id: "pad-measure", text: "Can you show me the pad measurement or the worn pads?" },
      { id: "resurface", text: "Can the rotors be resurfaced instead of replaced?" },
    ],
  },
  {
    id: "battery",
    name: "Battery",
    blurb: "New 12-volt battery and terminal cleaning",
    lines: [
      { name: "12-volt battery replacement", parts: 395, labor: 80, urgency: "soon",
        why: "A weak battery can leave you stuck, but it rarely fails without warning. Ask for the battery test result before you pay." },
      { name: "Battery terminal cleaning", parts: 5, labor: 35, urgency: "wait",
        why: "Cleaning off corrosion helps the car start. It is quick and cheap to do yourself with a wire brush." },
    ],
    ranges: [
      { label: "12-volt battery replacement", low: 456, high: 493, source: "https://repairpal.com/estimator" },
    ],
    questions: [
      { id: "battery-test", text: "Can you show me the battery test result?" },
      { id: "battery-warranty", text: "How long is the warranty on the new battery?" },
    ],
  },
  {
    id: "oil-change",
    name: "Oil change",
    blurb: "Oil and filter, plus a cabin air filter",
    lines: [
      { name: "Engine oil and filter change", parts: 105, labor: 65, urgency: "soon",
        why: "Old oil wears the engine faster. Do it soon if you are at or past the mileage in your owner's manual." },
      { name: "Cabin air filter", parts: 45, labor: 40, urgency: "wait",
        why: "This filter cleans the air you breathe inside the car. It does not affect safety, so it can wait." },
    ],
    ranges: [
      { label: "Engine oil and filter change", low: 160, high: 188, source: "https://repairpal.com/estimator" },
      { label: "Cabin air filter replacement", low: 91, high: 114, source: "https://repairpal.com/estimator" },
    ],
    questions: [
      { id: "oil-type", text: "Which oil type does my car need, and is that what you are using?" },
      { id: "cabin-today", text: "Does the cabin air filter need to be done today?" },
    ],
  },
];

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
    <label class="svc"><input type="radio" name="${name}" value="${s.id}">
      <b>${esc(s.name)} (${money(quoteTotal(s))})</b><span>${esc(s.blurb)}</span></label>`).join("");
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

// ---------- saving ----------
export function loadChecks() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(data) ? data.filter((c) => c && getService(c.service)) : [];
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

export function saveCheck(serviceId, askedQuestions) {
  const s = getService(serviceId);
  const date = new Date();
  const check = { reference: makeReference(date), service: s.id, quoteTotal: quoteTotal(s), date: date.toISOString(), askedQuestions };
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
    list.innerHTML = `<li class="empty">No saved checks yet. Save a quote check and it shows up here, even after a reload.</li>`;
    return;
  }
  list.innerHTML = checks.map((c) => {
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

export function init() {
  setupTheme();
  setupClear();
  renderSaved();
}
