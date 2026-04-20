import React, { useState, useEffect } from "react";
import "./Weather.css";

const Weather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [city, setCity] = useState("San Francisco");
  const [inputCity, setInputCity] = useState("San Francisco");

  const fetchWeather = async (targetCity) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `https://wttr.in/${encodeURIComponent(targetCity)}?format=j1`,
      );
      if (!res.ok)
        throw new Error(`Rate limit or server error (${res.status})`);

      const data = await res.json();
      setWeatherData(data);
      setCity(targetCity);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(city);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (inputCity.trim()) {
      fetchWeather(inputCity.trim());
    }
  };

  return (
    <div className="page-container">
      {/* Header Section */}
      <header className="weather-header">
        <h2 className="weather-title">Weather Tracker</h2>
        <p className="weather-subtitle">Current conditions for {city}.</p>
      </header>

      {/* City Search */}
      <section className="card-glass input-card-glass">
        <form onSubmit={handleSearch} className="weather-search-form">
          <div className="input-wrapper">
            <span className="material-symbols-outlined input-icon-left">
              location_on
            </span>
            <input
              type="text"
              className="input-field input-field-icon"
              placeholder="Search city..."
              value={inputCity}
              onChange={(e) => setInputCity(e.target.value)}
            />
          </div>
          <button type="submit" className="kinetic-btn" disabled={loading}>
            Search
          </button>
        </form>
      </section>

      {loading ? (
        <div className="weather-loading">
          <span className="material-symbols-outlined weather-spinner">
            refresh
          </span>
        </div>
      ) : error ? (
        <div className="weather-error card-glass">
          <span className="material-symbols-outlined">error</span>
          <p>{error} (wttr.in can have aggressive rate limits)</p>
        </div>
      ) : (
        weatherData && (
          <div className="weather-forecast-grid">
            {/* Main Current Weather Card */}
            <section className="weather-hero-card card-glass">
              <div className="weather-hero-content">
                <span className="material-symbols-outlined weather-hero-icon">
                  cloud_queue
                </span>
                <div className="weather-hero-main-info">
                  <p className="weather-current-label">Current</p>
                  <h3 className="weather-temp">
                    {weatherData.current_condition[0].temp_C}°C
                  </h3>
                  <p className="weather-condition">
                    {weatherData.current_condition[0].weatherDesc[0].value}
                  </p>
                </div>

                <div className="weather-details-divider">
                  <div className="weather-detail-item">
                    <span className="material-symbols-outlined text-secondary">
                      water_drop
                    </span>
                    <p className="weather-detail-value">
                      {weatherData.current_condition[0].humidity}%
                    </p>
                    <p className="weather-detail-label">Humidity</p>
                  </div>
                  <div className="weather-detail-item">
                    <span className="material-symbols-outlined text-tertiary">
                      air
                    </span>
                    <p className="weather-detail-value">
                      {weatherData.current_condition[0].windspeedKmph}
                      <span className="text-sm text-muted block">km/h</span>
                    </p>
                    <p className="weather-detail-label">Wind</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Forecast Section */}
            <section className="weather-forecast-section">
              <h3 className="weather-forecast-title">3-Day Forecast</h3>
              <div className="weather-forecast-grid">
                {weatherData.weather.map((day) => (
                  <div
                    key={day.date}
                    className="weather-forecast-card card-highest"
                  >
                    <p className="weather-forecast-date">
                      {new Date(day.date).toLocaleDateString(undefined, {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                    <span className="material-symbols-outlined weather-forecast-icon">
                      cloud
                    </span>
                    <p className="weather-forecast-temp">
                      {day.maxtempC}° / {day.mintempC}°
                    </p>
                    <p className="weather-forecast-sun">
                      Sun hours: {day.sunHour}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )
      )}
    </div>
  );
};

export default Weather;
