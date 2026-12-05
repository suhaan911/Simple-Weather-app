import { useState, useEffect } from "react";
import "./App.css";

// Paste your OpenWeatherMap key between the quotes (no spaces)
const API_KEY = process.env.REACT_APP_WEATHER_KEY;

/* ---------- helpers for the animated sky ---------- */

const rand = (min, max) => Math.random() * (max - min) + min;

// created once, so the particles don't jump around on re-render
const DROPS = Array.from({ length: 100 }, () => ({
  left: rand(0, 120),
  delay: -rand(0, 2),
  duration: rand(0.55, 1.1),
  height: rand(14, 30),
  opacity: rand(0.3, 0.8),
}));

// snowflakes: size decides depth (small = far/slow/blurry, big = near/fast/sharp)
const FLAKES = Array.from({ length: 130 }, () => {
  const size = rand(2, 9);
  return {
    left: rand(-5, 105),
    size,
    delay: -rand(0, 20),
    duration: 16 - size * 1.2 + rand(-2, 2), // bigger flakes fall faster
    drift: rand(-70, 70),
    sway: rand(2.5, 5),
    opacity: 0.35 + (size / 9) * 0.55,
    blur: size < 4 ? 1.2 : size < 6 ? 0.5 : 0,
  };
});

const STARS = Array.from({ length: 45 }, () => ({
  left: rand(0, 100),
  top: rand(0, 65),
  size: rand(1, 3),
  delay: -rand(0, 4),
}));

const CLOUDS = [
  { top: "6%", s: 1.1, dur: 60, delay: -10 },
  { top: "18%", s: 0.8, dur: 80, delay: -40 },
  { top: "30%", s: 1.3, dur: 70, delay: -25 },
  { top: "12%", s: 0.6, dur: 95, delay: -60 },
  { top: "40%", s: 0.9, dur: 85, delay: -5 },
  { top: "24%", s: 1.0, dur: 75, delay: -50 },
];

const CLOUD_COUNT = {
  sunny: 2,
  hot: 1,
  night: 2,
  cloudy: 6,
  rain: 5,
  storm: 5,
  snow: 4,
  cold: 2,
  mist: 0,
};

const EMOJI = {
  sunny: "☀️",
  hot: "🔥",
  night: "🌙",
  cloudy: "☁️",
  rain: "🌧️",
  storm: "⛈️",
  snow: "❄️",
  cold: "🥶",
  mist: "🌫️",
};

// decides which theme to show from the API data
const getCondition = (w) => {
  if (!w) return "sunny";

  const main = w.weather[0].main;
  const isNight = w.weather[0].icon.endsWith("n");
  const temp = w.main.temp;

  if (main === "Thunderstorm") return "storm";
  if (main === "Drizzle" || main === "Rain") return "rain";
  if (main === "Snow") return "snow";
  if (
    ["Mist", "Fog", "Haze", "Smoke", "Dust", "Sand", "Ash", "Squall", "Tornado"].includes(main)
  )
    return "mist";
  if (main === "Clouds") return "cloudy";

  // Clear sky
  if (isNight) return "night";
  if (temp >= 35) return "hot";
  if (temp <= 10) return "cold";
  return "sunny";
};

/* ---------- component ---------- */

function App() {
  // react states
  const [city, setCity] = useState("karkala");
  const [search, setSearch] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getweather = async (cityname) => {
    setLoading(true);
    setError("");
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        cityname
      )}&appid=${API_KEY}&units=metric`;

      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error(
            "Invalid API key. If it is new, wait up to 2 hours for it to activate."
          );
        }
        if (response.status === 404) {
          throw new Error("City not found!");
        }
        throw new Error(data.message || "Something went wrong");
      }

      setWeather(data);
      setCity(data.name);
    } catch (err) {
      console.log("Weather error:", err.message);
      if (err.message === "Failed to fetch") {
        setError("Network error. Check your internet connection.");
      } else {
        setError(err.message);
      }
      setWeather(null);
    }
    setLoading(false);
  };

  useEffect(() => {
    getweather("karkala");
    // eslint-disable-next-line
  }, []);

  const handleSearch = () => {
    if (search.trim() !== "") {
      getweather(search.trim());
      setSearch("");
    }
  };

  /* ----- which sky elements to show ----- */
  const condition = getCondition(weather);
  // TIP: to preview a theme, temporarily use e.g.  const condition = "snow";

  const showSun = condition === "sunny" || condition === "hot";
  const showMoon = condition === "night";
  const showRain = condition === "rain" || condition === "storm";
  const showSnow = condition === "snow" || condition === "cold";
  const showLightning = condition === "storm";
  const showMist = condition === "mist";
  const showHeat = condition === "hot";

  const dropCount = condition === "storm" ? 100 : 60;
  const flakeCount = condition === "snow" ? 130 : 60;

  return (
    <div className={`app theme-${condition}`}>
      {/* ===== animated sky background ===== */}
      <div className="sky" key={condition}>
        {showSun && <div className="sun" />}

        {showHeat && <div className="heat" />}

        {showMoon && <div className="moon" />}

        {showMoon &&
          STARS.map((s, i) => (
            <span
              key={i}
              className="star"
              style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: s.size,
                height: s.size,
                animationDelay: `${s.delay}s`,
              }}
            />
          ))}

        {CLOUDS.slice(0, CLOUD_COUNT[condition]).map((c, i) => (
          <div
            key={i}
            className="cloud"
            style={{
              top: c.top,
              "--s": c.s,
              "--dur": `${c.dur}s`,
              animationDelay: `${c.delay}s`,
            }}
          />
        ))}

        {showMist && (
          <>
            <div className="fog" style={{ top: "18%" }} />
            <div className="fog" style={{ top: "42%", animationDelay: "-6s" }} />
            <div className="fog" style={{ top: "68%", animationDelay: "-12s" }} />
          </>
        )}

        {showRain &&
          DROPS.slice(0, dropCount).map((d, i) => (
            <span
              key={i}
              className="drop"
              style={{
                left: `${d.left}%`,
                height: d.height,
                opacity: d.opacity,
                animationDuration: `${d.duration}s`,
                animationDelay: `${d.delay}s`,
              }}
            />
          ))}

        {showSnow && <div className="snow-ground" />}

        {showSnow &&
          FLAKES.slice(0, flakeCount).map((f, i) => (
            <span
              key={i}
              className="flake"
              style={{
                left: `${f.left}%`,
                width: f.size,
                height: f.size,
                opacity: f.opacity,
                filter: `blur(${f.blur}px)`,
                animationDuration: `${f.duration}s`,
                animationDelay: `${f.delay}s`,
                "--drift": `${f.drift}px`,
                "--sway": `${f.sway}s`,
              }}
            />
          ))}

        {showLightning && <div className="lightning" />}
      </div>

      {/* ===== page content ===== */}
      <h1>Weather App</h1>

      <p className="subtitle">Check weather conditions of any city</p>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name.."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
        />

        <button onClick={handleSearch}>Search</button>
      </div>

      {loading && <p className="message">Loading the weather...</p>}

      {error && <p className="error">{error}</p>}

      {weather && !loading && (
        <div className="weather-card">
          <h2>
            {weather.name}, {weather.sys.country}
          </h2>

          <h1>{Math.round(weather.main.temp)}°C</h1>

          <p className="condition">
            {EMOJI[condition]} {weather.weather[0].description}
          </p>

          <div className="weather-details">
            <div className="detail">
              <p>Feels Like</p>
              <h3>{Math.round(weather.main.feels_like)}°C</h3>
            </div>

            <div className="detail">
              <p>Humidity</p>
              <h3>{weather.main.humidity}%</h3>
            </div>

            <div className="detail">
              <p>Wind Speed</p>
              <h3>{weather.wind.speed} m/s</h3>
            </div>

            <div className="detail">
              <p>Pressure</p>
              <h3>{weather.main.pressure} hPa</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;