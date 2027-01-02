const cityInput = document.getElementById("cityInput");
const searchButton = document.getElementById("searchButton");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

const message = document.getElementById("message");

async function getWeather(city) {
    try {
        // search for the city
        const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`)

        const geoData = await geoResponse.json();
        console.log(geoData);

        // check if eist
        if (!geoData.results || geoData.results.length === 0) {
            message.textContent = "City not found. Please try again.";
            return;
        }

        const { latitude, longitude } = geoData.results[0];

        // request weather data
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`
        );

        const weatherData = await weatherResponse.json();
        const currentWeather = weatherData.current;

// Display city
cityName.textContent = geoData.results[0].name;

// Display temperature
temperature.textContent = `${currentWeather.temperature_2m}°C`;

// Display humidity
humidity.textContent = `${currentWeather.relative_humidity_2m}%`;

description.textContent = getWeatherDescription(
    currentWeather.weather_code
);

// Display wind speed
wind.textContent = `${currentWeather.wind_speed_10m} km/h`;
    } catch (error) {
        console.error("Error fetching weather data:", error);
        message.textContent = "An error occurred while fetching weather data. Please try again later.";
    }
}


function getWeatherDescription(code) {
    if (code === 0) {
        return "Clear sky";
    } else if (code === 1) {
        return "Mainly clear";
    } else if (code === 2) {
        return "Partly cloudy";
    } else if (code === 3) {
        return "Overcast";
    } else if (code === 45 || code === 48) {
        return "Foggy";
    } else if ([51, 53, 55].includes(code)) {
        return "Drizzle";
    } else if ([61, 63, 65].includes(code)) {
        return "Rain";
    } else if ([71, 73, 75].includes(code)) {
        return "Snow";
    } else if ([80, 81, 82].includes(code)) {
        return "Rain showers";
    } else if ([95, 96, 99].includes(code)) {
        return "Thunderstorm";
    }

    return "Unknown weather condition";
}


searchButton.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city === "") {
        message.textContent = "Please enter a city name.";
        return
    } else {
        getWeather(city);
        cityInput.value = "";
    }
})

cityInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchButton.click();
    }
});