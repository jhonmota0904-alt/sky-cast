const fontAwesomeIcons = {
    temperature: "fa-solid fa-temperature-high",
    cloud: "fa-solid fa-cloud",
    droplet: "fa-solid fa-droplet",
    wind: "fa-solid fa-wind"
};

const weatherImgUrl = 'https://openweathermap.org/payload/api/media/file/';

const weatherImg = {
    clearSky: `${weatherImgUrl}01d.png`,
    fewClouds: `${weatherImgUrl}02d.png`,
    scatteredClouds: `${weatherImgUrl}03d.png`,
    brokenClouds: `${weatherImgUrl}04d.png`,
    showerRain: `${weatherImgUrl}09d.png`,
    rain: `${weatherImgUrl}10d.png`,
    thunderStorm: `${weatherImgUrl}11d.png`,
    snow: `${weatherImgUrl}13d.png`,
    mist: `${weatherImgUrl}50d.png`,
};

const backgroundImg = {
    brokenClouds: [
        "src/img/brokenClouds/01.jpg",
        "src/img/brokenClouds/02.jpg",
        "src/img/brokenClouds/03.jpg",
        "src/img/brokenClouds/04.jpg",
        "src/img/brokenClouds/05.jpg",
        "src/img/brokenClouds/06.jpg",
        "src/img/brokenClouds/07.jpg"
    ],
    clearSky: [
        "src/img/clearSky/01.jpg",
        "src/img/clearSky/02.jpg",
        "src/img/clearSky/03.jpg",
        "src/img/clearSky/04.jpg",
        "src/img/clearSky/05.jpg",
    ],
    clouds: [
        "src/img/clouds/01.jpg",
        "src/img/clouds/02.jpg",
        "src/img/clouds/03.jpg",
        "src/img/clouds/04.jpg",
        "src/img/clouds/05.jpg",
        "src/img/clouds/06.jpg",
        "src/img/clouds/07.jpg"
    ],
    mist:[
        "src/img/mist/01.jpg",
        "src/img/mist/02.jpg",
        "src/img/mist/03.jpg",
        "src/img/mist/04.jpg",
        "src/img/mist/05.jpg",
        "src/img/mist/06.jpg"
    ],
    rain:[
        "src/img/rain/01.jpg",
        "src/img/rain/02.jpg",
        "src/img/rain/03.jpg",
        "src/img/rain/04.jpg",
        "src/img/rain/05.jpg",
        "src/img/rain/06.jpg"
    ],
    snow:[
        "src/img/snow/01.jpg",
        "src/img/snow/02.jpg",
        "src/img/snow/03.jpg",
        "src/img/snow/04.jpg",
        "src/img/snow/05.jpg",
        "src/img/snow/06.jpg"
    ],
    thunderstorm:[
        "src/img/thunderstorm/01.jpg",
        "src/img/thunderstorm/02.jpg",
        "src/img/thunderstorm/03.jpg",
        "src/img/thunderstorm/04.jpg",
        "src/img/thunderstorm/05.jpg",
        "src/img/thunderstorm/06.jpg",
        "src/img/thunderstorm/07.jpg"
    ]
}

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

    return weatherData;
}
