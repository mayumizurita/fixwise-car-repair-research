// Version A: step by step. One decision per screen; Back keeps answers.
// Two ways in: "I have a quote" (5 steps) and "No quote yet" (4 steps).
import { init, setupPaths, setupPicker, recallHTML, getService, getSymptom, quoteHTML, rangesHTML, questionsHTML, urgentHTML, saveCheck, confirmationHTML,
  symptomChipsHTML, safetyHTML, wireSafety, causesHTML, tellHTML, noQuoteQuestionsHTML, saveNoQuote, noQuoteConfirmationHTML } from "./fixwise.js";

init();
const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);

// ---------- I have a quote ----------
setupPicker($("picker"));
$("recall").innerHTML = recallHTML();
const TOTAL = 5;
let step = 1;
let shown = null;
const picked = () => document.querySelector('input[name="service"]:checked')?.value;

function render(serviceId) {
  if (serviceId === shown) return;
  const s = getService(serviceId);
  $("quote").innerHTML = quoteHTML(s);
  $("ranges").innerHTML = rangesHTML(s);
  $("questions").innerHTML = questionsHTML(s);
  $("urgent").innerHTML = urgentHTML(s);
  $("urgent").hidden = false;
  shown = serviceId;
}

function go(n) {
  step = n;
  document.querySelectorAll(".step").forEach((el) => (el.hidden = true));
  const el = n === "done" ? $("step-done") : $(`step-${n}`);
  el.hidden = false;
  $("progress").textContent = n === "done" ? "Done: check saved" : `Step ${n} of ${TOTAL}`;
  $("bar").style.width = `${((n === "done" ? TOTAL : n) / TOTAL) * 100}%`;
  (el.querySelector("h2[tabindex], .done") || el).focus();
}

document.addEventListener("change", (e) => {
  if (e.target.name === "service") { $("err-1").textContent = ""; render(e.target.value); }
});
document.querySelectorAll("[data-next]").forEach((b) => b.addEventListener("click", () => {
  if (step === 1 && !picked()) { $("err-1").textContent = "Pick a service first."; return; }
  go(step + 1);
}));
document.querySelectorAll("[data-back]").forEach((b) => b.addEventListener("click", () => go(step - 1)));
$("save").addEventListener("click", () => {
  const id = picked();
  if (!id) { $("err-5").textContent = "Pick a service first."; return; }
  const asked = [...document.querySelectorAll('input[name="asked"]:checked')].map((i) => i.value);
  $("confirmation").innerHTML = confirmationHTML(saveCheck(id, asked));
  go("done");
});
$("again").addEventListener("click", () => {
  document.querySelectorAll('input[name="service"]').forEach((i) => (i.checked = false));
  shown = null;
  $("urgent").hidden = true;
  go(1);
});

// ---------- No quote yet ----------
const NTOTAL = 4;
let nstep = 1;
let nshown = null;
$("symptoms").innerHTML = symptomChipsHTML();
$("nq").innerHTML = noQuoteQuestionsHTML();
wireSafety($("safety"));
const symptom = () => document.querySelector('input[name="symptom"]:checked')?.value;
const safetyAnswer = () => document.querySelector('input[name="safety"]:checked')?.value;

function nrender(id) {
  if (id === nshown) return;
  const y = getSymptom(id);
  $("safety").innerHTML = safetyHTML(y);
  $("causes").innerHTML = causesHTML(y);
  $("tell").innerHTML = tellHTML(y);
  nshown = id;
}
function ngo(n) {
  nstep = n;
  document.querySelectorAll(".nstep").forEach((el) => (el.hidden = true));
  const el = n === "done" ? $("n-step-done") : $(`n-step-${n}`);
  el.hidden = false;
  $("nprogress").textContent = n === "done" ? "Done: checklist saved" : `Step ${n} of ${NTOTAL}`;
  $("nbar").style.width = `${((n === "done" ? NTOTAL : n) / NTOTAL) * 100}%`;
  (el.querySelector("h2[tabindex], .done") || el).focus();
}
document.addEventListener("change", (e) => {
  if (e.target.name === "symptom") { $("nerr-1").textContent = ""; nrender(e.target.value); }
  if (e.target.name === "safety") $("nerr-2").textContent = "";
});
document.querySelectorAll("[data-nnext]").forEach((b) => b.addEventListener("click", () => {
  if (nstep === 1 && !symptom()) { $("nerr-1").textContent = "Pick what you noticed first."; return; }
  if (nstep === 2 && !safetyAnswer()) { $("nerr-2").textContent = "Answer yes or no first."; return; }
  ngo(nstep + 1);
}));
document.querySelectorAll("[data-nback]").forEach((b) => b.addEventListener("click", () => ngo(nstep - 1)));
$("nsave").addEventListener("click", () => {
  const asked = [...document.querySelectorAll('input[name="nq-asked"]:checked')].map((i) => i.value);
  $("nconfirmation").innerHTML = noQuoteConfirmationHTML(saveNoQuote(symptom(), safetyAnswer() === "yes", asked));
  ngo("done");
});
$("nagain").addEventListener("click", () => {
  document.querySelectorAll('input[name="symptom"], input[name="nq-asked"]').forEach((i) => (i.checked = false));
  nshown = null;
  ngo(1);
});
document.querySelector("[data-goquote]").addEventListener("click", () => document.querySelector('.paths button[data-path="quote"]').click());

// start where the homepage link points
setupPaths();
const sym = params.get("symptom");
if (sym && getSymptom(sym)) {
  const r = document.querySelector(`input[name="symptom"][value="${sym}"]`);
  r.checked = true; nrender(sym);
}
