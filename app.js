const $ = (id) => document.getElementById(id);

$("year").textContent = new Date().getFullYear();

$("menuToggle").addEventListener("click", () => {
  $("sidebar").classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
    $("sidebar").classList.remove("open");
  });
});

$("calculateGcs").addEventListener("click", () => {
  const e = Number($("eye").value);
  const v = Number($("verbal").value);
  const m = Number($("motor").value);
  const score = e + v + m;
  const notTestable = [e, v, m].includes(0);
  const result = $("gcsResult");
  if (notTestable) {
    result.textContent = "At least one component is marked not testable. Document E, V and M separately; do not calculate a conventional total.";
    return;
  }
  const category = score <= 8 ? "Severe range" : score <= 12 ? "Moderate range" : "Mild range";
  result.innerHTML = "<strong>GCS " + score + "/15</strong> — " + category + "<br><small>E" + e + " · V" + v + " · M" + m + "</small>";
});

$("caseButton").addEventListener("click", () => {
  $("casePanel").hidden = !$("casePanel").hidden;
  $("caseButton").textContent = $("casePanel").hidden ? "Start sample case →" : "Hide sample case";
});

document.querySelectorAll(".case-options button").forEach((button) => {
  button.addEventListener("click", () => {
    const feedback = $("caseFeedback");
    if (button.dataset.answer === "right") {
      feedback.textContent = "Correct. Start with a structured primary survey and treat immediate life-threatening problems as they are identified.";
      feedback.style.color = "#087c70";
    } else {
      feedback.textContent = "Not the best first step. Prioritise a structured primary survey and immediate stabilisation before moving to investigations or a full history.";
      feedback.style.color = "#9a6730";
    }
  });
});