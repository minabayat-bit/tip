const billEl = document.getElementById("bill-amount");
const tipEl = document.getElementById("tip");
const btnEl = document.getElementById("calculate-btn");
const totalEl = document.getElementById("total");

btnEl.addEventListener("click", () => {
  const sum = Number(billEl.value) + Number(tipEl.value);
  totalEl.innerText = sum;
});
