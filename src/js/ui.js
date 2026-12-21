// City name
const cityName = document.querySelector('.city');

// Current temperature and daily info
const tempMin = document.querySelector('.temp.min');
const tempCurrent = document.querySelector('.temp.current');
const tempFeelsLike = document.querySelector('.temp.feels-like');
const tempMax = document.querySelector('.temp.max');

// Sky condition
const sky = document.querySelector('.sky');
const skyDescription = document.querySelector('.sky-description');

// Humidity and wind velocity
const humidity = document.querySelector('.humid');
const windSpeed = document.querySelector('.wind');

function iconSpan (icon) {
    const i = document.createElement('i');
    i.className = icon;
    return i;
}

function infoSpan (info) {
    const span =  document.createElement('span');
    span.textContent = info;
    return span;
}

async function render(weatherInfo) {
    cityName.replaceChildren(
        infoSpan(weatherInfo.city)
    );
    tempMin.replaceChildren(
        iconSpan(fontAwesomeIcons.temperature), 
        infoSpan(`${Math.round(weatherInfo.min)}°C`)
    );
    tempCurrent.replaceChildren(
        iconSpan(fontAwesomeIcons.temperature), 
        infoSpan(`${Math.round(weatherInfo.temp)}°C`)
    );
    tempFeelsLike.replaceChildren(
        iconSpan(fontAwesomeIcons.temperature), 
        infoSpan(`${Math.round(weatherInfo.feelsLike)}°C`)
    );
    tempMax.replaceChildren(
        iconSpan(fontAwesomeIcons.temperature), 
        infoSpan(`${Math.round(weatherInfo.max)}°C`)
    );
    sky.replaceChildren(
        iconSpan(fontAwesomeIcons.cloud), 
        infoSpan(weatherInfo.sky)
    ); 
    skyDescription.replaceChildren(
        infoSpan(weatherInfo.skyDescription)
    );
    humidity.replaceChildren(
        iconSpan(fontAwesomeIcons.droplet), 
        infoSpan(`${Math.round(weatherInfo.humidity)}%`)
    );
    windSpeed.replaceChildren(
        iconSpan(fontAwesomeIcons.wind), 
        infoSpan(`${weatherInfo.wind} m/s`)
    );
}

async function searchWeather(event) {
    event.preventDefault();

    const userInput = document.getElementById('user-input').value;
    const weatherInfo = await currentWeather(userInput);

    render(weatherInfo.data);
}

document.getElementById('research').addEventListener("submit", searchWeather);



