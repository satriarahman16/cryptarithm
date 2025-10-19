// puzzle.js
import { getRandomInt, randomLetter } from "./utils.js";
import { resetInputs } from "./ui.js";

export let currentPuzzle = {};

function numberToWord(number, letterMap, usedLetters) {
  return number
    .toString()
    .split('')
    .map(d => {
      if (letterMap[d]) return letterMap[d];
      let newLetter;
      do {
        newLetter = randomLetter();
      } while (usedLetters.has(newLetter));
      letterMap[d] = newLetter;
      usedLetters.add(newLetter);
      return newLetter;
    })
    .join('');
}

export function generateCryptarithm() {
  const len1 = getRandomInt(2, 3);
  const len2 = getRandomInt(2, 3);

  const min1 = Math.pow(10, len1 - 1);
  const max1 = Math.pow(10, len1) - 1;
  const min2 = Math.pow(10, len2 - 1);
  const max2 = Math.pow(10, len2) - 1;

  let num1, num2, result;

  do {
    num1 = getRandomInt(min1, max1);
    num2 = getRandomInt(min2, max2);
    result = num1 + num2;
  } while (
    result.toString().length !== Math.max(len1, len2) &&
    result.toString().length !== Math.max(len1, len2) + 1
  );

  const letterMap = {};
  const usedLetters = new Set();

  const word1 = numberToWord(num1, letterMap, usedLetters);
  const word2 = numberToWord(num2, letterMap, usedLetters);
  const word3 = numberToWord(result, letterMap, usedLetters);

  const maxLen = Math.max(word1.length, word2.length, word3.length);
  const pad = (word, len) => " ".repeat(len - word.length) + word;

  const display =
`${pad(word1, maxLen)}
+${pad(word2, maxLen - 1)}
${"-".repeat(maxLen)}
${pad(word3, maxLen)}`;

  const puzzleEl = document.getElementById("puzzle");
  if (puzzleEl) puzzleEl.textContent = display;

  currentPuzzle = { num1, num2, result, word1, word2, word3 };
  resetInputs();
}
