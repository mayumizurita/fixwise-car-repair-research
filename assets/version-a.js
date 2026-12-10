// Version A: step by step. One decision per screen; Back keeps answers.
import { init, serviceOptionsHTML, recallHTML, getService, quoteHTML, rangesHTML, questionsHTML, urgentHTML, saveCheck, confirmationHTML } from "./fixwise.js";

init();
document.getElementById("services").insertAdjacentHTML("beforeend", serviceOptionsHTML());
document.getElementById("recall").innerHTML = recallHTML();
const TOTAL = 5;
let step = 1;
let shown = null; // service currently rendered in steps 3-5

const picked = () => document.querySelector('input[name="service"]:checked')?.value;
const $ = (id) => document.getElementById(id);

function render(serviceId) {
  if (serviceId === shown) return; // keep ticked questions when going back and forth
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
  const num = n === "done" ? TOTAL : n;
  $("progress").textContent = n === "done" ? "Done: check saved" : `Step ${n} of ${TOTAL}`;
  $("bar").style.width = `${(num / TOTAL) * 100}%`;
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
  const check = saveCheck(id, asked);
  $("confirmation").innerHTML = confirmationHTML(check);
  go("done");
});

$("again").addEventListener("click", () => {
  document.querySelectorAll('input[name="service"]').forEach((i) => (i.checked = false));
  shown = null;
  $("urgent").hidden = true;
  go(1);
});
