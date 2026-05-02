# 🌤️ WeatherAPI — Node.js + Express REST API

A clean, production-ready REST API that fetches real-time weather data from OpenWeatherMap. Built with Node.js, Express, and best practices like rate limiting, proper error handling, and clean folder structure.

## 🚀 Features

- 🔍 Get weather by **city name**
- 📍 Get weather by **coordinates** (lat/lon)
- 🕐 Track **last 5 searched cities** (in-memory)
- 🛡️ **Rate limiting** (100 req / 15 min per IP)
- ✅ Consistent JSON response format (`success`, `data`, `message`)
- 🐛 Global error handling with dev stack trace support
- 🔧 Environment-based config with dotenv

## 🛠️ Tech Stack

| Tool | Purpose |
|---|---|
| Node.js | Runtime |
| Express | Web framework |
| Axios | HTTP requests to OpenWeatherMap |
| dotenv | Environment variables |
| express-rate-limit | API rate limiting |
| cors | Cross-origin support |
| nodemon | Dev auto-restart |

## 📁 Project Structure

```
weather-api/
├── src/
│   ├── app.js                        # Entry point, middleware setup
│   ├── routes/
│   │   └── weather.js                # Route definitions
│   ├── controllers/
│   │   └── weatherController.js      # Business logic, API calls
│   └── middleware/
│       ├── errorHandler.js           # Global error handler
│       └── notFound.js               # 404 handler
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## ⚡ Quick Start

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/weather-api.git
cd weather-api
```

### 2. Install dependencies
```bash
npm install
```

### 3. Get a free API key
- Sign up at [openweathermap.org](https://openweathermap.org/api)
- Go to **API Keys** → copy your key

### 4. Configure environment
```bash
cp .env.example .env
```
Edit `.env`:
```
WEATHER_API_KEY=your_actual_key_here
PORT=3000
```

### 5. Run the server
```bash
# Development (auto-restart on file change)
npm run dev

# Production
npm start
```

Server starts at: `http://localhost:3000`

---

## 📡 API Endpoints

### `GET /`
Returns API info and list of all endpoints.

---

### `GET /api/weather/:city`
Get current weather for a city.

**Example:**
```
GET /api/weather/Mumbai
```

**Response:**
```json
{
  "success": true,
  "data": {
    "city": "Mumbai",
    "country": "IN",
    "coordinates": { "lat": 19.076, "lon": 72.877 },
    "weather": {
      "condition": "Haze",
      "description": "haze",
      "icon": "https://openweathermap.org/img/wn/50d@2x.png"
    },
    "temperature": {
      "current": 33,
      "feels_like": 38,
      "min": 30,
      "max": 35,
      "unit": "Celsius"
    },
    "atmosphere": {
      "humidity": 72,
      "pressure": 1006,
      "visibility": 3.2
    },
    "wind": { "speed": 3.9, "direction": 270 },
    "clouds": { "coverage": 40 },
    "sun": {
      "sunrise": "2025-05-01T00:42:00.000Z",
      "sunset":  "2025-05-01T13:58:00.000Z"
    },
    "fetched_at": "2025-05-01T10:30:00.000Z"
  }
}
```

---

### `GET /api/weather/coordinates?lat=&lon=`
Get weather by geographic coordinates.

**Example:**
```
GET /api/weather/coordinates?lat=19.076&lon=72.877
```

---

### `GET /api/recent`
Returns the last 5 cities searched.

**Response:**
```json
{
  "success": true,
  "count": 3,
  "data": ["Mumbai, IN", "London, GB", "Tokyo, JP"]
}
```

---

### `DELETE /api/recent`
Clears the recent searches list.

---

## ❌ Error Responses

All errors follow this format:
```json
{
  "success": false,
  "message": "City \"xyz\" not found. Please check the city name."
}
```

| Status | Meaning |
|--------|---------|
| 400 | Bad request (missing/invalid params) |
| 401 | Invalid API key |
| 404 | City not found / Route not found |
| 429 | Too many requests (rate limited) |
| 500 | Internal server error |

---

## 🧪 Test with curl

```bash
# Get weather by city
curl http://localhost:3000/api/weather/Mumbai

# Get weather by coordinates
curl "http://localhost:3000/api/weather/coordinates?lat=19.076&lon=72.877"

# Get recent searches
curl http://localhost:3000/api/recent

# Clear recent searches
curl -X DELETE http://localhost:3000/api/recent
```

---

## 📄 License
MIT
