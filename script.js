// Get Elements
const citySelect = document.getElementById('city');
const daysBox = document.getElementById('days');
const forecastBtn = document.getElementById('forecast-btn');

// Async function to fetch the forecast
async function getForecast() {
  const url = `https://api.open-meteo.com/v1/forecast?${citySelect.value}&daily=temperature_2m_max,precipitation_probability_max&temperature_unit=fahrenheit&timezone=auto&forecast_days=${daysBox.value}`;

console.log(url);

try {
    // Fetch the forecast data from the API
    const response = await fetch(url);

    // Unpack the JSON data
    const data = await response.json();

    // Log the data to the console for debugging
    console.log(data);

    // Loop through the forecast data and display it
    for (let i = 0; i <data.daily.time.length; i++) {
        // Create a new list item
        const listItem = document.createElement('li');
        listItem.className = "list-group-item";
        item.textContent = `${data.daily.time[i]}: high ${data.daily.temperature_2m_max[i]}°F, ${data.daily.precipitation_probability_max[i]}% chance of rain`;
    
        // Append the list item to the results list
        resultsList.appendChild(listItem);
    }
} catch (error) {
    console.error('Error fetching the forecast:', error);
}
}
// Attach event listener to the button
forecastBtn.addEventListener(`click`, getForecast);