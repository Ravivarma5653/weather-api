const axios = require("axios");

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";
const API_KEY = process.env.WEATHER_API_KEY;

// In-memory store for recent searches (last 5)
let recentSearches = [];

// ─── Helper: Format API response ─────────────────────────────
const formatWeather = (data) => ({
  city: data.name,
  country: data.sys.country,
  coordinates: {
    lat: data.coord.lat,
    lon: data.coord.lon,
  },
  weather: {
    condition: data.weather[0].main,
    description: data.weather[0].description,
    icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
  },
  temperature: {
    current:    Math.round(data.main.temp),
    feels_like: Math.round(data.main.feels_like),
    min:        Math.round(data.main.temp_min),
    max:        Math.round(data.main.temp_max),
    unit:       "Celsius",
  },
  atmosphere: {
    humidity:    data.main.humidity,
    pressure:    data.main.pressure,
    visibility:  data.visibility / 1000,
  },
  wind: {
    speed:     data.wind.speed,
    direction: data.wind.deg,
  },
  clouds: {
    coverage: data.clouds.all,
  },
  sun: {
    sunrise: new Date(data.sys.sunrise * 1000).toISOString(),
    sunset:  new Date(data.sys.sunset  * 1000).toISOString(),
  },
  fetched_at: new Date().toISOString(),
});

// ─── Helper: Add to recent searches ──────────────────────────
const addToRecent = (cityName) => {
  recentSearches = [
    cityName,
    ...recentSearches.filter((c) => c.toLowerCase() !== cityName.toLowerCase()),
  ].slice(0, 5);
};

// ─── Controller: GET /api/weather/:city ──────────────────────
const getWeatherByCity = async (req, res, next) => {
  const { city } = req.params;

  if (!city || city.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "City name is required.",
    });
  }

  try {
    const response = await axios.get(BASE_URL, {
      params: { q: city, appid: API_KEY, units: "metric" },
    });

    const formatted = formatWeather(response.data);
    addToRecent(formatted.city + ", " + formatted.country);

    res.status(200).json({
      success: true,
      data: formatted,
    });
  } catch (err) {
    if (err.response?.status === 404) {
      return res.status(404).json({
        success: false,
        message: `City "${city}" not found. Please check the city name.`,
      });
    }
    if (err.response?.status === 401) {
      return res.status(401).json({
        success: false,
        message: "Invalid API key. Check your WEATHER_API_KEY in .env",
      });
    }
    next(err);
  }
};

// ─── Controller: GET /api/weather/coordinates ────────────────
const getWeatherByCoords = async (req, res, next) => {
  const { lat, lon } = req.query;

  if (!lat || !lon) {
    return res.status(400).json({
      success: false,
      message: "Both 'lat' and 'lon' query parameters are required.",
      example: "/api/weather/coordinates?lat=19.076&lon=72.877",
    });
  }

  const latitude  = parseFloat(lat);
  const longitude = parseFloat(lon);

  if (isNaN(latitude) || isNaN(longitude)) {
    return res.status(400).json({
      success: false,
      message: "'lat' and 'lon' must be valid numbers.",
    });
  }

  if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
    return res.status(400).json({
      success: false,
      message: "Invalid coordinates. lat must be -90 to 90, lon must be -180 to 180.",
    });
  }

  try {
    const response = await axios.get(BASE_URL, {
      params: { lat: latitude, lon: longitude, appid: API_KEY, units: "metric" },
    });

    const formatted = formatWeather(response.data);
    addToRecent(formatted.city + ", " + formatted.country);

    res.status(200).json({
      success: true,
      data: formatted,
    });
  } catch (err) {
    next(err);
  }
};

// ─── Controller: GET /api/recent ─────────────────────────────
const getRecentSearches = (req, res) => {
  res.status(200).json({
    success: true,
    count: recentSearches.length,
    data: recentSearches,
  });
};

// ─── Controller: DELETE /api/recent ──────────────────────────
const clearRecentSearches = (req, res) => {
  recentSearches = [];
  res.status(200).json({
    success: true,
    message: "Recent searches cleared.",
  });
};

module.exports = {
  getWeatherByCity,
  getWeatherByCoords,
  getRecentSearches,
  clearRecentSearches,
};
