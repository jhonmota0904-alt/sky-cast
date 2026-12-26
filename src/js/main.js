
async function currentWeather(city) {
    city = city.trim();
    if (!city) {
        return {
            response_status: 400,
            error: "Type a city",
            data: []
        }
    }

    const coords = await coordinatesAPI(city);
    if (coords.response_status !== 200) {
        return coords;
    }

    let weatherData = await weatherAPI(coords.data.lat, coords.data.lon);
    if (weatherData.response_status !== 200) {
        return weatherData;
    }
    
    weatherData.data = {
        city: coords.data.name,
        country: coords.data.country,
        temp: weatherData.data.main.temp,
        min: weatherData.data.main.temp_min,
        max:weatherData.data.main.temp_max,
        sky: weatherData.data.weather[0].main,
        skyDescription: weatherData.data.weather[0].description,
        weatherId: weatherData.data.weather[0].id,
        wind: weatherData.data.wind.speed,
        humidity: weatherData.data.main.humidity
    }

    return weatherData;
}
