import https from 'https';
import readline from 'readline';
import chalk from 'chalk';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});


const apiKey = 'ftIXzP2Q8HHAXsSb9UslLw==SatBRMLDosLJJCtd';

rl.question('Enter city name: ', (city) => {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

  https.get(url, (res) => {
    let data = '';

    res.on('data', (chunk) => {
      data += chunk;
    });

    res.on('end', () => {
      try {
        const weather = JSON.parse(data);

        if (weather.cod !== 200) {
          console.log(chalk.red(`Error: ${weather.message}`));
        } else {
          console.log(chalk.blueBright.bold(`\nWeather in ${weather.name}, ${weather.sys.country}:`));
          console.log(`Temperature: ${chalk.yellow(weather.main.temp)}°C`);
          console.log(`Feels like: ${chalk.yellow(weather.main.feels_like)}°C`);
          console.log(`Weather: ${chalk.green(weather.weather[0].description)}`);
          console.log(`Humidity: ${chalk.cyan(weather.main.humidity)}%`);
          console.log(`Wind speed: ${chalk.magenta(weather.wind.speed)} m/s`);
        }
      } catch (err) {
        console.log(chalk.red('Error parsing weather data:'), err.message);
      }
      rl.close();
    });
  }).on('error', (err) => {
    console.log(chalk.red('Error fetching weather data:'), err.message);
    rl.close();
  });
});
