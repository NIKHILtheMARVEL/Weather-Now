async function getWeather() {
  const cityInput = document.getElementById("cityInput");
  let city = cityInput.value.trim();
  if (city.length === 0) {
    document.getElementById("result").innerHTML = "⚠️ Please enter a city name.";
    return;
  }
  const apiKey = "27d2e003ffc9d577d4e01c0cfe58a637";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      document.getElementById("result").innerHTML = "⚠️ City not found!";
      return;
    }
    const data = await response.json();
    const weatherInfo = `
      🌡️ Temp: ${data.main.temp} °C <br>
      ☁️ Condition: ${data.weather.description} <br>
      💧 Humidity: ${data.main.humidity}%
    `;
    document.getElementById("result").innerHTML = weatherInfo;
  } catch (error) {
    document.getElementById("result").innerHTML = "⚠️ Error fetching data.";
  }
}
