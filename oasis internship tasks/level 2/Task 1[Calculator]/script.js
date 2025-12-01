const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const buttons = document.querySelectorAll(".btn");

let expression = "";
let lastAnswer = 0;

function updateDisplay() {
  expressionEl.textContent = expression || "0";
}

function calculate() {
  if (!expression) return;
  try {
    // Replace % with /100 for percentage handling
    const safeExpr = expression.replace(/%/g, "/100");
    const value = Function(`"use strict"; return (${safeExpr})`)(); // safer than eval
    lastAnswer = value;
    resultEl.textContent = value;
  } catch (e) {
    resultEl.textContent = "Error";
  }
}

buttons.forEach(btn => {
  const action = btn.dataset.action;
  const text = btn.textContent.trim();

  btn.addEventListener("click", () => {
    switch (action) {
      case "append":
        expression += text;
        updateDisplay();
        break;

      case "clear":
        expression = "";
        resultEl.textContent = "0";
        updateDisplay();
        break;

      case "del":
        expression = expression.slice(0, -1);
        updateDisplay();
        break;

      case "ans":
        expression += lastAnswer.toString();
        updateDisplay();
        break;

      case "percent":
        expression += "%";
        updateDisplay();
        break;

      case "sqrt":
        expression += "Math.sqrt(";
        updateDisplay();
        break;

      case "change-sign":
        if (!expression) break;
        // wrap whole expression in -( )
        expression = `-(${expression})`;
        updateDisplay();
        break;

      case "calculate":
        calculate();
        break;
    }
  });
});
