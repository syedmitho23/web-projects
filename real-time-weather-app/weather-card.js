function createWeatherCard(weatherData) {
    const card = document.createElement('div');
    card.className = 'weather-card';

    const cityName = document.createElement('h2');
    cityName.textContent = weatherData.city;

    const temperature = document.createElement('p');
    temperature.textContent = `Temperature: ${weatherData.temperature} °C`;

    const description = document.createElement('p');
    description.textContent = `Description: ${weatherData.description}`;

    const humidity = document.createElement('p');
    humidity.textContent = `Humidity: ${weatherData.humidity}%`;

    card.appendChild(cityName);
    card.appendChild(temperature);
    card.appendChild(description);
    card.appendChild(humidity);

    return card;
}

export { createWeatherCard };