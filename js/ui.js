// ui.js
export function resetInputs() {
  const i1 = document.getElementById("input1");
  const i2 = document.getElementById("input2");
  const i3 = document.getElementById("input3");
  const res = document.getElementById("result");
  if (i1) i1.value = "";
  if (i2) i2.value = "";
  if (i3) i3.value = "";
  if (res) res.textContent = "";
}
