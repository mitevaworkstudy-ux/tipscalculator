const billInput = document.getElementById("bill");
const customTipInput = document.getElementById("custom-tip");
const peopleInput = document.getElementById("people");
const tipButtons = document.querySelectorAll(".tip-btn");

const tipAmountEl = document.getElementById("tip-amount");
const totalAmountEl = document.getElementById("total-amount");
const perPersonEl = document.getElementById("per-person");

let selectedTipPercent = 10;

function formatMoney(amount) {
  return `₽${amount.toFixed(2)}`;
}

function calculate() {
  const bill = parseFloat(billInput.value) || 0;
  const people = Math.max(1, parseInt(peopleInput.value, 10) || 1);

  const customTip = parseFloat(customTipInput.value);
  const tipPercent =
    !isNaN(customTip) && customTipInput.value !== ""
      ? customTip
      : selectedTipPercent;

  const tip = bill * (tipPercent / 100);
  const total = bill + tip;
  const perPerson = total / people;

  tipAmountEl.textContent = formatMoney(tip);
  totalAmountEl.textContent = formatMoney(total);
  perPersonEl.textContent = formatMoney(perPerson);
}

function setActiveTipButton(percent) {
  selectedTipPercent = percent;
  tipButtons.forEach((btn) => {
    btn.classList.toggle("tip-btn--active", Number(btn.dataset.tip) === percent);
  });
}

tipButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    customTipInput.value = "";
    setActiveTipButton(Number(btn.dataset.tip));
    calculate();
  });
});

customTipInput.addEventListener("input", () => {
  tipButtons.forEach((btn) => btn.classList.remove("tip-btn--active"));
  calculate();
});

[billInput, peopleInput].forEach((input) => {
  input.addEventListener("input", calculate);
});

calculate();
