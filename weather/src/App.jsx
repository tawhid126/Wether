import { useState } from 'react'
import './App.css'

function App() {
  const API_KEY = '616307b50261a7885e397ee72c19aa02'
  
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchWeather = async (e) => {
    e.preventDefault()
    if (!city.trim()) {
      setError('Please enter a city name')
      return
    }

    setLoading(true)
    setError('')
    setWeather(null)

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    )
    
    if (!response.ok) {
      setError('City not found')
      setWeather(null)
      setLoading(false)
      return
    }

    const data = await response.json()
    setWeather(data)
    setError('')
    setLoading(false)
  }

  return (
    <div className="app">
      <div className="container">
        <h1>Weather App</h1>
        
        <form onSubmit={fetchWeather}>
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn" disabled={loading}>
            {loading ? 'Loading...' : 'Search'}
          </button>
        </form>

        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="weather-info">
            <h2>{weather.name}, {weather.sys.country}</h2>
            <div className="temp">{Math.round(weather.main.temp)}°C</div>
            <div className="weather-desc">{weather.weather[0].description}</div>
            <div className="details">
              <div className="detail-item">
                <span>Feels like:</span>
                <span>{Math.round(weather.main.feels_like)}°C</span>
              </div>
              <div className="detail-item">
                <span>Humidity:</span>
                <span>{weather.main.humidity}%</span>
              </div>
              <div className="detail-item">
                <span>Wind Speed:</span>
                <span>{weather.wind.speed} m/s</span>
              </div>
              <div className="detail-item">
                <span>Pressure:</span>
                <span>{weather.main.pressure} hPa</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
