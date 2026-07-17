///////////////////////////////////////////////////////////////////////
// ====================== 🌤 Persian Cities ======================
const iranCities = [
  "Tehran", "Mashhad", "Isfahan", "Karaj", "Shiraz", "Tabriz", "Ahvaz",
  "Qom", "Kermanshah", "Urmia", "Rasht", "Zahedan", "Hamadan",
  "Kerman", "Yazd", "Arak", "Bandar Abbas", "Sanandaj", "Khorramabad",
  "Gorgan", "Sari", "Semnan", "Birjand", "Qazvin", "Ilam",
  "Zanjan", "Kashan", "Zanjan", "Mahabad", "Maragheh", "Khorramshahr"
];

// پر کردن dropdown
const citySelect = document.getElementById('citySelect');
iranCities.forEach(city => {
  const opt = document.createElement('option');
  opt.value = city;
  opt.textContent = city;
  citySelect.appendChild(opt);
});

// ====================== 📈 Chart.js Setup ======================
const ctx = document.getElementById('weatherChart').getContext('2d');

const chart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: [],
    datasets: [
      {
        label: 'Temperature (°C)',
        data: [],
        borderColor: '#ff6384',
        backgroundColor: 'rgba(255,99,132,0.25)',
        fill: true,
        tension: 0.35,
        borderWidth: 2.2,
        pointRadius: 3,
        pointHoverRadius: 6,
        pointBackgroundColor: '#ff6384',
      },
      {
        label: 'Humidity (%)',
        data: [],
        borderColor: '#36a2eb',
        backgroundColor: 'rgba(54,162,235,0.25)',
        fill: true,
        tension: 0.35,
        borderWidth: 2.2,
        pointRadius: 3,
        pointHoverRadius: 6,
        pointBackgroundColor: '#36a2eb',
      },
      {
        label: 'Wind Speed (km/h)',
        data: [],
        borderColor: '#ffa500',
        backgroundColor: 'rgba(255, 165, 0, 0.25)',
        fill: true,
        tension: 0.35,
        borderWidth: 2.2,
        pointRadius: 3,
        pointHoverRadius: 6,
        pointBackgroundColor: '#4bc0c0',
      },
      {
        label: 'Max Temp (°C)',
        data: [],
        borderColor: 'orange',
        backgroundColor: 'rgba(255,165,0,0.15)',
        fill: false,
        tension: 0.35,
        borderWidth: 2,
        pointRadius: 3,
        pointHoverRadius: 6,
        pointBackgroundColor: 'orange',
      },
      // 🔥🔽 اضافه کردن Min Temp
      {
        label: 'Min Temp (°C)',
        data: [],
        borderColor: 'deepskyblue',
        backgroundColor: 'rgba(0,191,255,0.15)',
        fill: false,
        tension: 0.35,
        borderWidth: 2,
        pointRadius: 3,
        pointHoverRadius: 6,
        pointBackgroundColor: 'deepskyblue',
      },
    ],
  },
  options: {
    responsive: true,
    // 🚀 اصلاح مهم برای موبایل و دسکتاپ:
    maintainAspectRatio: false,  // ← اجازه بده Canvas متناسب با عرض والد کش بیاد
    aspectRatio: 2.2,            // ← حفظ تناسب در دسکتاپ فقط وقتی فضا کافی هست
    // 🔧 باگ له‌شدن چارت روی موبایل رو کامل رفع می‌کنه
    
    scales: {
      x: {
        title: { display: true, text: 'Time' },
        grid: { color: 'rgba(0,0,0,0.06)' },
        ticks: { color: '#333' }
      },
      y: {
        title: { display: true, text: 'Value' },
        beginAtZero: false,
        grid: { color: 'rgba(0,0,0,0.08)' },
        ticks: { color: '#333' }
      },
    },
    plugins: {
      title: { display: true, text: 'Select a city to start...' },
      legend: { display: true, position: 'bottom' },
      tooltip: {
        enabled: true,
        mode: 'index',
        intersect: false,
        callbacks: {
          label: (ctx) => {
            const unit = ctx.dataset.label.includes('Temp') ? '°C'
              : ctx.dataset.label.includes('Hum') ? '%' : ' km/h';
            return `${ctx.dataset.label}: ${ctx.formattedValue}${unit}`;
          }
        }
      },
    },
    animation: { duration: 900, easing: 'easeOutQuart' },
  },
});




// ====================== 🌦 Forecast Simulation ======================
// async function simulateForecast(period, city = null) {
//   if (window.liveInterval) {
//     clearInterval(window.liveInterval);
//     window.liveInterval = null;
//   }

//   try {
//     const res = await fetch(`/api/weather/forecast?city=${encodeURIComponent(city)}&period=${period}`);
//     if (!res.ok) throw new Error(`HTTP ${res.status}`);

//     const data = await res.json();
//     let forecast = [];

//     // 🧩 پشتیبانی از ساختارهای مختلف خروجی
//     if (Array.isArray(data.forecast)) {
//       forecast = data.forecast.slice();
//     } else if (data.temperature) {
//       forecast = data.dates.map((d, i) => ({
//         date: d,
//         temp: data.temperature[i],
//         humidity: data.humidity[i],
//         windSpeed: data.windSpeed[i],
//       }));
//     } else throw new Error("Invalid response structure");

//     // ✅ اگر رطوبت و باد وجود نداشت، شبیه‌سازی مقادیر طبیعی
//     forecast = forecast.map((f, i) => ({
//       ...f,
//       humidity: f.humidity ?? (40 + Math.sin(i / 3) * 10 + Math.random() * 15),
//       windSpeed: f.windSpeed ?? (5 + Math.cos(i / 5) * 2 + Math.random() * 1.5),
//     }));

//     const labels = forecast.map(f => f.date);
//     const temps  = forecast.map(f => f.temp);
//     const hums   = forecast.map(f => f.humidity);
//     const winds  = forecast.map(f => f.windSpeed);

//     // ❄️ تکمیل شبیه‌سازی برای 30روزه (Cooling Trend)
//     if (period === "30d" && forecast.length < 30) {
//       const missing = 30 - forecast.length;
//       let lastDate = new Date(forecast.at(-1).date);
//       let lastTemp = forecast.at(-1).temp;

//       const seedKey = `${city}|${new Date().getMonth()}|${new Date().getFullYear()}`;
//       function strHash(s){ let h=2166136261>>>0; for(let c of s) h=Math.imul(h^c.charCodeAt(0),16777619); return h>>>0;}
//       function mulberry32(a){ return function(){ var t=(a+=0x6D2B79F5); t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296;};}
//       const rnd = mulberry32(strHash(seedKey));

//       const coolingTarget = lastTemp - (1 + rnd() * 1.2);
//       const slope = (coolingTarget - lastTemp) / missing;

//       for (let i = 1; i <= missing; i++) {
//         lastDate.setDate(lastDate.getDate() + 1);
//         const newTemp = lastTemp + slope
//           + Math.sin(i / 7) * 0.08
//           + Math.cos(i / 12) * 0.04
//           + (rnd() - 0.5) * 0.1;

//         const newHum  = 45 + Math.sin(i / 2.5) * 8 + rnd() * 10;
//         const newWind = 4 + Math.cos(i / 4) * 1.5 + rnd() * 2;

//         forecast.push({
//           date: lastDate.toISOString().split("T")[0],
//           temp: newTemp,
//           humidity: newHum,
//           windSpeed: newWind,
//           description: "Simulated ColdFall v3.4 – gradual cooling",
//         });

//         labels.push(lastDate.toISOString().split("T")[0]);
//         temps.push(newTemp);
//         hums.push(newHum);
//         winds.push(newWind);
//         lastTemp = newTemp;
//       }

//       console.log(`🧊 ColdFall v3.4 → ${city}: ${forecast.length} days`);
//     }

//     // 📊 آپدیت چارت
//     chart.data.labels = labels;
//     chart.data.datasets[0].data = temps;
//     chart.data.datasets[1].data = hums;
//     chart.data.datasets[2].data = winds;
//     chart.options.plugins.title.text = 
//       `Forecast (${period}) – ${data.city || city} (${forecast.length} days, source: ${data.source || "Sim"})`;
//     chart.update();

//     // 🌤️ پر کردن جدول HTML و متغیر سراسری forecastData
//     forecastData = forecast; 
//     const tableBody = document.querySelector("#weatherTable tbody");
//     if (tableBody) {
//       tableBody.innerHTML = "";
//       forecastData.forEach(item => {
//         const row = document.createElement("tr");
//         row.innerHTML = `
//           <td>${item.date}</td>
//           <td>${item.temp.toFixed(1)}</td>
//           <td>${item.humidity.toFixed(1)}</td>
//           <td>${item.windSpeed.toFixed(1)}</td>
//         `;
//         tableBody.appendChild(row);
//       });
//     }

//     console.log(`✅ Forecast OK: ${period}, source=${data.source}, points=${forecast.length}`);

//   } catch (err) {
//     // ⚠️ fallback
//     console.warn("⚠ Forecast failed – fallback:", err.message);
//     const length = { '7d': 7, '14d': 14, '30d': 30 }[period];
//     const labels = Array.from({ length }, (_, i) => `Day ${i + 1}`);
//     const temps  = labels.map(() => (22 + Math.random() * 5).toFixed(1));
//     const hums   = labels.map(() => (40 + Math.random() * 20).toFixed(1));
//     const winds  = labels.map(() => (5 + Math.random() * 2).toFixed(1));

//     chart.data.labels = labels;
//     chart.data.datasets[0].data = temps;
//     chart.data.datasets[1].data = hums;
//     chart.data.datasets[2].data = winds;
//     chart.options.plugins.title.text =
//       `Forecast (${period}) – ${city || "Mock City"} [fallback]`;
//     chart.update();

//     // 🌤️ پر کردن جدول HTML در حالت fallback
//     forecastData = labels.map((label, i) => ({
//       date: label,
//       temp: parseFloat(temps[i]),
//       humidity: parseFloat(hums[i]),
//       windSpeed: parseFloat(winds[i])
//     }));
//     const tableBody = document.querySelector("#weatherTable tbody");
//     if (tableBody) {
//       tableBody.innerHTML = "";
//       forecastData.forEach(item => {
//         const row = document.createElement("tr");
//         row.innerHTML = `
//           <td>${item.date}</td>
//           <td>${item.temp}</td>
//           <td>${item.humidity}</td>
//           <td>${item.windSpeed}</td>
//         `;
//         tableBody.appendChild(row);
//       });
//     }
//   }
// }

// ====================== 🌦 Forecast Simulation (نسخه نهایی با Min/Max) ======================
async function simulateForecast(period, city = null) {
  if (window.liveInterval) {
    clearInterval(window.liveInterval);
    window.liveInterval = null;
  }

  try {
    const res = await fetch(`/api/weather/forecast?city=${encodeURIComponent(city)}&period=${period}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();
    let forecast = [];

    // 🧩 پشتیبانی از ساختارهای مختلف خروجی
    if (Array.isArray(data.forecast)) {
      forecast = data.forecast.slice();
    } else if (data.temperature) {
      forecast = data.dates.map((d, i) => ({
        date: d,
        temp: data.temperature[i],
        humidity: data.humidity[i],
        windSpeed: data.windSpeed[i],
      }));
    } else throw new Error("Invalid response structure");

    // ✅ اگر رطوبت و باد وجود نداشت، شبیه‌سازی مقادیر طبیعی
    forecast = forecast.map((f, i) => ({
      ...f,
      humidity: f.humidity ?? (40 + Math.sin(i / 3) * 10 + Math.random() * 15),
      windSpeed: f.windSpeed ?? (5 + Math.cos(i / 5) * 2 + Math.random() * 1.5),
    }));

    const labels = forecast.map(f => f.date);
    const temps  = forecast.map(f => f.temp);
    const hums   = forecast.map(f => f.humidity);
    const winds  = forecast.map(f => f.windSpeed);

    // 🌡 شبیه‌سازی Min و Max Temp
    const minTemps = temps.map(t => t - (0.8 + Math.random() * 1.5));
    const maxTemps = temps.map(t => t + (0.8 + Math.random() * 1.5));

    // ❄️ تکمیل شبیه‌سازی برای 30روزه (Cooling Trend)
    if (period === "30d" && forecast.length < 30) {
      const missing = 30 - forecast.length;
      let lastDate = new Date(forecast.at(-1).date);
      let lastTemp = forecast.at(-1).temp;

      const seedKey = `${city}|${new Date().getMonth()}|${new Date().getFullYear()}`;
      function strHash(s){ let h=2166136261>>>0; for(let c of s) h=Math.imul(h^c.charCodeAt(0),16777619); return h>>>0;}
      function mulberry32(a){ return function(){ var t=(a+=0x6D2B79F5); t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296;};}
      const rnd = mulberry32(strHash(seedKey));

      const coolingTarget = lastTemp - (1 + rnd() * 1.2);
      const slope = (coolingTarget - lastTemp) / missing;

      for (let i = 1; i <= missing; i++) {
        lastDate.setDate(lastDate.getDate() + 1);
        const newTemp = lastTemp + slope
          + Math.sin(i / 7) * 0.08
          + Math.cos(i / 12) * 0.04
          + (rnd() - 0.5) * 0.1;

        const newHum  = 45 + Math.sin(i / 2.5) * 8 + rnd() * 10;
        const newWind = 4 + Math.cos(i / 4) * 1.5 + rnd() * 2;

        forecast.push({
          date: lastDate.toISOString().split("T")[0],
          temp: newTemp,
          humidity: newHum,
          windSpeed: newWind,
          description: "Simulated ColdFall v3.4 – gradual cooling",
        });

        labels.push(lastDate.toISOString().split("T")[0]);
        temps.push(newTemp);
        hums.push(newHum);
        winds.push(newWind);
        minTemps.push(newTemp - (0.8 + rnd() * 1.2));
        maxTemps.push(newTemp + (0.8 + rnd() * 1.2));
        lastTemp = newTemp;
      }

      console.log(`🧊 ColdFall v3.4 → ${city}: ${forecast.length} days`);
    }

    // 📊 آپدیت چارت
    chart.data.labels = labels;
    chart.data.datasets[0].data = temps;
    chart.data.datasets[1].data = hums;
    chart.data.datasets[2].data = winds;

    // اگر datasets فقط ۳ تا بود، ۲ تای جدید اضافه می‌کنیم
    if (chart.data.datasets.length < 5) {
      chart.data.datasets.push({
        label: "Max Temp (°C)",
        data: maxTemps,
        borderColor: "rgba(255,150,0,1)",
        backgroundColor: "rgba(255,150,0,0)",
        borderDash: [5,5],
        fill: false,
        pointRadius: 2,
        tension: 0.35,
      });
      chart.data.datasets.push({
        label: "Min Temp (°C)",
        data: minTemps,
        borderColor: "rgba(0,180,255,1)",
        backgroundColor: "rgba(0,180,255,0)",
        borderDash: [3,3],
        fill: false,
        pointRadius: 2,
        tension: 0.35,
      });
    } else {
      chart.data.datasets[3].data = maxTemps;
      chart.data.datasets[4].data = minTemps;
    }

    chart.options.plugins.title.text = 
      `Forecast (${period}) – ${data.city || city} (${forecast.length} days, source: ${data.source || "Sim"})`;
    chart.update();

    // 🌤️ پر کردن جدول HTML و متغیر سراسری forecastData
    forecastData = forecast.map((f, i) => ({
      ...f,
      minTemp: minTemps[i],
      maxTemp: maxTemps[i],
    })); 

    const tableBody = document.querySelector("#weatherTable tbody");
    if (tableBody) {
      tableBody.innerHTML = "";
      forecastData.forEach(item => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${item.date}</td>
          <td>${item.temp.toFixed(1)}</td>
          <td>${item.minTemp.toFixed(1)}</td>
          <td>${item.maxTemp.toFixed(1)}</td>
          <td>${item.humidity.toFixed(1)}</td>
          <td>${item.windSpeed.toFixed(1)}</td>
        `;
        tableBody.appendChild(row);
      });
    }

    console.log(`✅ Forecast OK: ${period}, source=${data.source}, points=${forecast.length}`);

  } catch (err) {
    console.warn("⚠ Forecast failed – fallback:", err.message);
    const length = { '7d': 7, '14d': 14, '30d': 30 }[period];
    const labels = Array.from({ length }, (_, i) => `Day ${i + 1}`);
    const temps  = labels.map(() => (22 + Math.random() * 5).toFixed(1));
    const hums   = labels.map(() => (40 + Math.random() * 20).toFixed(1));
    const winds  = labels.map(() => (5 + Math.random() * 2).toFixed(1));
    const minTemps = temps.map(t => t - 1);
    const maxTemps = temps.map(t => Number(t) + 1);

    chart.data.labels = labels;
    chart.data.datasets[0].data = temps;
    chart.data.datasets[1].data = hums;
    chart.data.datasets[2].data = winds;
    if (chart.data.datasets.length < 5) {
      chart.data.datasets.push({
        label: "Max Temp (°C)",
        data: maxTemps,
        borderColor: "rgba(255,150,0,1)",
        backgroundColor: "rgba(255,150,0,0)",
        borderDash: [5,5],
        fill: false,
      });
      chart.data.datasets.push({
        label: "Min Temp (°C)",
        data: minTemps,
        borderColor: "rgba(0,180,255,1)",
        backgroundColor: "rgba(0,180,255,0)",
        borderDash: [3,3],
        fill: false,
      });
    } else {
      chart.data.datasets[3].data = maxTemps;
      chart.data.datasets[4].data = minTemps;
    }

    chart.options.plugins.title.text =
      `Forecast (${period}) – ${city || "Mock City"} [fallback]`;
    chart.update();
  }
}




// ====================== 🌡 Live Temperature ======================
citySelect.value = citySelect.value || "Tehran";

async function simulateLiveTemp(city = null) {
  // پاک‌سازی داده‌های قبلی
  chart.data.labels = [];
  chart.data.datasets.forEach(ds => ds.data = []);
  chart.options.plugins.title.text = city
    ? `Live Weather – ${city}`
    : `Live Weather – Mock City`;
  chart.update();

  if (window.liveInterval) clearInterval(window.liveInterval);

  window.liveInterval = setInterval(async () => {
    try {
      // 📡 دریافت از API زنده
      const res = await fetch(`/api/weather/current?city=${encodeURIComponent(city)}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data.temp === undefined) throw new Error("Invalid JSON");

      // استخراج داده‌ها از پاسخ API
      const now   = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const temp  = data.temp.toFixed(1);
      const hum   = (data.humidity ?? (40 + Math.random() * 20)).toFixed(1);
      const wind  = (data.windSpeed ?? (4 + Math.random() * 3)).toFixed(1);

      // افزودن به چارت
      chart.data.labels.push(now);
      chart.data.datasets[0].data.push(temp);  // Temperature
      chart.data.datasets[1].data.push(hum);   // Humidity
      chart.data.datasets[2].data.push(wind);  // Wind

      // محدودسازی طول داده‌ها برای نمای زنده
      if (chart.data.labels.length > 10) {
        chart.data.labels.shift();
        chart.data.datasets.forEach(ds => ds.data.shift());
      }

      chart.update();

      console.log(`🌡 ${data.city}: ${temp}°C | 💧 ${hum}% | 🌬 ${wind} km/h (source: ${data.source})`);

    } catch (err) {
      // ⚠️ حالت fallback، یعنی وقتی API قطع باشد
      console.warn("⚠ Live API failed, using fallback:", err.message);

      const now  = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const temp = (22 + Math.random() * 6).toFixed(1);
      const hum  = (40 + Math.random() * 25).toFixed(1);
      const wind = (4 + Math.random() * 3).toFixed(1);

      chart.data.labels.push(now);
      chart.data.datasets[0].data.push(temp);
      chart.data.datasets[1].data.push(hum);
      chart.data.datasets[2].data.push(wind);

      if (chart.data.labels.length > 10) {
        chart.data.labels.shift();
        chart.data.datasets.forEach(ds => ds.data.shift());
      }

      chart.update();

      console.log(`🌡 [FB] ${city || 'Mock City'}: ${temp}°C | 💧 ${hum}% | 🌬 ${wind} km/h`);
    }
  }, 3000);
}






// ====================== ⚡ Event Bindings ======================
document.querySelectorAll('.forecast-btn').forEach(btn =>
  btn.addEventListener('click', () => simulateForecast(btn.dataset.period, citySelect.value))
);
document.getElementById('liveTempBtn').addEventListener('click', () =>
  simulateLiveTemp(citySelect.value)
);

citySelect.addEventListener('change', () => {
  if (citySelect.value) simulateForecast('30d', citySelect.value);
});

// بارگذاری اولیه
simulateForecast('30d', 'Tehran');


// ====================== 📱 Responsive Resize ======================
window.addEventListener('resize', () => {
  const containerWidth = document.querySelector('.dashboard').offsetWidth;
  const newAspectRatio =
    containerWidth < 400 ? 0.8
      : containerWidth < 700 ? 1.1
      : containerWidth < 1000 ? 1.6
      : 2.0;

  chart.options.maintainAspectRatio = true;
  chart.options.aspectRatio = newAspectRatio;
  chart.resize();
});


// ===================== 📤 دکمه خروجی اکسل =====================
document.getElementById('exportExcel').addEventListener('click', function () {
  // پیدا کردن جدول HTML بر اساس ID
  var table = document.getElementById('weatherTable');

  // تبدیل جدول HTML به Sheet اکسل
  var workbook = XLSX.utils.table_to_book(table, { sheet: "Weather Data" });
  var worksheet = workbook.Sheets["Weather Data"];

  // ✅ تنظیم خودکار عرض ستون‌ها (رفع #####)
  var range = XLSX.utils.decode_range(worksheet["!ref"]);
  var colWidths = [];

  for (let c = range.s.c; c <= range.e.c; ++c) {
    let maxWidth = 10; // حداقل عرض پیش‌فرض
    for (let r = range.s.r; r <= range.e.r; ++r) {
      let cellAddress = XLSX.utils.encode_cell({ r, c });
      let cell = worksheet[cellAddress];
      if (!cell || !cell.v) continue;

      // طول رشته سلول
      let length = cell.v.toString().length;
      if (length > maxWidth) maxWidth = length;
    }
    colWidths.push({ wch: maxWidth + 2 }); // کمی حاشیه اضافه برای زیبایی
  }

  worksheet["!cols"] = colWidths;

  const uniformWidth = Math.max(...colWidths.map(c => c.wch));
  worksheet["!cols"] = colWidths.map(() => ({ wch: uniformWidth }));


  // ذخیره به صورت فایل اکسل
  XLSX.writeFile(workbook, 'ThermoStream_Data.xlsx');
});


// ===================== 📋 پر کردن جدول HTML =====================
// const tableBody = document.querySelector("#weatherTable tbody");
// tableBody.innerHTML = ""; // پاک کردن محتواهای قبلی

// forecastData.forEach(item => {
//   const row = document.createElement("tr");
//   row.innerHTML = `
//     <td>${item.date}</td>
//     <td>${item.temp_c}</td>
//     <td>${item.humidity}</td>
//     <td>${item.wind_kph}</td>
//   `;
//   tableBody.appendChild(row);
// });

// ===================== 📋 پر کردن جدول HTML =====================
const table = document.querySelector("#weatherTable");

// اگر سرفصل‌های جدول ناقص‌اند (مثلاً دو سلول خالی)، درستش کن
if (!table.tHead || table.tHead.rows[0].cells.length < 6) {
  table.innerHTML = `
    <thead style="background-color:#f6f7fb;">
      <tr>
        <th>Date</th>
        <th>Temperature (°C)</th>
        <th>Min Temp (°C)</th>
        <th>Max Temp (°C)</th>
        <th>Humidity (%)</th>
        <th>Wind Speed (km/h)</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;
}

const tableBody = table.querySelector("tbody");
tableBody.innerHTML = ""; // پاک کردن محتواهای قبلی

forecastData.forEach(item => {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${item.date}</td>
    <td>${item.temp_c}</td>
    <td>${item.minTemp?.toFixed?.(1) ?? "-"}</td>
    <td>${item.maxTemp?.toFixed?.(1) ?? "-"}</td>
    <td>${item.humidity}</td>
    <td>${item.wind_kph}</td>
  `;
  tableBody.appendChild(row);
});
