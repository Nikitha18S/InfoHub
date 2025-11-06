import { useState } from "react";

function WeatherModule() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name!");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const API_KEY = "a1f83a4aed6b4918aa3113211250611"; // 🔑 Your actual WeatherAPI key
      const API_URL = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`;

      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Weather API not reachable");

      const data = await response.json();
      if (!data.current) throw new Error("Invalid city or no data");

      setWeather(data);
    } catch (err) {
      console.error(err);
      setError("❌ Unable to fetch weather. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 text-center flex flex-col items-center justify-between transition-all hover:scale-[1.02]">
      <h2 className="text-2xl font-bold text-blue-700 mb-4">🌦 Weather Forecast</h2>

      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="w-full p-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-700"
      />

      <button
        onClick={getWeather}
        disabled={loading}
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-xl font-semibold hover:bg-blue-600 transition-all disabled:opacity-50"
      >
        {loading ? "Fetching..." : "Get Weather"}
      </button>

      {error && <p className="text-red-500 mt-3">{error}</p>}

      {weather && (
        <div className="mt-5 bg-blue-50 p-4 rounded-xl w-full shadow-inner">
          <h3 className="text-xl font-semibold text-blue-800">
            {weather.location.name}, {weather.location.country}
          </h3>
          <div className="flex flex-col items-center mt-3">
            <img
              src={weather.current.condition.icon}
              alt="weather icon"
              className="w-16 h-16"
            />
            <p className="text-lg text-gray-700 font-medium mt-2">
              {weather.current.condition.text}
            </p>
            <p className="text-gray-800 mt-1 text-sm">
              🌡 {weather.current.temp_c}°C | 💧 {weather.current.humidity}% humidity
            </p>
            <p className="text-gray-600 text-sm mt-1">
              🌬 Wind: {weather.current.wind_kph} km/h
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default WeatherModule;
