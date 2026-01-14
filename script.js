const API_KEY = '87ca83ef07a54add88c0550e';

document.getElementById('convert').addEventListener('click', async () => {
  const from = document.getElementById('from').value;
  const amount = parseFloat(document.getElementById('amount').value);
  const resultDiv = document.getElementById('result');

  // Validate inputs
  if (!from) {
    resultDiv.textContent = 'Please select a currency.';
    return;
  }
  if (isNaN(amount) || amount <= 0) {
    resultDiv.textContent = 'Please enter a valid amount.';
    return;
  }

  try {
    // Fetch conversion rates from ExchangeRate API
    const response = await fetch(`https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${from}`);
    const data = await response.json();

    if (data.result !== "success") {
      resultDiv.textContent = 'Failed to fetch conversion rates. Try again.';
      return;
    }

    const to = 'PHP'; // Always convert to PHP
    const rate = data.conversion_rates[to];

    if (!rate) {
      resultDiv.textContent = 'Conversion rate not available for this currency.';
      return;
    }

    const convertedAmount = (amount * rate).toFixed(2);
    resultDiv.textContent = `${amount} ${from} = ${convertedAmount} ${to} (Rate: ${rate})`;

  } catch (error) {
    resultDiv.textContent = 'Failed to fetch conversion rates. Check your internet connection.';
    console.error(error);
  }
});
