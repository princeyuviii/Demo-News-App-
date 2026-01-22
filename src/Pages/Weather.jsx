import React, { useEffect, useState } from "react";

const API_KEY = "2848b7c3df1dccb7ca6315b16118b3b6";

export default function Weather() {
  const [city, setCity] = useState("Delhi");
  const [query, setQuery] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchWeather(cityName) {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${API_KEY}`,
      );

      if (!res.ok) {
        throw new Error("City not found");
      }

      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError("Unable to fetch weather data.");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!query.trim()) return;
    setCity(query.trim());
    setQuery("");
  }

  useEffect(() => {
    fetchWeather(city);
  }, [city]);

  return (
    <div className="pt-16 min-h-screen bg-slate-100">
      {/* Header */}
      <section className="bg-linear-to-r from-sky-500 to-indigo-600 text-white">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center">
          <h1 className="text-5xl font-extrabold tracking-tight">
            Weather Forecast
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-sky-100">
            Search for any city to get real-time weather updates.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-10 flex max-w-xl overflow-hidden rounded-full bg-white shadow-lg"
          >
            <input
              type="text"
              placeholder="Enter city name..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 px-6 py-3 text-gray-700 outline-none"
            />
            <button
              type="submit"
              className="bg-indigo-600 px-8 font-semibold text-white transition hover:bg-indigo-700"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-4xl px-6 py-16">
        {loading && (
          <p className="text-center text-lg font-medium text-gray-600">
            Fetching weather…
          </p>
        )}

        {error && (
          <p className="text-center font-semibold text-red-600">{error}</p>
        )}

        {weather && !loading && (
          <div className="rounded-2xl bg-white p-10 shadow-xl">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
              <div>
                <h2 className="text-3xl font-bold text-gray-800">
                  {weather.name}, {weather.sys.country}
                </h2>
                <p className="mt-1 text-gray-500 capitalize">
                  {weather.weather[0].description}
                </p>
              </div>

              <div className="text-center">
                <p className="text-5xl font-extrabold text-indigo-600">
                  {Math.round(weather.main.temp)}°C
                </p>
                <p className="text-gray-500">
                  Feels like {Math.round(weather.main.feels_like)}°C
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              <WeatherStat
                label="Humidity"
                value={`${weather.main.humidity}%`}
              />
              <WeatherStat label="Wind" value={`${weather.wind.speed} m/s`} />
              <WeatherStat
                label="Pressure"
                value={`${weather.main.pressure} hPa`}
              />
              <WeatherStat
                label="Visibility"
                value={`${weather.visibility / 1000} km`}
              />
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

function WeatherStat({ label, value }) {
  return (
    <div className="rounded-xl bg-slate-100 p-4 text-center">
      <p className="text-sm font-medium text-gray-500">{label}</p>
      <p className="mt-1 text-lg font-bold text-gray-800">{value}</p>
    </div>
  );
}
