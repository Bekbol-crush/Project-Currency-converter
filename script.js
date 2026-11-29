const amount = document.getElementById("amount");
const from = document.getElementById("from");
const to = document.getElementById("to");
const result = document.getElementById("result");
const rateText = document.getElementById("rate");
const statusText = document.getElementById("status");
const convertButton = document.getElementById("convert");

async function convertCurrency() {
  const sum = Number(amount.value);

  if (sum <= 0) {
    statusText.textContent = "Введи сумму больше нуля.";
    return;
  }

  convertButton.disabled = true;
  statusText.textContent = "Получаем курс валют...";

  try {
    const url = `https://api.frankfurter.dev/v2/rate/${from.value}/${to.value}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Курс не найден");
    }

    const data = await response.json();
    result.textContent = `${(sum * data.rate).toFixed(2)} ${to.value}`;
    rateText.textContent = `1 ${from.value} = ${data.rate} ${to.value}`;
    statusText.textContent = `Дата курса: ${data.date}`;
  } catch (error) {
    statusText.textContent = "Не удалось получить курс. Проверь интернет и выбранные валюты.";
  } finally {
    convertButton.disabled = false;
  }
}

convertButton.addEventListener("click", convertCurrency);

document.getElementById("swap").addEventListener("click", () => {
  const oldFrom = from.value;
  from.value = to.value;
  to.value = oldFrom;
  convertCurrency();
});

convertCurrency();
