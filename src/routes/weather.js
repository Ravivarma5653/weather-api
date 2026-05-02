const express = require("express");
const router = express.Router();
const {
  getWeatherByCity,
  getWeatherByCoords,
  getRecentSearches,
  clearRecentSearches,
} = require("../controllers/weatherController");

// GET /api/weather/coordinates?lat=&lon=
// NOTE: This route must be defined BEFORE /weather/:city
//       otherwise Express will treat "coordinates" as a city name
router.get("/weather/coordinates", getWeatherByCoords);

// GET /api/weather/:city
router.get("/weather/:city", getWeatherByCity);

// GET /api/recent
router.get("/recent", getRecentSearches);

// DELETE /api/recent
router.delete("/recent", clearRecentSearches);

module.exports = router;
