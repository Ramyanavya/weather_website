
const map = L.map("map", {
  center: [20, 0],
  zoom: 2,
  worldCopyJump: true
});

L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  {
    
  }
).addTo(map);
L.tileLayer(
  "https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
  {
    
    pane: "overlayPane"
  }
).addTo(map);
const API_KEY = "aad1b58f9ac2d82daf740c96b78ccc4b";
let marker;
map.on("click", function (e) {
  const lat = e.latlng.lat;
  const lon = e.latlng.lng;
  if (marker) {
    map.removeLayer(marker);
  }

  marker = L.marker([lat, lon]).addTo(map);

  getWeather(lat, lon);
});

function getWeather(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;

  fetch(url)
    .then(res => {
      if (!res.ok) throw new Error("API Error");
      return res.json();
    })
    .then(data => {

      document.getElementById("location").innerText =
        data.name || `Lat ${lat.toFixed(2)}, Lon ${lon.toFixed(2)}`;

      document.getElementById("temp").innerText =
        data.main.temp.toFixed(1) + " °C";

      const weatherStatus = data.weather[0].description;
      let rainInfo = "0 mm";

      if (data.rain) {
        if (data.rain["1h"]) rainInfo = data.rain["1h"] + " mm (1h)";
        else if (data.rain["3h"]) rainInfo = data.rain["3h"] + " mm (3h)";
      }

      document.getElementById("rain").innerText =
        `${weatherStatus} | ${rainInfo}`;

      document.getElementById("date").innerText =
        new Date().toLocaleString();
    })
    .catch(err => {
      alert("Weather data not available");
      console.error(err);
    });
}
