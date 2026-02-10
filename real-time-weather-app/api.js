const API_KEY = 'YOUR_API_KEY'; // Replace with your actual API key
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export const fetchWeatherData = async (city) => {
    try {
        const response = await fetch(`${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        return handleApiResponse(data);
    } catch (error) {
        console.error('Error fetching weather data:', error);
        throw error;
    }
};

export const handleApiResponse = (data) => {
    if (data.cod !== 200) {
        throw new Error(data.message);
    }
    return {
        temperature: data.main.temp,
        description: data.weather[0].description,
        city: data.name,
        country: data.sys.country,
    };
};