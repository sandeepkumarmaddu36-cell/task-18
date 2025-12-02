import React, { useState, useEffect } from 'react';
import './WeatherUpdates.css';

const WeatherUpdates = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simulate fetching weather data
    const fetchWeather = async () => {
      try {
        // In a real app, you would fetch from a weather API
        // For demo purposes, using mock data
        const mockWeather = {
          location: 'New York',
          temperature: 22,
          condition: 'Sunny',
          humidity: 65,
          windSpeed: 10
        };
        setTimeout(() => {
          setWeather(mockWeather);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError('Failed to fetch weather data');
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  if (loading) return <div className="weather-loading">Loading weather...</div>;
  if (error) return <div className="weather-error">{error}</div>;

  return (
    <div className="weather-updates">
      <h2>Weather Updates</h2>
      <div className="weather-info">
        <div className="weather-location">
          <h3>{weather.location}</h3>
        </div>
        <div className="weather-details">
          <div className="weather-temp">
            <span className="temp-value">{weather.temperature}°C</span>
            <span className="temp-condition">{weather.condition}</span>
          </div>
          <div className="weather-stats">
            <div className="stat">
              <span className="stat-label">Humidity:</span>
              <span className="stat-value">{weather.humidity}%</span>
            </div>
            <div className="stat">
              <span className="stat-label">Wind Speed:</span>
              <span className="stat-value">{weather.windSpeed} km/h</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherUpdates;
