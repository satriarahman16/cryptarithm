// script.js — Cryptarithm generator + checker (lengkap)

let currentPuzzle = {}; // { num1, num2, result, word1, word2, word3 }

/* ---------------- util ---------------- */
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomLetter() {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  return letters[Math.floor(Math.random() * letters.length)];
}

/*
  numberToWord(number, letterMap, usedLetters)
  - letterMap: object mapping digitChar -> letter (mis. {'5': 'M'})
  - usedLetters: Set berisi huruf yang sudah dipakai
  mengembalikan string huruf konsisten untuk setiap digit angka
*/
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

/* ---------------- generate puzzle ---------------- */
function generateCryptarithm() {
  const len1 = getRandomInt(2, 3); // panjang angka pertama (2 atau 3)
  const len2 = getRandomInt(2, 3);

  const min1 = Math.pow(10, len1 - 1);
  const max1 = Math.pow(10, len1) - 1;
  const min2 = Math.pow(10, len2 - 1);
  const max2 = Math.pow(10, len2) - 1;

  let num1, num2, result;
  // ulangi sampai result punya panjang yang masuk akal (bisa sama panjang max(len1,len2) atau +1)
  do {
    num1 = getRandomInt(min1, max1);
    num2 = getRandomInt(min2, max2);
    result = num1 + num2;
  } while (
    result.toString().length !== Math.max(len1, len2) &&
    result.toString().length !== Math.max(len1, len2) + 1
  );

  // buat pemetaan digit -> huruf konsisten
  const letterMap = {};
  const usedLetters = new Set();

  const word1 = numberToWord(num1, letterMap, usedLetters);
  const word2 = numberToWord(num2, letterMap, usedLetters);
  const word3 = numberToWord(result, letterMap, usedLetters);

  // tampilkan rapi, diratakan kanan
  const maxLen = Math.max(word1.length, word2.length, word3.length);
  const pad = (word, len) => " ".repeat(len - word.length) + word;
  const display = `${pad(word1, maxLen)}\n+${pad(word2, maxLen - 1)}\n${"-".repeat(maxLen)}\n${pad(word3, maxLen)}`;

  const puzzleEl = document.getElementById("puzzle");
  if (puzzleEl) puzzleEl.textContent = display;

  currentPuzzle = { num1, num2, result, word1, word2, word3 };

  resetInputs(); // kosongkan input
}

/* ---------------- check answer ---------------- */
function checkAnswer() {
  const val1 = document.getElementById("input1").value.trim();
  const val2 = document.getElementById("input2").value.trim();
  const val3 = document.getElementById("input3").value.trim();
  const resultEl = document.getElementById("result");

  // validasi dasar
  if (!val1 || !val2 || !val3) {
    resultEl.textContent = "⚠️ Mohon isi semua kolom dengan angka!";
    return;
  }
  if (isNaN(val1) || isNaN(val2) || isNaN(val3)) {
    resultEl.textContent = "⚠️ Mohon isi hanya dengan angka!";
    return;
  }

  // no leading zero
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

  // cek penjumlahan dan panjang digit dulu
  const isMathCorrect = input1 + input2 === input3;
  const lengthMatch =
    val1.length === word1.length &&
    val2.length === word2.length &&
    val3.length === word3.length;

  if (!isMathCorrect || !lengthMatch) {
    resultEl.textContent = `❌ Jawaban salah. Contoh salah satu jawaban benar: ${num1} + ${num2} = ${result}`;
    return;
  }

  // cek konsistensi pemetaan huruf -> digit dan injektifitas digit -> huruf
  const letterToDigit = {}; // e.g. { 'M': '7' }
  const digitToLetter = {}; // e.g. { '7': 'M' }

  function mapWord(word, valueStr) {
    for (let i = 0; i < word.length; i++) {
      const L = word[i];
      const D = valueStr[i]; // karakter digit
      // jika letter sudah punya mapping, harus sama
      if (letterToDigit[L] !== undefined) {
        if (letterToDigit[L] !== D) {
          return `Huruf '${L}' harus selalu bernilai '${letterToDigit[L]}', tapi ditemukan '${D}'`;
        }
      } else {
        // belum ada mapping, pastikan digit belum dipakai huruf lain
        if (digitToLetter[D] !== undefined && digitToLetter[D] !== L) {
          return `Digit '${D}' sudah dipetakan untuk huruf '${digitToLetter[D]}', tidak bisa untuk '${L}'`;
        }
        letterToDigit[L] = D;
        digitToLetter[D] = L;
      }
    }
    return null;
  }

  // jalankan mapping untuk ketiga kata
  let err = mapWord(word1, val1) || mapWord(word2, val2) || mapWord(word3, val3);
  if (err) {
    resultEl.textContent = `❌ Jawaban tidak konsisten: ${err}`;
    return;
  }

  // cek bahwa huruf terdepan tidak bernilai '0'
  const leadingLetters = [word1[0], word2[0], word3[0]];
  for (const L of leadingLetters) {
    if (letterToDigit[L] === "0") {
      resultEl.textContent = "❌ Tidak boleh ada huruf depan yang bernilai 0!";
      return;
    }
  }

  // semua lolos
  resultEl.textContent = "✅ Jawaban benar!";
}

/* ---------------- helper UI ---------------- */
function resetInputs() {
  const i1 = document.getElementById("input1");
  const i2 = document.getElementById("input2");
  const i3 = document.getElementById("input3");
  const res = document.getElementById("result");
  if (i1) i1.value = "";
  if (i2) i2.value = "";
  if (i3) i3.value = "";
  if (res) res.textContent = "";
}

/* ---------------- inisialisasi event ---------------- */
function init() {
  const btnCheck = document.getElementById("btnCheck");
  const btnReset = document.getElementById("btnReset");
  const btnNext = document.getElementById("btnNext");

  if (btnCheck) btnCheck.addEventListener("click", checkAnswer);
  if (btnReset) btnReset.addEventListener("click", resetInputs);
  if (btnNext) btnNext.addEventListener("click", generateCryptarithm);

  // generate puzzle awal
  generateCryptarithm();
}

document.addEventListener("DOMContentLoaded", init);
