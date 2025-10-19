// main.js
import { generateCryptarithm } from "./puzzle.js";
import { checkAnswer } from "./check.js";
import { resetInputs } from "./ui.js";

function init() {
  document.getElementById("btnCheck").addEventListener("click", checkAnswer);
  document.getElementById("btnReset").addEventListener("click", resetInputs);
  document.getElementById("btnNext").addEventListener("click", generateCryptarithm);
  generateCryptarithm();
}

document.addEventListener("DOMContentLoaded", init);
