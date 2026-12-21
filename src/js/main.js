const fontAwesomeIcons = {
    temperature: "fa-solid fa-temperature-high",
    cloud: "fa-solid fa-cloud",
    droplet: "fa-solid fa-droplet",
    wind: "fa-solid fa-wind"
}

function strFormatter(name) {
    return name.trim()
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
        city: coords.data.name,
        temp: weatherData.data.main.temp,
        feelsLike: weatherData.data.main.feels_like,
        min: weatherData.data.main.temp_min,
        max:weatherData.data.main.temp_max,
        sky: weatherData.data.weather[0].main,
        skyDescription: weatherData.data.weather[0].description,
        wind: weatherData.data.wind.speed,
        humidity: weatherData.data.main.humidity
    }

    return weatherData;
}
