require("dotenv").config();
const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const weatherRoutes = require("./routes/weather");
const errorHandler = require("./middleware/errorHandler");
const notFound = require("./middleware/notFound");

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware ───────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// Rate limiter: max 100 requests per 15 minutes per IP
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { success: false, message: "Too many requests. Please try again later." },
});
app.use(limiter);

// ─── Welcome Route ────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to WeatherAPI 🌤️",
    version: "1.0.0",
    endpoints: {
      "GET /api/weather/:city":                "Get weather by city name",
      "GET /api/weather/coordinates":          "Get weather by ?lat=&lon=",
      "GET /api/recent":                       "Get last 5 searched cities",
      "DELETE /api/recent":                    "Clear recent searches",
    },
  });
});

// ─── Routes ───────────────────────────────────────────────────
app.use("/api", weatherRoutes);

// ─── Error Handling ───────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ─── Start Server ─────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 WeatherAPI running at http://localhost:${PORT}`);
  console.log(`📋 API Docs at http://localhost:${PORT}/\n`);
});
