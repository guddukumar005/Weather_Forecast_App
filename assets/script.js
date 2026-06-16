const API_KEY = "f97d38dfb3233c402ed4d2a677e864eb";
  const API_URL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

  const card        = document.getElementById("card");
  const cityInput   = document.getElementById("cityInput");
  const searchBtn   = document.getElementById("searchBtn");
  const weatherEl   = document.getElementById("weather");
  const errorEl     = document.getElementById("error");
  const weatherIcon = document.getElementById("weatherIcon");
  const conditionEl = document.getElementById("weatherCondition");
  const tempEl      = document.getElementById("temp");
  const cityEl      = document.getElementById("city");
  const humidityEl  = document.getElementById("humidity");
  const windEl      = document.getElementById("wind");
  const hintEl      = document.getElementById("hint");

  const iconMap = {
    Clouds:  { src: "./assets/images/clouds.png",  glow: "cloudy" },
    Clear:   { src: "./assets/images/clear.png",   glow: "sunny"  },
    Rain:    { src: "./assets/images/rain.png",    glow: "rainy"  },
    Drizzle: { src: "./assets/images/drizzle.png", glow: "rainy"  },
    Mist:    { src: "./assets/images/mist.png",    glow: "mist"   },
    Snow:    { src: "./assets/images/snow.png",    glow: "mist"   },
  };

  function setLoading(state) {
    card.classList.toggle("loading", state);
    searchBtn.disabled = state;
  }

  async function checkWeather(city) {
    if (!city.trim()) return;
    setLoading(true);
    errorEl.style.display  = "none";

    try {
      const res  = await fetch(API_URL + encodeURIComponent(city) + `&appid=${API_KEY}`);

      if (res.status === 404) {
        weatherEl.style.display = "none";
        errorEl.style.display   = "block";
        hintEl.style.display    = "block";
        card.className = "card";
        setLoading(false);
        return;
      }

      const data = await res.json();
      const condition = data.weather[0].main;
      const info = iconMap[condition] || { src: "images/clear.png", glow: "" };

      cityEl.textContent     = data.name + ", " + data.sys.country;
      tempEl.textContent     = Math.round(data.main.temp) + "°";
      conditionEl.textContent = data.weather[0].description;
      humidityEl.textContent = data.main.humidity + "%";
      windEl.textContent     = data.wind.speed + " km/h";
      weatherIcon.src        = info.src;

      card.className = "card " + info.glow;

      weatherEl.style.display = "flex";
      errorEl.style.display   = "none";
      hintEl.style.display    = "none";

    } catch (err) {
      errorEl.textContent    = "Something went wrong. Please try again.";
      errorEl.style.display  = "block";
      weatherEl.style.display = "none";
    }

    setLoading(false);
  }

  searchBtn.addEventListener("click", () => checkWeather(cityInput.value));
  cityInput.addEventListener("keydown", e => { if (e.key === "Enter") checkWeather(cityInput.value); });