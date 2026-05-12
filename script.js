const apiKey = "ee8ead555c559cc6d046e71afdb29497";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

const loading = document.getElementById("loading");

const locationBtn = document.getElementById("locationBtn");

const darkModeBtn = document.getElementById("darkModeBtn");

const suggestions = document.getElementById("suggestions");

function setWeatherIcon(weatherMain) {

  let iconUrl = "";

  switch(weatherMain) {

    case "Clear":
      iconUrl =
        "https://cdn-icons-png.flaticon.com/512/869/869869.png";
      break;

    case "Clouds":
      iconUrl =
        "https://cdn-icons-png.flaticon.com/512/414/414825.png";
      break;

    case "Rain":
      iconUrl =
        "https://cdn-icons-png.flaticon.com/512/1163/1163657.png";
      break;

    case "Snow":
      iconUrl =
        "https://cdn-icons-png.flaticon.com/512/642/642102.png";
      break;

    case "Thunderstorm":
      iconUrl =
        "https://cdn-icons-png.flaticon.com/512/1146/1146860.png";
      break;

    case "Mist":
    case "Fog":
      iconUrl =
        "https://cdn-icons-png.flaticon.com/512/4005/4005901.png";
      break;

    default:
      iconUrl =
        "https://cdn-icons-png.flaticon.com/512/1779/1779940.png";

  }

  weatherIcon.src = iconUrl;

}

async function getWeather(city) {

  try {

    loading.style.display = "block";

    const url =
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);

    const data = await response.json();

    loading.style.display = "none";

    if(data.cod != 200) {
      alert(data.message);
      return;
    }

    cityName.innerText = data.name;

    temperature.innerText =
      `${Math.round(data.main.temp)}°C`;

    const weatherText =
      data.weather[0].description;

    description.innerText =
      weatherText.charAt(0).toUpperCase() +
      weatherText.slice(1);

    humidity.innerText =
      `${data.main.humidity}%`;

    wind.innerText =
      `${data.wind.speed} km/h`;

    setWeatherIcon(data.weather[0].main);

  }

  catch(error) {

    console.log(error);

    loading.style.display = "none";

  }

}

async function getWeatherByLocation(lat, lon) {

  try {

    loading.style.display = "block";

    const url =
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);

    const data = await response.json();

    loading.style.display = "none";

    if(data.cod != 200) {
      alert(data.message);
      return;
    }

    cityName.innerText = data.name;

    temperature.innerText =
      `${Math.round(data.main.temp)}°C`;

    const weatherText =
      data.weather[0].description;

    description.innerText =
      weatherText.charAt(0).toUpperCase() +
      weatherText.slice(1);

    humidity.innerText =
      `${data.main.humidity}%`;

    wind.innerText =
      `${data.wind.speed} km/h`;

    setWeatherIcon(data.weather[0].main);

  }

  catch(error) {

    console.log(error);

    loading.style.display = "none";

  }

}

searchBtn.addEventListener("click", () => {

  if(cityInput.value !== "") {

    getWeather(cityInput.value);

  }

});

cityInput.addEventListener("keypress", (event) => {

  if(event.key === "Enter") {

    getWeather(cityInput.value);

  }

});

locationBtn.addEventListener("click", () => {

  navigator.geolocation.getCurrentPosition((position) => {

    const lat = position.coords.latitude;

    const lon = position.coords.longitude;

    getWeatherByLocation(lat, lon);

  });

});

darkModeBtn.addEventListener("click", () => {

  document.body.classList.toggle("dark");

});

cityInput.addEventListener("input", async () => {

  const value = cityInput.value.trim();

  suggestions.innerHTML = "";

  if(value.length < 2) return;

  try {

    const url =
      `https://api.openweathermap.org/geo/1.0/direct?q=${value}&limit=5&appid=${apiKey}`;

    const response = await fetch(url);

    const data = await response.json();

    data.forEach(city => {

      const div = document.createElement("div");

      div.classList.add("suggestion-item");

      div.innerText =
        `${city.name}, ${city.country}`;

      div.addEventListener("click", () => {

        cityInput.value = city.name;

        suggestions.innerHTML = "";

        getWeather(city.name);

      });

      suggestions.appendChild(div);

    });

  }

  catch(error) {

    console.log(error);

  }

});