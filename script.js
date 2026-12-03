const url =
  "https://api.open-meteo.com/v1/forecast?latitude=29.95653&longitude=-90.07507" +
  "&current=temperature_2m,wind_speed_10m" +
  "&temperature_unit=fahrenheit" +
  "&wind_speed_unit=mph" +
  "&timezone=auto";
const button = document.getElementById("check-btn");
const weatherArea = document.getElementById("weather");

async function getWeather() {
  weatherArea.textContent = "";
  const response = await fetch(url);
  const data = await response.json();
  console.log(data);

  const temp = document.createElement("p");
  temp.className = "fs-4";
  temp.textContent =
    "Temperature: " +
    data.current.temperature_2m +
    " " +
    data.current_units.temperature_2m;
  weatherArea.appendChild(temp);

  const wind = document.createElement("p");
  wind.className = "fs-4";
  wind.textContent =
    "Wind: " +
    data.current.wind_speed_10m +
    " " +
    data.current_units.wind_speed_10m;
  weatherArea.appendChild(wind);

  const time = document.createElement("p");
  time.className = "fs-4";
  time.textContent = "Time: " + data.current.time.replace("T", " ");
  weatherArea.appendChild(time);
}
button.addEventListener("click", getWeather);
