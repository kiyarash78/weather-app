// server/models/WeatherData.js
import mongoose from "mongoose";

const weatherSchema = new mongoose.Schema({
  city: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  temperature: {
    type: Number,
    required: true,
  },
  description: String,
  humidity: Number,
  windSpeed: Number,
  source: {
    type: String, // مثلاً: "OpenWeather" یا "WWO"
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const WeatherData = mongoose.model("WeatherData", weatherSchema);
export default WeatherData;



//////////////// test ///////////////


