// Version B: one page. Summary at the top with links down to each section.
// Two ways in: "I have a quote" and "No quote yet".
import { init, setupPaths, setupPicker, recallHTML, getService, getSymptom, quoteHTML, rangesHTML, questionsHTML, urgentHTML, quoteTotal, money, saveCheck, confirmationHTML,
  symptomChipsHTML, safetyHTML, wireSafety, causesHTML, tellHTML, noQuoteQuestionsHTML, saveNoQuote, noQuoteConfirmationHTML } from "./fixwise.js";

init();
const $ = (id) => document.getElementById(id);

// ---------- I have a quote ----------
setupPicker($("picker"));
$("recall").innerHTML = recallHTML();
const picked = () => document.querySelector('input[name="service"]:checked')?.value;

document.addEventListener("change", (e) => {
  if (e.target.name === "service") {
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
  }
  if (e.target.name === "symptom") showSymptom(e.target.value);
});

$("save").addEventListener("click", () => {
  const id = picked();
  if (!id) { $("err").textContent = "Pick a service first."; return; }
  const asked = [...document.querySelectorAll('input[name="asked"]:checked')].map((i) => i.value);
  $("confirmation").innerHTML = confirmationHTML(saveCheck(id, asked));
  $("done").focus();
  $("done").scrollIntoView({ block: "start" });
});

// ---------- No quote yet ----------
$("symptoms").innerHTML = symptomChipsHTML();
$("nq").innerHTML = noQuoteQuestionsHTML();
wireSafety($("safety"));
const symptom = () => document.querySelector('input[name="symptom"]:checked')?.value;

function showSymptom(id) {
  const y = getSymptom(id);
  $("nerr").textContent = "";
  $("nconfirmation").innerHTML = "";
  $("safety").innerHTML = safetyHTML(y);
  $("causes").innerHTML = causesHTML(y);
  $("tell").innerHTML = tellHTML(y);
  $("nq-body").hidden = false;
}

$("nsave").addEventListener("click", () => {
  if (!symptom()) { $("nerr").textContent = "Pick what you noticed first."; return; }
  const asked = [...document.querySelectorAll('input[name="nq-asked"]:checked')].map((i) => i.value);
  const yes = document.querySelector('input[name="safety"]:checked')?.value === "yes";
  $("nconfirmation").innerHTML = noQuoteConfirmationHTML(saveNoQuote(symptom(), yes, asked));
  $("done").focus();
  $("done").scrollIntoView({ block: "start" });
});

setupPaths();
const sym = new URLSearchParams(location.search).get("symptom");
if (sym && getSymptom(sym)) {
  document.querySelector(`input[name="symptom"][value="${sym}"]`).checked = true;
  showSymptom(sym);
}
