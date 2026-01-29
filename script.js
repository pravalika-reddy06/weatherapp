const apiKey = "9df46723f8a9f42e1bf4d80c3eb540f6";

function getWeather() {
  const city = document.getElementById("cityInput").value.trim();

  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
  )
    .then((response) => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then((data) => {
      document.getElementById("cityName").innerText = data.name;
      document.getElementById("temp").innerText =
        "Temperature: " + data.main.temp + "°C";
      document.getElementById("desc").innerText =
        "Condition: " + data.weather[0].description;
      document.getElementById("humidity").innerText =
        "Humidity: " + data.main.humidity + "%";
    })
    .catch(() => {
      alert("City not found or API problem");
    });
}
