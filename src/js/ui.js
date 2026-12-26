// Body
const body = document.body;

// Info box 
const infoBox = document.querySelector('.weather-info');

// City name
const cityName = document.querySelector('.city');
const country = document.querySelector('.country');
const flag = document.querySelector('.flag');

// Current temperature and daily info
const tempMin = document.querySelector('.temp.min');
const tempCurrent = document.querySelector('.temp.current');
const tempMax = document.querySelector('.temp.max');

// Min / Max div
const minMax = document.querySelector('.min-max');

// Sky condition
const sky = document.querySelector('.sky');
const skyDescription = document.querySelector('.sky-description');

// Humidity and wind velocity
const humidity = document.querySelector('.humid');
const windSpeed = document.querySelector('.wind');



function iconSpan(icon) {
    const i = document.createElement('i');
    i.className = icon;
    return i;
}

function skyImg(weatherId) {
    const img = document.createElement('img');
    img.classList.add('sky-img');
    let type = weatherImg.clearSky; // As default

    if (weatherId === 800) {type = weatherImg.clearSky}
    else if (weatherId === 801) {type = weatherImg.fewClouds}
    else if (weatherId === 802) {type = weatherImg.scatteredClouds}
    else if ([803, 804].includes(weatherId)) {type = weatherImg.brokenClouds}
    else if ([701, 711, 721, 731, 741, 751, 761, 762, 771, 781].includes(weatherId)) {type = weatherImg.mist}
    else if ([511, 600, 601, 602, 611, 612, 613, 615, 616, 620, 621, 622].includes(weatherId)) {type = weatherImg.snow}
    else if ([500, 501, 502, 503, 504].includes(weatherId)) {type = weatherImg.rain}
    else if ([300, 301, 302, 310, 311, 312, 313, 314, 321, 520, 521, 522, 531].includes(weatherId)) {type = weatherImg.showerRain}
    else if ([200, 201, 202, 210, 211, 212, 221, 230, 231, 232].includes(weatherId)) { type = weatherImg.thunderStorm}

    img.src = type;
    return img; 
}

function infoSpan(info) {
    const span =  document.createElement('span');
    span.textContent = info;
    return span;
}

function imgList(weatherId) {
    if (weatherId === 800) {return backgroundImg.clearSky}
    else if ([801, 802].includes(weatherId)) {return backgroundImg.clouds}
    else if ([803, 804].includes(weatherId)) {return backgroundImg.brokenClouds}
    else if ([701, 711, 721, 731, 741, 751, 761, 762, 771, 781].includes(weatherId)) {return backgroundImg.mist}
    else if ([511, 600, 601, 602, 611, 612, 613, 615, 616, 620, 621, 622].includes(weatherId)) {return backgroundImg.snow}
    else if ([500, 501, 502, 503, 504, 300, 301, 302, 310, 311, 312, 313, 314, 321, 520, 521, 522, 531].includes(weatherId)) {return backgroundImg.rain}
    else if ([200, 201, 202, 210, 211, 212, 221, 230, 231, 232].includes(weatherId)) { return backgroundImg.thunderstorm}
    else {return backgroundImg.default}
}

function randomBackground(weatherID) {
    const iList = imgList(weatherID);
    let randint = Math.floor(Math.random() * iList.length);

    return iList[randint];
}

// Get the flag image from Country Flags 
function createFlagImg(country) {
    const img = document.createElement('img');
    img.classList.add('flag-img');
    img.src = `https://flagsapi.com/${country}/flat/64.png`;
    img.alt = `Flag from ${country}`
    return img;
}

// Loading state
const searchButton = document.getElementById('search-button');
function setLoading(bool) {
    searchButton.disabled = bool;
    if (bool) {
        searchButton.classList.add('disabled');
    } else {
        searchButton.classList.remove('disabled');
    }
}

function strFormatter(name) {
    return name.trim()
}

const weatherImgUrl = 'https://openweathermap.org/payload/api/media/file/';

const fontAwesomeIcons = {
    temperature: "fa-solid fa-temperature-high",
    cloud: "fa-solid fa-cloud",
    droplet: "fa-solid fa-droplet",
    wind: "fa-solid fa-wind"
};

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
        "../img/brokenClouds/01.jpg",
        "../img/brokenClouds/02.jpg",
        "../img/brokenClouds/03.jpg",
        "../img/brokenClouds/04.jpg",
        "../img/brokenClouds/05.jpg",
        "../img/brokenClouds/06.jpg",
        "../img/brokenClouds/07.jpg"
    ],
    clearSky: [
        "../img/clearSky/01.jpg",
        "../img/clearSky/02.jpg",
        "../img/clearSky/03.jpg",
        "../img/clearSky/04.jpg",
        "../img/clearSky/05.jpg",
    ],
    clouds: [
        "../img/clouds/01.jpg",
        "../img/clouds/02.jpg",
        "../img/clouds/03.jpg",
        "../img/clouds/04.jpg",
        "../img/clouds/05.jpg",
        "../img/clouds/06.jpg",
        "../img/clouds/07.jpg"
    ],
    mist:[
        "../img/mist/01.jpg",
        "../img/mist/02.jpg",
        "../img/mist/03.jpg",
        "../img/mist/04.jpg",
        "../img/mist/05.jpg",
        "../img/mist/06.jpg"
    ],
    rain:[
        "../img/rain/01.jpg",
        "../img/rain/02.jpg",
        "../img/rain/03.jpg",
        "../img/rain/04.jpg",
        "../img/rain/05.jpg",
        "../img/rain/06.jpg"
    ],
    snow:[
        "../img/snow/01.jpg",
        "../img/snow/02.jpg",
        "../img/snow/03.jpg",
        "../img/snow/04.jpg",
        "../img/snow/05.jpg",
        "../img/snow/06.jpg"
    ],
    thunderstorm:[
        "../img/thunderstorm/01.jpg",
        "../img/thunderstorm/02.jpg",
        "../img/thunderstorm/03.jpg",
        "../img/thunderstorm/04.jpg",
        "../img/thunderstorm/05.jpg",
        "../img/thunderstorm/06.jpg",
        "../img/thunderstorm/07.jpg"
    ],
    default: [
        "../img/default/01.jpg"
    ]
}

function render(weatherInfo) {
    // Name
    cityName.replaceChildren(
        infoSpan(weatherInfo.city)
    );
     
    // Country 
    try {
        const regionsNames = new Intl.DisplayNames([document.documentElement.lang], {type: 'region'});
        country.replaceChildren(
            infoSpan(regionsNames.of(weatherInfo.country))
        );
    } catch (error) {
        console.error("Error do Intl: ", error);
        country.replaceChildren(
            infoSpan(weatherInfo.country)
        );
    }

    // Flag
    flag.replaceChildren(
        createFlagImg(weatherInfo.country)
    );

    // Current
    tempCurrent.replaceChildren(
        iconSpan(fontAwesomeIcons.temperature), 
        infoSpan(`${Math.round(weatherInfo.temp)}°C`)
    );
     // Min
    tempMin.replaceChildren(
        infoSpan('Min: '),
        infoSpan(`${Math.round(weatherInfo.min)}°C`)
    );

    // Max
    tempMax.replaceChildren(
        infoSpan('Max: '),
        infoSpan(`${Math.round(weatherInfo.max)}°C`)
    );
    // Sky
    sky.replaceChildren(
        skyImg(weatherInfo.weatherId), 
        infoSpan(weatherInfo.sky)
    ); 
    skyDescription.replaceChildren(
        infoSpan(weatherInfo.skyDescription)
    );

    // Humidity
    humidity.replaceChildren(
        iconSpan(fontAwesomeIcons.droplet), 
        infoSpan(`${Math.round(weatherInfo.humidity)}%`)
    );

    // Wind
    windSpeed.replaceChildren(
        iconSpan(fontAwesomeIcons.wind), 
        infoSpan(`${weatherInfo.wind} m/s`)
    );

    // Background color
    body.style.setProperty('--weather-bg', `url("${randomBackground(weatherInfo.weatherId)}")`);

    // Displays the infoBox
    infoBox.classList.remove('hidden');

    // hides min/max temperatures if they are equals 
    if (weatherInfo.min === weatherInfo.max) {
        minMax.classList.add('hidden');
    } else {
        minMax.classList.remove('hidden');
    }
}

async function searchWeather(event) {
       event.preventDefault();

    try {
        setLoading(true);
        const userInput = strFormatter(document.getElementById('user-input').value);

        if (!userInput) {
            showToast('Type a city', "invalid");
            return;
        }

        const weatherInfo = await currentWeather(userInput);

        if (weatherInfo.response_status !== 200) {
            showToast(weatherInfo.error || 'Error while searching for climate', "error");
            return;
        }

        render(weatherInfo.data);
    } catch {
        showToast('Unexpected error. Try again', 'error');
    } finally {
        setLoading(false);
    }
}

document.getElementById('research').addEventListener("submit", searchWeather);



