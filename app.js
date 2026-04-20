// ============================================================
//  WeatherNow — app.js
//  Uses OpenWeatherMap free API
//  Get your free API key at: https://openweathermap.org/api
// ============================================================

// ⚠️  REPLACE THIS WITH YOUR OWN FREE API KEY
//  Sign up at openweathermap.org → My API Keys → Copy key
const API_KEY = "2fa58f60652f9ea8810a36103573210e";

const BASE_URL = "https://api.openweathermap.org/data/2.5";

// ---- Weather condition → emoji map ----
const weatherEmoji = {
  "clear sky": "☀️",
  "few clouds": "🌤️",
  "scattered clouds": "⛅",
  "broken clouds": "🌥️",
  "overcast clouds": "☁️",
  "light rain": "🌦️",
  "moderate rain": "🌧️",
  "heavy intensity rain": "⛈️",
  "thunderstorm": "🌩️",
  "snow": "❄️",
  "mist": "🌫️",
  "haze": "🌫️",
  "fog": "🌁",
  "drizzle": "🌧️",
  "shower rain": "🌧️",
};

function getEmoji(description) {
  const lower = description.toLowerCase();
  for (const [key, emoji] of Object.entries(weatherEmoji)) {
    if (lower.includes(key)) return emoji;
  }
  return "🌡️";
}

// ---- DOM helpers ----
const $ = (id) => document.getElementById(id);

function showLoading() {
  $("loading").style.display = "flex";
  $("mainContent").style.display = "none";
  $("errorMsg").style.display = "none";
}

function showContent() {
  $("loading").style.display = "none";
  $("mainContent").style.display = "flex";
  $("errorMsg").style.display = "none";
}

function showError() {
  $("loading").style.display = "none";
  $("mainContent").style.display = "none";
  $("errorMsg").style.display = "block";
}

// ---- Date & Time ----
function formatDateTime() {
  const now = new Date();
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return `${days[now.getDay()]}<br>${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}<br>${now.toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"})}`;
}

// ---- Convert Unix timestamp to 12hr time ----
function unixTo12hr(unix) {
  const date = new Date(unix * 1000);
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

// ---- Fetch current weather ----
async function fetchCurrentWeather(city) {
  const url = `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("City not found");
  return res.json();
}

// ---- Fetch 5-day forecast ----
async function fetchForecast(city) {
  const url = `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Forecast not found");
  return res.json();
}

// ---- Update current weather UI ----
function updateCurrentWeather(data) {
  $("cityName").textContent = data.name;
  $("country").textContent = data.sys.country;
  $("weatherDesc").textContent = data.weather[0].description;
  $("weatherIcon").textContent = getEmoji(data.weather[0].description);
  $("tempBig").textContent = `${Math.round(data.main.temp)}°`;
  $("feelsLike").textContent = `${Math.round(data.main.feels_like)}°C`;
  $("humidity").textContent = `${data.main.humidity}%`;
  $("windSpeed").textContent = `${Math.round(data.wind.speed * 3.6)} km/h`;
  $("visibility").textContent = `${(data.visibility / 1000).toFixed(1)} km`;
  $("pressure").textContent = `${data.main.pressure} hPa`;
  $("sunrise").textContent = unixTo12hr(data.sys.sunrise);
  $("sunset").textContent = unixTo12hr(data.sys.sunset);
  $("dateTime").innerHTML = formatDateTime();

  // Temp range bar
  const min = Math.round(data.main.temp_min);
  const max = Math.round(data.main.temp_max);
  $("tempMin").textContent = `${min}°C`;
  $("tempMax").textContent = `${max}°C`;

  // Bar fill: map range to 30–90%
  const fillPct = Math.min(90, Math.max(30, ((max - min) / 15) * 60 + 30));
  $("rangeBarFill").style.width = `${fillPct}%`;
}

// ---- Update 5-day forecast UI ----
function updateForecast(data) {
  const dailyMap = {};
  const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

  data.list.forEach(item => {
    const date = new Date(item.dt * 1000);
    const dayKey = date.toDateString();
    if (!dailyMap[dayKey]) {
      dailyMap[dayKey] = {
        day: days[date.getDay()],
        temp: Math.round(item.main.temp),
        desc: item.weather[0].description,
        icon: getEmoji(item.weather[0].description),
      };
    }
  });

  const forecastDays = Object.values(dailyMap).slice(1, 6); // skip today
  const container = $("forecastRow");
  container.innerHTML = "";

  forecastDays.forEach(d => {
    const card = document.createElement("div");
    card.className = "forecast-card";
    card.innerHTML = `
      <div class="forecast-day">${d.day}</div>
      <div class="forecast-icon">${d.icon}</div>
      <div class="forecast-temp">${d.temp}°</div>
      <div class="forecast-desc">${d.desc}</div>
    `;
    container.appendChild(card);
  });
}

// ---- Main search function ----
async function searchWeather(cityOverride) {
  const city = cityOverride || $("cityInput").value.trim();
  if (!city) return;

  // Check for placeholder API key
  if (API_KEY === "YOUR_API_KEY_HERE") {
    alert("⚠️  Please add your OpenWeatherMap API key in app.js\n\nGet a free key at: openweathermap.org");
    loadDemoData();
    return;
  }

  showLoading();
  try {
    const [current, forecast] = await Promise.all([
      fetchCurrentWeather(city),
      fetchForecast(city),
    ]);
    updateCurrentWeather(current);
    updateForecast(forecast);
    showContent();
  } catch (err) {
    showError();
  }
}

// ---- Enter key support ----
document.getElementById("cityInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchWeather();
});

// ---- Demo data (shown when no API key added yet) ----
function loadDemoData() {
  $("cityName").textContent = "New Delhi";
  $("country").textContent = "IN";
  $("weatherDesc").textContent = "Clear Sky";
  $("weatherIcon").textContent = "☀️";
  $("tempBig").textContent = "34°";
  $("feelsLike").textContent = "38°C";
  $("humidity").textContent = "52%";
  $("windSpeed").textContent = "14 km/h";
  $("visibility").textContent = "8.5 km";
  $("pressure").textContent = "1008 hPa";
  $("sunrise").textContent = "05:57 AM";
  $("sunset").textContent = "07:09 PM";
  $("dateTime").innerHTML = formatDateTime();
  $("tempMin").textContent = "28°C";
  $("tempMax").textContent = "40°C";
  $("rangeBarFill").style.width = "70%";

  const days = ["Mon","Tue","Wed","Thu","Fri"];
  const icons = ["🌤️","⛅","🌦️","☀️","☀️"];
  const temps = [33, 31, 29, 35, 36];
  const descs = ["Few clouds","Scattered clouds","Light rain","Clear sky","Clear sky"];

  const container = $("forecastRow");
  container.innerHTML = "";
  days.forEach((d, i) => {
    const card = document.createElement("div");
    card.className = "forecast-card";
    card.innerHTML = `
      <div class="forecast-day">${d}</div>
      <div class="forecast-icon">${icons[i]}</div>
      <div class="forecast-temp">${temps[i]}°</div>
      <div class="forecast-desc">${descs[i]}</div>
    `;
    container.appendChild(card);
  });

  showContent();
}

// ---- On page load: show demo data ----
window.addEventListener("DOMContentLoaded", () => {
  loadDemoData();
});
