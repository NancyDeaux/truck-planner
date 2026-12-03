// Get Elements
const citySelect = document.getElementById("city");
const daysBox = document.getElementById("days");
const forecastBtn = document.getElementById("forecast-btn");
const status = document.getElementById("status");
const results = document.getElementById("results");

// Async function to fetch the forecast
async function getForecast() {
  const url = `https://api.open-meteo.com/v1/forecast?${citySelect.value}&daily=temperature_2m_max,precipitation_probability_max&temperature_unit=fahrenheit&timezone=auto&forecast_days=${daysBox.value}`;

console.log(url);


    // Fetch the forecast data from the API
    const response = await fetch(url);

    // Unpack the JSON data
    const data = await response.json();

    // Log the data to the console for debugging
    console.log(data);

}

forecastBtn.addEventListener('click', getForecast);

    // Loop through the forecast data and display it
    for (let i = 0; i < data.daily.time.length; i++) {
        const row = document.createElement('li');
        row.className = "list-group-item";
        row.textContent = `Date: ${data.daily.time[i]} High Temp: ${data.daily.temperature_2m_max[i]}°F Precipitation Probability: ${data.daily.precipitation_probability_max[i]}%`;
        results.appendChild(row);
    }