// Version B: one page. Summary at the top with links down to each section.
import { init, serviceOptionsHTML, recallHTML, getService, quoteHTML, rangesHTML, questionsHTML, urgentHTML, quoteTotal, money, saveCheck, confirmationHTML } from "./fixwise.js";

init();
const $ = (id) => document.getElementById(id);
$("services").insertAdjacentHTML("beforeend", serviceOptionsHTML());
$("recall").innerHTML = recallHTML();

const picked = () => document.querySelector('input[name="service"]:checked')?.value;

document.addEventListener("change", (e) => {
  if (e.target.name !== "service") return;
  const s = getService(e.target.value);
  $("err").textContent = "";
  $("confirmation").innerHTML = "";
  $("urgent").innerHTML = urgentHTML(s);
  $("summary").innerHTML = `<div><dt>Quote total</dt><dd>${money(quoteTotal(s))}</dd></div>
    <div><dt>Lines on the quote</dt><dd>${s.lines.length}</dd></div>
    <div><dt>Questions to ask</dt><dd>${s.questions.length + 2}</dd></div>`;
  $("top-summary").hidden = false;
  $("quote").innerHTML = quoteHTML(s);
  $("ranges").innerHTML = rangesHTML(s);
  $("questions").innerHTML = questionsHTML(s);
});

$("save").addEventListener("click", () => {
  const id = picked();
  if (!id) { $("err").textContent = "Pick a service first."; return; }
  const asked = [...document.querySelectorAll('input[name="asked"]:checked')].map((i) => i.value);
  const check = saveCheck(id, asked);
  $("confirmation").innerHTML = confirmationHTML(check);
  $("done").focus();
  $("done").scrollIntoView({ block: "start" });
});
