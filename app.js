let savedWeather = localStorage.getItem("Weather") || ["karachi"]

let input = document.querySelector("#input-data");
let btn = document.querySelector("#btn");

let temp = document.querySelector("#temp");
let cityName = document.querySelector("#cityName");
let humidity = document.querySelector("#humidity");
let wind = document.querySelector("#wind");
let icon = document.querySelector("#weatherIcon");

let weatherImg = document.querySelector("#weatherImg");

input.focus();

async function render() {
  try {
    // let city = input.value.trim();
    let city = `Karachi`;

    if (city === "") {
      throw new Error("Enter city name");
    }

    // 1. Geocoding API
    let geoURL = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=5&appid=c1de77e22163306f5662d5a04650cd82
`;

    let geoRes = await fetch(geoURL);

    if (!geoRes.ok) {
      throw new Error("Geo API error");
    }

    let geoData = await geoRes.json();

    if (geoData.length === 0) {
      throw new Error("City not found");
    }

    let lat = geoData[0].lat;
    let lon = geoData[0].lon;

    // 2. Weather API
    let weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=c1de77e22163306f5662d5a04650cd82&units=metric`;
    let weatherRes = await fetch(weatherURL);

    if (!weatherRes.ok) {
      throw new Error("Weather API error");
    }

    let data = await weatherRes.json();

    console.log(data.name)

    let mainName = data.name

    localStorage.setItem("Weather", JSON.stringify(mainName))

    // 3. UI Update
    temp.innerText = `${Math.round(data.main.temp)}°c`;
    cityName.innerText = data.name;
    humidity.innerText = `${data.main.humidity}%`;
    wind.innerText = `${data.wind.speed} km/h`;

    // 4. Icon Change
    let iconId = data.weather[0].icon
    let iconUrl = `https://openweathermap.org/img/wn/${iconId}@2x.png`
    weatherImg.src = iconUrl

  } catch (err) {
    console.log(err.message);
  }
}

// Events
btn.addEventListener("click", render);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") render();
});



  // function weatherType(id) {
  //     if (id >= 200 && id < 300) return "ThunderStorm"
  //     if (id >= 300 && id < 400) return "Drizzle"
  //     if (id >= 500 && id < 600) return "Rain"
  //     if (id >= 600 && id < 700) return "Snow"
  //     if (id >= 700 && id < 800) return "Atmosphere"
  //     if (id === 800) return "Clear"
  //     if (id > 800) return "Clouds"
  // }

  // let weatherId = data.weather[0].id // Id of Weather API
  // let functionData = weatherType(weatherId)

  // let weatherSrc = {
  //     Thunderstorm: `imgs/thunderstorm.png`,
  //     Drizzle: `imgs/drizzle.png`,
  //     Rain: `imgs/rain.png`,
  //     Snow: `imgs/snow.png`,
  //     Atmosphere: `imgs/atmosphere.png`,
  //     Clear: `imgs/clear.png`,
  //     Clouds: `imgs/clouds.png`
  // }

  // let finalSrc = weatherSrc[functionData]
  // console.log(finalSrc)
  // if (weatherSrc[functionData] === true) {

  // }
  // weatherImg.src = finalSrc