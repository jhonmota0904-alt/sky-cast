const openweather_api = (typeof API_CONFIG !== 'undefined' && API_CONFIG.OPEN_WEATHER_KEY) || '';

// Get the latitude and longitude with OpenWeather's GEOCODING API
async function coordinatesAPI(city) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
        const params = new URLSearchParams({
            q: city,
            appid: openweather_api
        });
        const url = `https://api.openweathermap.org/geo/1.0/direct?${params}`;
        const response = await fetch(url, {signal: controller.signal});

        if (!response.ok) {
            let error = `HTTP ${response.status}`;
            try {
                const body = await response.json();
                error = body?.message || body?.error || error;
            } catch {}

            return {
                response_status: response.status,
                error: error,
                data: []
            }
        }

        const locations = await response.json();
        const location = locations[0];

        if (!location) {
            return {
                response_status: 404,
                error: `No coordinates found.`,
                data: []
            }
        }

        return {
            response_status: response.status,
            error: null,
            data: location
        };

    } catch (error) {
        return {
            response_status: 500,
            error: error.message || String(error),
            data: []
        }
    }   finally {
        clearTimeout(timer);
    }  
}

// Get the weather information with OpenWeather's CURRENT WEATHER API
async function weatherAPI(lat, lon) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
        const params = new URLSearchParams({
            lat: lat,
            lon: lon,
            units: "metric",
            appid: openweather_api
        });
        const url = `https://api.openweathermap.org/data/2.5/weather?${params}`;
        const response = await fetch(url, {signal: controller.signal});

        if (!response.ok) {
            let error = `HTTP ${response.status}`;
            try {
                const body = await response.json();
                error = body?.message || body?.error || error;
            } catch {}

            return {
                response_status: response.status,
                error: error,
                data: []
            }
        }

        const data = await response.json();
        if (!data || !data.main || !data.weather || data.weather.length === 0) {
            return {
                response_status: 404,
                error: "No weather information found",
                data: []
            }
        }

        return {
            response_status: response.status,
            error: null,
            data: data
        };

    } catch (error) {
        return {
            response_status: 500,
            error: error.message || String(error),
            data: []
        }
    }   finally {
        clearTimeout(timer);
    }
}


