const API_KEY = "bd5e378503939ddaee76f12ad7a97608";

const cityInput =
    document.getElementById("cityInput");

const searchBtn =
    document.getElementById("searchBtn");

const weatherCard =
    document.getElementById("weatherCard");

document.getElementById("date").textContent =
new Date().toLocaleDateString(
    "en-US",
    {
        weekday:"long",
        year:"numeric",
        month:"long",
        day:"numeric"
    }
);

async function getWeather(city){

    try{

        weatherCard.innerHTML =
            "<p>Loading weather...</p>";

        const response =
            await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
            );

        const data =
            await response.json();

        if(!response.ok){

            throw new Error(
                data.message ||
                "Unable to fetch weather data"
            );
        }

        displayWeather(data);

    }
    catch(error){

        weatherCard.innerHTML = `
            <div class="error">
                <h3>Error</h3>
                <p>${error.message}</p>
            </div>
        `;

        console.error(error);
    }
}

function displayWeather(data){

    const city =
        data.name;

    const country =
        data.sys.country;

    const temp =
        Math.round(data.main.temp);

    const feelsLike =
        Math.round(
            data.main.feels_like
        );

    const humidity =
        data.main.humidity;

    const wind =
        data.wind.speed;

    const pressure =
        data.main.pressure;

    const description =
        data.weather[0].description;

    const weatherMain =
        data.weather[0].main;

    const icon =
        data.weather[0].icon;

    updateBackground(weatherMain);

    weatherCard.innerHTML = `
        <h2 class="city">
            ${city}, ${country}
        </h2>

        <img
            class="weather-icon"
            src="https://openweathermap.org/img/wn/${icon}@4x.png"
            alt="${description}"
        >

        <div class="temp">
            ${temp}°C
        </div>

        <p class="description">
            ${description}
        </p>

        <div class="stats">

            <div class="stat">
                <h3>${humidity}%</h3>
                <p>Humidity</p>
            </div>

            <div class="stat">
                <h3>${wind}</h3>
                <p>Wind m/s</p>
            </div>

            <div class="stat">
                <h3>${feelsLike}°</h3>
                <p>Feels Like</p>
            </div>

            <div class="stat">
                <h3>${pressure}</h3>
                <p>Pressure</p>
            </div>

            <div class="stat">
                <h3>${temp}°</h3>
                <p>Temperature</p>
            </div>

            <div class="stat">
                <h3>${country}</h3>
                <p>Country</p>
            </div>

        </div>
    `;
}

function updateBackground(weather){

    document.body.className = "";

    switch(weather.toLowerCase()){

        case "clear":
            document.body.classList.add(
                "sunny"
            );
            break;

        case "clouds":
            document.body.classList.add(
                "cloudy"
            );
            break;

        case "rain":

        case "drizzle":
            document.body.classList.add(
                "rainy"
            );
            break;

        case "thunderstorm":
            document.body.classList.add(
                "storm"
            );
            break;

        case "snow":
            document.body.classList.add(
                "snow"
            );
            break;
    }
}

function searchWeather(){

    const city =
        cityInput.value.trim();

    if(!city){

        weatherCard.innerHTML =
        "<p>Please enter a city name.</p>";

        return;
    }

    getWeather(city);
}

searchBtn.addEventListener(
    "click",
    searchWeather
);

cityInput.addEventListener(
    "keydown",
    e => {

        if(e.key === "Enter"){

            e.preventDefault();

            searchWeather();
        }
    }
);