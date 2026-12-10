const url =
  'https://api.open-meteo.com/v1/forecast' +
  '?latitude=14.6&longitude=121.0' +
  '&current=temperature_2m,relative_humidity_2m';

async function getWeather() {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Weather request failed with status ${res.status}.`);
    }

    const data = await res.json();
    const temperatureC = data.current.temperature_2m;
    const humidity = data.current.relative_humidity_2m;

    console.table([
      {
        Location: 'Manila',
        'Temperature (°C)': temperatureC,
        'Humidity (%)': humidity,
        'Temperature (°F)': (temperatureC * 9) / 5 + 32,
      },
    ]);
  } catch (error) {
    console.error(
      'Could not fetch current weather. Check your internet connection and try again.',
      error instanceof Error ? error.message : error,
    );
  }
}

await getWeather();
