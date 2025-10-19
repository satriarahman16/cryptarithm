// check.js
import { currentPuzzle } from "./puzzle.js";

export function checkAnswer() {
  const val1 = document.getElementById("input1").value.trim();
  const val2 = document.getElementById("input2").value.trim();
  const val3 = document.getElementById("input3").value.trim();
  const resultEl = document.getElementById("result");

  if (!val1 || !val2 || !val3) {
    resultEl.textContent = "⚠️ Mohon isi semua kolom dengan angka!";
    return;
  }

  if (isNaN(val1) || isNaN(val2) || isNaN(val3)) {
    resultEl.textContent = "⚠️ Mohon isi hanya dengan angka!";
    return;
  }

  const hasLeadingZero =
    (val1.length > 1 && val1.startsWith("0")) ||
    (val2.length > 1 && val2.startsWith("0")) ||
    (val3.length > 1 && val3.startsWith("0"));

  if (hasLeadingZero) {
    resultEl.textContent = "❌ Tidak boleh ada angka dengan nol di depan!";
    return;
  }

  const input1 = parseInt(val1, 10);
  const input2 = parseInt(val2, 10);
  const input3 = parseInt(val3, 10);

  const { num1, num2, result, word1, word2, word3 } = currentPuzzle;
  const isMathCorrect = input1 + input2 === input3;
  const lengthMatch =
    val1.length === word1.length &&
    val2.length === word2.length &&
    val3.length === word3.length;

  if (!isMathCorrect || !lengthMatch) {
    resultEl.textContent = `❌ Jawaban salah. Contoh jawaban benar: ${num1} + ${num2} = ${result}`;
    return;
  }

  const letterToDigit = {};
  const digitToLetter = {};

  function mapWord(word, valueStr) {
    for (let i = 0; i < word.length; i++) {
      const L = word[i];
      const D = valueStr[i];
      if (letterToDigit[L] !== undefined) {
        if (letterToDigit[L] !== D) {
          return `Huruf '${L}' harus selalu '${letterToDigit[L]}', tapi ditemukan '${D}'`;
        }
      } else {
        if (digitToLetter[D] !== undefined && digitToLetter[D] !== L) {
          return `Digit '${D}' sudah untuk '${digitToLetter[D]}', tidak bisa untuk '${L}'`;
        }
        letterToDigit[L] = D;
        digitToLetter[D] = L;
      }
    }
    return null;
  }

  let err = mapWord(word1, val1) || mapWord(word2, val2) || mapWord(word3, val3);
  if (err) {
    resultEl.textContent = `❌ Jawaban tidak konsisten: ${err}`;
    return;
  }

  const leadingLetters = [word1[0], word2[0], word3[0]];
  for (const L of leadingLetters) {
    if (letterToDigit[L] === "0") {
      resultEl.textContent = "❌ Huruf depan tidak boleh bernilai 0!";
      return;
    }
  }

  resultEl.textContent = "✅ Jawaban benar!";
}
