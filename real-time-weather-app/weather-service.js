export const getWeather = async (location) => {
    const apiKey = 'YOUR_API_KEY'; // Replace with your actual API key
    const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}`);
    
    if (!response.ok) {
        throw new Error('Failed to fetch weather data');
    }
    
    const data = await response.json();
    return parseWeatherData(data);
};

export const parseWeatherData = (data) => {
    return {
        location: data.location.name,
        temperature: data.current.temp_c,
        condition: data.current.condition.text,
        icon: data.current.condition.icon,
    };
};