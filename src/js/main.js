function strFormatter(name) {
    return name.trim();
}

async function coordinates(city) {
    const coords = await coordinatesAPI(city);
    return coords;
}

async function currentWeather(city) {
    city = strFormatter(city);

    const coords = await coordinates(city);
    if (coords.response_status !== 200) {
        return coords;
    }

    let weatherData = await weatherAPI(coords.data.lat, coords.data.lon);
    if (weatherData.response_status !== 200) {
        console.log(coords);
        return weatherData;
    }
    
    weatherData.data = {
        city_name: coords.data.name,
        temp: weatherData.data.main.temp,
        feels_like: weatherData.data.main.feels_like,
        temp_min: weatherData.data.main.temp_min,
        temp_max:weatherData.data.main.temp_max,
        weather: weatherData.data.weather[0].main,
        description: weatherData.data.weather[0].description,
        wind: weatherData.data.wind.speed,
        humidity: weatherData.data.main.humidity
    }

    return weatherData;
}
