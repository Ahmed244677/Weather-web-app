const apiKey = "b96b7fd84cc9a6231f268d79f322856d";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";


const SearchBox = document.querySelector(".search input");
const SearchBtn = document.querySelector(".search button");


async function showWeather(city) {

    const get_weather = await fetch(apiUrl + city + `&appid=${apiKey}`);
    const data = await get_weather.json();



    console.log(data);

    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".city-name").innerHTML = data.name;
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";



}

SearchBtn.addEventListener("click", () => {
    showWeather(SearchBox.value);
})


