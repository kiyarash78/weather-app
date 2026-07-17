

// server/routes/weather.js
import express from "express";
import fetch from "node-fetch";

const router = express.Router();

// ----------------------- مسیر دما فعلی ------------------------
router.get("/current", async (req, res) => {
  let city = req.query.city?.trim() || "Tehran";
  try {
    const url = `https://api.worldweatheronline.com/premium/v1/weather.ashx?key=${process.env.WWO_KEY}&q=${encodeURIComponent(city)}&format=json`;
    const resp = await fetch(url);
    const data = await resp.json();

    const current = data.data.current_condition[0];
    res.json({
      city,
      temp: parseFloat(current.temp_C),
      humidity: parseFloat(current.humidity),
      windSpeed: parseFloat(current.windspeedKmph),
      description: current.weatherDesc[0].value,
      source: "WWO",
      date: new Date().toISOString(),
    });
  } catch (err) {
    console.error("Fallback current:", err.message);
    res.json({
      city,
      temp: 22 + Math.random() * 6,
      humidity: 40 + Math.random() * 30,
      windSpeed: 8 + Math.random() * 8,
      description: "Simulated Weather",
      source: "Fallback",
      date: new Date().toISOString(),
    });
  }
});

// ----------------------- مسیر forecast ------------------------
router.get("/forecast", async (req, res) => {
  let city = req.query.city?.trim() || "Tehran";
  const period = req.query.period || "7d";

  try {
    const url = `https://api.worldweatheronline.com/premium/v1/weather.ashx?key=${process.env.WWO_KEY}&q=${encodeURIComponent(city)}&num_of_days=30&format=json`;
    const resp = await fetch(url);
    const data = await resp.json();

    const forecastDays = data.data.weather.slice(0, {
      "7d": 7, "14d": 14, "30d": 30, "1m": 30,
    }[period] || 30);

    const forecast = forecastDays.map(d => ({
      date: d.date,
      temp: parseFloat(d.avgtempC),
      minTemp: parseFloat(d.mintempC),
      maxTemp: parseFloat(d.maxtempC),
      description: d.hourly?.[0]?.weatherDesc?.[0]?.value || "N/A",
    }));

    res.json({ city, period, forecast, source: "WWO" });
  } catch (err) {
    console.error("Forecast fallback:", err.message);

    const base = 24 + Math.random() * 4;
    const length = { "7d": 7, "14d": 14, "30d": 30, "1m": 30 }[period] || 30;
    const forecast = Array.from({ length }, (_, i) => ({
      date: new Date(Date.now() + i * 864e5).toISOString().split("T")[0],
      temp: parseFloat((base + (Math.random() - 0.5) * 3).toFixed(1)),
      minTemp: parseFloat((base - 2 + Math.random()).toFixed(1)),
      maxTemp: parseFloat((base + 2 + Math.random()).toFixed(1)),
      description: "Simulated Weather",
    }));
    res.json({ city, period, forecast, source: "Fallback" });
  }
});

// ---------------- مسیر تست وضعیت سهمیه WWO ----------------
router.get("/wwostatus", async (req, res) => {
  try {
    const testUrl = `http://api.worldweatheronline.com/premium/v1/weather.ashx?key=${process.env.WWO_KEY}&q=Tehran&num_of_days=1&format=json`;
    const response = await fetch(testUrl);
    const text = await response.text();

    const isLimit = response.status === 429 || text.includes("over limit") || text.includes("quota");
    res.json({
      status: response.status,
      limited: isLimit,
      note: isLimit
        ? "⚠️ احتمالا سهمیه 100 درخواست امروز پر شده."
        : "✅ کلید هنوز فعال است و پاسخ می‌دهد.",
      preview: text.slice(0, 150)
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
