const apiKey = "c75fe196369bc6699474f3689348d1d7";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.getElementById("search");
const searchBtn = document.getElementById("searchbtn");
const weatherIcon = document.getElementById("icon");

async function checkWeather(city) {
  const response = await fetch(`${apiUrl}${city}&appid=${apiKey}`);

  if (!response.ok) {
    alert("City not found!");
    return;
  }

  const data = await response.json();
  console.log(data);
  const date = new Date(data.dt * 1000);
  
   document.getElementById("dat").innerHTML = "Date: " + date.toLocaleDateString("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric"
});
  document.getElementById("d").innerHTML = "Day: " + date.toLocaleDateString("en-US", { weekday: "long" });
  document.getElementById("city").innerHTML = data.name;
  document.getElementById("temperature").innerHTML = Math.round(data.main.temp) + "°C";
  document.getElementById("weather-conditions").innerHTML = data.weather[0].main;
  document.getElementById("main-weather").innerHTML = data.weather[0].description;
  document.getElementById("pressure").innerHTML = "Pressure: " + data.main.pressure + " hPa";
  document.getElementById("humidity").innerHTML = "Humidity: " + data.main.humidity + "%";
  document.getElementById("wind").innerHTML = "Wind: " + data.wind.speed + " km/h";
  document.getElementById("direction").innerHTML = "Direction: " + data.wind.deg + "°"
  weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
}

searchBtn.addEventListener("click", () => {
  const city = searchBox.value.trim();
  if (city) {
    checkWeather(city);
  }
});

checkWeather("Banepa");