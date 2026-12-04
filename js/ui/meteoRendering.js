import { fetchForecast, fetchGeocoding } from "../services/fetchApiMeteo.js";

const weatherCity = document.querySelector("#weather-city");
const weatherCityError = document.querySelector("#weather-city-error");
const weatherTemperature = document.querySelector("#weather-temperature");
const weatherWind = document.querySelector("#weather-wind");
const weatherRain = document.querySelector("#weather-rain");
const weatherForm = document.querySelector("#weather-form");
const irrigationAdvice = document.querySelector("#irrigation-advice");

function initMeteo() {
    weatherForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const city = weatherCity.value.trim();
        weatherCityError.textContent = "";
        weatherCityError.classList.add("hidden");
        weatherCity.removeAttribute("aria-invalid");

        if (city === "") {
            weatherCityError.textContent = "Veuillez saisir une ville.";
            weatherCityError.classList.remove("hidden");
            weatherCity.setAttribute("aria-invalid", "true");
            return;
        }

        try {
            const coordinates = await fetchGeocoding(city);

            if (coordinates === null) {
                weatherCityError.textContent = "Ville introuvable. Vérifiez son orthographe.";
                weatherCityError.classList.remove("hidden");
                weatherCity.setAttribute("aria-invalid", "true");
                return;
            }

            const [latitude, longitude] = coordinates;
            const [temperature, precipitation, windSpeed] = await fetchForecast(latitude, longitude);

            weatherTemperature.textContent = `${temperature} °C`;
            weatherWind.textContent = `${windSpeed} km/h`;
            weatherRain.textContent = `${precipitation} mm`;

            if (temperature > 25) {
                irrigationAdvice.textContent = "Utilisez du paillage pour garder l'humidité et la fraîcheur du sol.";
            } else if (temperature < 6) {
                irrigationAdvice.textContent = "Protégez les plantes du gel : rentrez les pots ou couvrez les plantes pendant la nuit.";
            } else {
                irrigationAdvice.textContent = "Adaptez le choix des plantes aux températures de votre région.";
            }
        } catch (error) {
            weatherCityError.textContent = "Impossible de récupérer la météo. Vérifiez votre connexion puis réessayez.";
            weatherCityError.classList.remove("hidden");
            console.error(error);
        }
    });
}

export { initMeteo };
