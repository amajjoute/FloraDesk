async function fetchGeocoding(city) {
    const request = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fr`);

    if (!request.ok) {
        throw new Error(`HTTP Error: ${request.status}`);
    }

    const response = await request.json();

    if (!response.results || response.results.length === 0) {
        return null;
    }

    return [response.results[0].latitude, response.results[0].longitude];
}

async function fetchForecast(latitude, longitude) {
    const request = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m`);

    if (!request.ok) {
        throw new Error(`HTTP Error: ${request.status}`);
    }

    const response = await request.json();

    return [response.current.temperature_2m, response.current.precipitation, response.current.wind_speed_10m];
}

export { fetchGeocoding, fetchForecast };
