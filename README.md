# ⛅ WeatherNow — Live Weather Dashboard

> A clean, real-time weather dashboard built with vanilla HTML, CSS & JavaScript. Search any city in the world and get live weather data, a 5-day forecast, and detailed stats — all in a beautiful dark UI.

![WeatherNow Preview](screenshot.png)

---

## ✨ Features

- 🔍 Search any city worldwide
- 🌡️ Current temperature, feels-like, and weather condition
- 💧 Humidity, wind speed, visibility, and pressure
- 🌅 Sunrise & sunset times
- 📅 5-day weather forecast
- 📊 Today's min/max temperature range bar
- 🌙 Animated dark UI with glassmorphism cards
- 📱 Fully responsive — works on mobile too

---

## 🛠 Tech Stack

| Tech | Purpose |
|------|---------|
| HTML5 | Structure |
| CSS3 | Styling, animations, glassmorphism |
| JavaScript (Vanilla) | Logic, API calls, DOM manipulation |
| OpenWeatherMap API | Live weather data (free tier) |

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/weather-dashboard.git
cd weather-dashboard
```

### 2. Get a free API key
1. Go to [openweathermap.org](https://openweathermap.org)
2. Click **Sign Up** (it's free)
3. Go to **My API Keys** → copy your key
4. Wait ~10 minutes for the key to activate

### 3. Add your API key
Open `app.js` and replace line 10:
```js
// Before
const API_KEY = "YOUR_API_KEY_HERE";

// After
const API_KEY = "abc123yourrealkey456";
```

### 4. Open in browser
Just open `index.html` in your browser — no server needed!

Or use the **Live Server** extension in VS Code (right-click `index.html` → Open with Live Server).

---

## 📁 Project Structure

```
weather-dashboard/
│
├── index.html       ← Main HTML page
├── style.css        ← All styles & animations
├── app.js           ← JavaScript logic & API calls
└── README.md        ← You're reading this!
```

---

## 🔑 API Used

This project uses the **OpenWeatherMap API** (free tier):
- `GET /weather` — current weather by city name
- `GET /forecast` — 5-day / 3-hour forecast

Free tier allows **60 calls/minute** — more than enough for personal use.

---

## 📸 Screenshots

| Desktop | Mobile |
|--------|--------|
| ![Desktop](screenshot.png) | Works on mobile too! |

---

## 🤝 Contributing

Pull requests are welcome! Feel free to:
- Add hourly forecast
- Add a unit toggle (°C / °F)
- Add geolocation support
- Improve the UI

---

## 📄 License

MIT License — free to use and modify.

---

## 👤 Author

**Your Name**
- GitHub: [@your-username](https://github.com/your-username)
- LinkedIn: [your-linkedin](https://linkedin.com/in/your-linkedin)

---

⭐ If you found this useful, please give it a star!
