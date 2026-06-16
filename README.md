# 🌤️ Weather App

A clean, minimal weather app built with vanilla HTML, CSS, and JavaScript. Get real-time weather data for any city in the world — temperature, humidity, wind speed, and conditions — all in a single elegant card.

---

## ✨ Features

- 🔍 Search any city worldwide
- 🌡️ Real-time temperature, humidity, and wind speed
- 🎨 Dynamic ambient glow that changes with weather conditions
- ⌨️ Press **Enter** or click the search button
- 📱 Responsive design — works on mobile and desktop
- ⚡ No frameworks, no build tools — pure HTML/CSS/JS

---

## 📸 Preview

![Screenshot1](./screenshots/Screenshot1.png)
![Screenshot2](./screenshots/Screenshot2.png)

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/weather-forecast-app.git
cd weather-forecast-app
```

### 2. Get a free API key

This project uses the [OpenWeatherMap API](https://openweathermap.org/api).

1. Sign up at [openweathermap.org](https://openweathermap.org/)
2. Go to **API Keys** in your account dashboard
3. Copy your key

### 3. Add your API key

Open `assets/js/script.js` and replace the placeholder on this line:

```js
const API_KEY = "your_api_key_here";
```

### 4. Open in browser

No server needed — just open `index.html` directly in your browser.

```bash
open index.html
# or just double-click the file
```

---

## 📁 Project Structure

```
weather-forecast-app/
├── index.html              # App entry point
├── README.md
│
├── assets/
│   ├── css/
│   │   └── style.css       # All styling
│   ├── js/
│   │   └── script.js       # Weather logic & API calls
│   └── images/
│       ├── clear.png
│       ├── clouds.png
│       ├── drizzle.png
│       ├── humidity.png
│       ├── mist.png
│       ├── rain.png
│       ├── search.png
│       ├── snow.png
│       └── wind.png
│
└── screenshots/
    ├── desktop-view.png
    └── mobile-view.png
```

---

## 🔑 API Reference

This app uses the **OpenWeatherMap Current Weather API**:

```
GET https://api.openweathermap.org/data/2.5/weather?q={city}&units=metric&appid={API_KEY}
```

Free tier supports up to **60 calls/minute** — more than enough for personal use.

---

## ⚠️ Important

- **Never commit your API key** to a public repository. The `.gitignore` in this project excludes a `.env` file if you choose to use one.
- If your key is accidentally exposed, regenerate it immediately from your OpenWeatherMap dashboard.

---

## 🛠️ Built With

- HTML5 & CSS3
- Vanilla JavaScript (Fetch API)
- [OpenWeatherMap API](https://openweathermap.org/api)
- [Google Fonts](https://fonts.google.com/) — Inter & DM Serif Display

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👤 Author

**Intern Name:** GUDDU KUMAR  
**Intern ID:** CTTS108
