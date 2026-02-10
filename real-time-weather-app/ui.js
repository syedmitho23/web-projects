function updateWeatherDisplay(weatherData) {
    const weatherContainer = document.getElementById('weather-container');
    weatherContainer.innerHTML = '';

    if (weatherData && weatherData.length > 0) {
        weatherData.forEach(data => {
            const weatherCard = createWeatherCard(data);
            weatherContainer.appendChild(weatherCard);
        });
    } else {
        showError('No weather data available.');
    }
}

function showError(message) {
    const errorContainer = document.getElementById('error-container');
    errorContainer.textContent = message;
    errorContainer.style.display = 'block';
}

export { updateWeatherDisplay, showError };