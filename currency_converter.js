import https from 'https';
import readline from 'readline';
import chalk from 'chalk';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const apiKey = 'fca_live_Ahm2HC5f1LPdihwIOmPualG7uHptoZfQvvMBCPEg';
const url = `https://api.freecurrencyapi.com/v1/latest?apikey=${apiKey}&base_currency=USD`;

const convertCurrency = (amount, rate) => {
  return (amount * rate).toFixed(2);
};

https.get(url, (response) => {
  let data = '';

  response.on('data', (chunk) => {
    data += chunk;
  });

  response.on('end', () => {
    try {
      const jsonData = JSON.parse(data);
      const rates = jsonData.data; // FreeCurrencyAPI uses "data" instead of "conversion_rates"

      rl.question('Enter the amount in USD: ', (amount) => {
        const amountNum = parseFloat(amount);
        if (isNaN(amountNum)) {
          console.log(chalk.red('Invalid amount.'));
          rl.close();
          return;
        }

        rl.question('Enter the target currency (e.g., INR, EUR): ', (currency) => {
          const rate = rates[currency.toUpperCase()];
          if (rate) {
            console.log(
              chalk.blueBright.bold(
                `${amountNum} USD is approximately ${convertCurrency(amountNum, rate)} ${currency.toUpperCase()}`
              )
            );
          } else {
            console.log(chalk.red('Invalid currency code.'));
          }
          rl.close();
        });
      });
    } catch (err) {
      console.log(chalk.red('Error parsing API response:'), err.message);
    }
  });
}).on('error', (err) => {
  console.log(`Error fetching exchange rates: ${err.message}`);
});
