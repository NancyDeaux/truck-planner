// Get Elements
const citySelect = document.getElementById('city');
const daysBox = document.getElementById('days');
const forecastBtn = document.getElementById('forecast-btn');

// Async function to fetch the forecast
async function getForecast() {
  const url = `https://api.open-meteo.com/v1/forecast?${citySelect.value}&daily=temperature_2m_max,precipitation_probability_max&temperature_unit=fahrenheit&timezone=auto&forecast_days=${daysBox.value}`;

console.log(url);

try {
    const response = await fetch(url);
    const data = await response.json();

    console.log(data);
} catch (error) {
    console.error('Error fetching the forecast:', error);
}
}

forecastBtn.addEventListener(`click`, getForecast);