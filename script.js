// Get Elements
const citySelect = document.getElementById("city");
const daysBox = document.getElementById("days");
const forecastBtn = document.getElementById("forecast-btn");
const statusMessage = document.getElementById("status");
const results = document.getElementById("results");

// Async function to fetch the forecast
async function getForecast() {
    try {
  const url = `https://api.open-meteo.com/v1/forecast?${citySelect.value}&daily=temperature_2m_max,precipitation_probability_max&temperature_unit=fahrenheit&timezone=auto&forecast_days=${daysBox.value}`;
    console.log(url);

    // Clear old results and update status
    results.textContent = "";
    statusMessage.textContent = "Loading forecast...";

    // Fetch the data from the API
    const response = await fetch(url);
    
    // Handle non-OK responses
    if(!response.ok) {
        statusMessage.textContent = `Couldn't get forecast (${response.status}). Try days 1 to 16`;
        return;
    }

    // Unpack the JSON data
    const data = await response.json();

    // Log the data to the console for debugging
    console.log(data);

    // Clear the status message
    statusMessage.textContent = "";

    // Loop through the forecast data and display it
    for (let i = 0; i < data.daily.time.length; i++) {
        const row = document.createElement('li');
        row.className = "list-group-item";
        row.textContent = `${data.daily.time[i]}: high ${data.daily.temperature_2m_max[i]}°F, ${data.daily.precipitation_probability_max[i]}% chance of rain`;
        results.appendChild(row);
    }
} catch (error) {
    console.error("Error fetching forecast:", error);
    statusMessage.textContent = "Can't reach the weather server. Check your internet and try again.";
}
}
// Attach event listener to the forecast button
forecastBtn.addEventListener("click", () => {
    console.log("Forecast button clicked");
    getForecast();
});
