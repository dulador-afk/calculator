const form = document.querySelector("#investment-form");

const fields = {
  purchasePrice: document.querySelector("#purchasePrice"),
  monthlyRent: document.querySelector("#monthlyRent"),
  monthlyExpenses: document.querySelector("#monthlyExpenses"),
  equity: document.querySelector("#equity"),
  oneTimeCosts: document.querySelector("#oneTimeCosts"),
};

const outputs = {
  grossYield: document.querySelector("#grossYield"),
  netYield: document.querySelector("#netYield"),
  monthlyCashFlow: document.querySelector("#monthlyCashFlow"),
  annualProfit: document.querySelector("#annualProfit"),
};

const currencyFormatter = new Intl.NumberFormat("he-IL", {
  style: "currency",
  currency: "ILS",
  maximumFractionDigits: 0,
});

const percentFormatter = new Intl.NumberFormat("he-IL", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 2,
});

function readNumber(input) {
  return Number(input.value) || 0;
}

function calculate() {
  const purchasePrice = readNumber(fields.purchasePrice);
  const monthlyRent = readNumber(fields.monthlyRent);
  const monthlyExpenses = readNumber(fields.monthlyExpenses);
  const equity = readNumber(fields.equity);
  const oneTimeCosts = readNumber(fields.oneTimeCosts);

  const annualRent = monthlyRent * 12;
  const monthlyCashFlow = monthlyRent - monthlyExpenses;
  const annualProfit = monthlyCashFlow * 12 - oneTimeCosts;
  const grossYield =
    purchasePrice > 0 ? (annualRent / purchasePrice) * 100 : 0;

  const investedCapital = equity + oneTimeCosts;
  const netYieldBase = investedCapital > 0 ? investedCapital : purchasePrice;
  const netYield = netYieldBase > 0 ? (annualProfit / netYieldBase) * 100 : 0;

  outputs.grossYield.textContent = `${percentFormatter.format(grossYield)}%`;
  outputs.netYield.textContent = `${percentFormatter.format(netYield)}%`;
  outputs.monthlyCashFlow.textContent =
    currencyFormatter.format(monthlyCashFlow);
  outputs.annualProfit.textContent = currencyFormatter.format(annualProfit);

  updateState(monthlyCashFlow, annualProfit);
}

function updateState(monthlyCashFlow, annualProfit) {
  outputs.monthlyCashFlow.parentElement.dataset.state =
    monthlyCashFlow >= 0 ? "positive" : "negative";
  outputs.annualProfit.parentElement.dataset.state =
    annualProfit >= 0 ? "positive" : "negative";
}

form.addEventListener("input", calculate);

calculate();
