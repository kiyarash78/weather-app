// // server/services/forecastService.js
import axios from "axios";
import WeatherData from "../models/WeatherData.js";

const WWO_API_KEY = process.env.WWO_KEY; // چون کلید WWO_KEY نداری فعلاً از همین استفاده می‌کنی

/**
 * دریافت پیش‌بینی بلندمدت از World Weather Online
 * @param {string} city - نام شهر
 * @param {number} numOfDays - تعداد روزها (مثلاً 7، 15، یا 30)
 */
export const getLongForecast = async (city, numOfDays = 15) => {
  try {
    // برای اکانت Free بهتره از دامنه free استفاده کنیم
    const url = `https://api.worldweatheronline.com/premium/v1/weather.ashx?key=${WWO_API_KEY}&q=${city}&num_of_days=${numOfDays}&format=json`;

    const response = await axios.get(url);
    const data = response.data.data.weather;

    const formatted = data.map((d) => ({
      city,
      date: new Date(d.date),
      temperature: Number(d.avgtempC),
      description: d.hourly?.[0]?.weatherDesc?.[0]?.value || "N/A",
      humidity: Number(d.hourly?.[0]?.humidity),
      windSpeed: Number(d.hourly?.[0]?.windspeedKmph),
      source: "WWO",
    }));

    // ذخیره در دیتابیس — می‌تونی برای تست غیرفعالش کنی
    await WeatherData.insertMany(formatted);
    return formatted;
  } catch (err) {
    console.error("WWO fetch error:", err.message);
    throw new Error("خطا در دریافت داده‌های پیش‌بینی از WWO");
  }
};


