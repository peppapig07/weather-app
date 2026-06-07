import "./App.css";
import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const getWeather = async () => {
    try {
      setLoading(true);
      setError("");

      const apiKey = "6f32b195f6f580c1d1dec50cca807fb6";

      if (!city) {
        setError("⚠️ Please enter a city name");
        setLoading(false);
        return;
      }

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );

      const data = await response.json();

      if (data.cod !== 200) {
        setError("❌ City not found. Try again");
        setWeather(null);
        setLoading(false);
        return;
      }

      setWeather(data);
      setLoading(false);
    } catch (err) {
      setError("⚠️ Something went wrong");
      setLoading(false);
    }
  };

  // Weather type for background/icon
  const getWeatherClass = () => {
    if (!weather) return "default";
    const type = weather.weather[0].main.toLowerCase();

    if (type.includes("rain")) return "rainy";
    if (type.includes("cloud")) return "cloudy";
    if (type.includes("clear")) return "sunny";
    return "default";
  };

  const getIcon = () => {
    if (!weather) return "🌤️";
    const type = weather.weather[0].main.toLowerCase();

    if (type.includes("rain")) return "🌧️";
    if (type.includes("cloud")) return "☁️";
    if (type.includes("clear")) return "☀️";
    return "🌤️";
  };

  return (
    <div className={`app ${getWeatherClass()}`}>
      <div className="card">

        <div className="icon">{getIcon()}</div>

        <h1>Weather App</h1>

        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={getWeather}>Get Weather</button>

        {loading && <p className="loading">Fetching weather...</p>}

        {error && <p className="error">{error}</p>}

        {weather && weather.main && (
          <div className="result">
            <h2>{weather.name}</h2>
            <p>🌡️ {weather.main.temp}°C</p>
            <p>☁️ {weather.weather[0].main}</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;