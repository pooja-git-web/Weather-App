import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const API_KEY = "79415d1e1f76b6320279acc34197bd13";

  const getWeather = async () => {
    if (city === "") return;

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    const data = await response.json();

    setWeather(data);
  };

  return (
    <div className="min-h-screen bg-blue-200 flex items-center justify-center p-5">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md">

        <h1 className="text-3xl font-bold text-center mb-6">
          Weather App
        </h1>

        {/* Input */}
        <div className="flex gap-2 mb-5">
          <input
            type="text"
            placeholder="Enter city..."
            className="flex-1 border p-3 rounded-lg outline-none"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <button
            onClick={getWeather}
            className="bg-blue-500 text-white px-5 rounded-lg hover:bg-blue-600"
          >
            Search
          </button>
        </div>

        {/* Weather Data */}
        {weather && weather.main && (
          <div className="text-center">

            <h2 className="text-2xl font-semibold">
              {weather.name}
            </h2>

            <p className="text-5xl font-bold my-4">
              {weather.main.temp}°C
            </p>

            <p className="text-lg capitalize">
              {weather.weather[0].description}
            </p>

            <div className="mt-5 space-y-2">
              <p>Humidity: {weather.main.humidity}%</p>
              <p>Wind Speed: {weather.wind.speed} km/h</p>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default App;