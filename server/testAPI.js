// server/testAPI.js
import axios from "axios";

const apiKey = "15e4094f2b274971b41135321252910"; // کلید واقعی WWO
const city = "Tehran"; // شهر مورد تست (می‌تونی هر شهری بذاری)

async function testApi() {
  try {
    const url = `https://api.worldweatheronline.com/premium/v1/weather.ashx?key=${apiKey}&q=${city}&format=json&num_of_days=2`;
    console.log("🔹 Sending request to:", url);

    const response = await axios.get(url);

    console.log("✅ Raw JSON Data:\n", JSON.stringify(response.data, null, 2));
  } catch (error) {
    if (error.response) {
      console.error("❌ API ERROR:", error.response.status, error.response.data);
    } else {
      console.error("🚨 UNKNOWN ERROR:", error.message);
    }
  }
}

testApi();
