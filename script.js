const apiKey = "b96b7fd84cc9a6231f268d79f322856d";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";


const SearchBox = document.querySelector(".search input");
const SearchBtn = document.querySelector(".search button");

const WeatherIcon = document.querySelector(".Weather-icon");


async function showWeather(city) {

    const get_weather = await fetch(apiUrl + city + `&appid=${apiKey}`);
    const data = await get_weather.json();



    console.log(data);

    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".city-name").innerHTML = data.name;
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    if (data.weather[0].main == "Clear") {
        WeatherIcon.src = "weather-app-img/images/clear.png"
    }
    else if (data.weather[0].main == "Clouds") {
        WeatherIcon.src = "weather-app-img/images/clouds.png"
    }
    else if (data.weather[0].main == "Drizzle") {
        WeatherIcon.src = "weather-app-img/images/drizzle.png"
    }
    else if (data.weather[0].main == "Mist") {
        WeatherIcon.src = "weather-app-img/images/mist.png"
    }
    else if (data.weather[0].main == "Rain") {
        WeatherIcon.src = "weather-app-img/images/rain.png"
    }
    else if (data.weather[0].main == "Snow") {
        WeatherIcon.src = "weather-app-img/images/snow.png"
    }
    else if (data.weather[0].main == "Wind") {
        WeatherIcon.src = "weather-app-img/images/wind.png"
    }


}

SearchBtn.addEventListener("click", () => {
    showWeather(SearchBox.value);
})


