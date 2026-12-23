const fontAwesomeIcons = {
    temperature: "fa-solid fa-temperature-high",
    cloud: "fa-solid fa-cloud",
    droplet: "fa-solid fa-droplet",
    wind: "fa-solid fa-wind"
};

const baseUrl = 'https://openweathermap.org/payload/api/media/file/';

const weatherImg = {
    clearSky: `${baseUrl}01d.png`,
    fewClouds: `${baseUrl}02d.png`,
    scatteredClouds: `${baseUrl}03d.png`,
    brokenClouds: `${baseUrl}04d.png`,
    showerRain: `${baseUrl}09d.png`,
    rain: `${baseUrl}10d.png`,
    thunderStorm: `${baseUrl}11d.png`,
    snow: `${baseUrl}13d.png`,
    mist: `${baseUrl}50d.png`,
};

function strFormatter(name) {
    return name.trim()
}

function skyIcon(sky) {
    switch (sky) {
        case 'cloud': 
            return
    }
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
    console.log(weatherData);

    return weatherData;
}
