// <!-- <!DOCTYPE html>
// <html lang="en">
// <head>
//   <meta charset="UTF-8" />
//   <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//   <title>ThermoStream Dashboard</title>
//   <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
//   <style>
//     body {
//       font-family: "Inter", sans-serif;
//       background: linear-gradient(135deg, #eaf3ff, #f8fbff);
//       min-height: 100vh;
//       margin: 0;
//       display: flex;
//       align-items: center;
//       justify-content: center;
//     }
//     .dashboard {
//       background: rgba(255, 255, 255, 0.96);
//       box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
//       border-radius: 18px;
//       padding: 40px;
//       width: 90%;
//       max-width: 1000px;
//       text-align: center;
//       backdrop-filter: blur(20px);
//     }
//     h1 {
//       color: #1a3e6f;
//       margin-bottom: 25px;
//       font-size: 1.9rem;
//     }
//     canvas {
//       display: block;
//       margin: 0 auto;
//       width: 1000px;
//       height: 440px;
//     }
//     .buttons {
//       margin-top: 25px;
//       display: flex;
//       justify-content: center;
//       flex-wrap: wrap;
//       gap: 10px;
//     }
//     button {
//       border: none;
//       outline: none;
//       padding: 10px 18px;
//       border-radius: 8px;
//       color: white;
//       font-weight: 600;
//       font-size: 15px;
//       cursor: pointer;
//       transition: all 0.2s ease;
//     }
//     .forecast-btn {
//       background-color: #007bff;
//     }
//     .forecast-btn:hover {
//       background-color: #005fcc;
//       transform: translateY(-1px);
//     }
//     #liveTempBtn {
//       background-color: #28a745;
//     }
//     #liveTempBtn:hover {
//       background-color: #1f7d37;
//       transform: translateY(-1px);
//     }
//     #citySelect {
//       padding: 10px 14px;
//       border-radius: 8px;
//       border: none;
//       font-weight: 600;
//       font-size: 15px;
//       color: #fff;
//       background-color: #007bff;
//       cursor: pointer;
//       transition: all 0.2s ease;
//     }
//     #citySelect:hover {
//       background-color: #005fcc;
//     }
//     #citySelect option {
//       color: #000;
//     }
//   </style>
// </head>
// <body>
//   <div class="dashboard">
//     <h1>🌡️ ThermoStream – Weather Dashboard</h1>
//     <canvas id="weatherChart" width="1000" height="440"></canvas>
//     <div class="buttons">
//       <button class="forecast-btn" data-period="1w">1 Week</button>
//       <button class="forecast-btn" data-period="1m">1 Month</button>
//       <button class="forecast-btn" data-period="3m">3 Months</button>
//       <button class="forecast-btn" data-period="6m">6 Months</button>
//       <button id="liveTempBtn">Live Temp</button>
//       <select id="citySelect">
//         <option value="" disabled selected>Select City</option>
//       </select>
//     </div>
//   </div>
//   <script src="dashboard.js"></script>
// </body>
// </html>



///////////////// file asli html.css //////////////////////////////
// <!DOCTYPE html>
// <html lang="en">
// <head>
//   <meta charset="UTF-8" />
//   <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//   <title>ThermoStream Dashboard</title>
//   <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
//   <style>
//     body {
//       font-family: "Inter", sans-serif;
//       background: linear-gradient(135deg, #eaf3ff, #f8fbff);
//       min-height: 100vh;
//       margin: 0;
//       display: flex;
//       align-items: center;
//       justify-content: center;
//     }
//     .dashboard {
//       background: rgba(255, 255, 255, 0.96);
//       box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
//       border-radius: 18px;
//       padding: 40px;
//       width: 90%;
//       max-width: 1000px;
//       text-align: center;
//       backdrop-filter: blur(20px);
//     }
//     h1 {
//       color: #1a3e6f;
//       margin-bottom: 25px;
//       font-size: 1.9rem;
//     }
//     canvas {
//       display: block;
//       margin: 0 auto;
//       width: 1000px;
//       height: 440px;
//     }
//     .buttons {
//       margin-top: 25px;
//       display: flex;
//       justify-content: center;
//       flex-wrap: wrap;
//       gap: 10px;
//     }
//     /* From Uiverse.io by alexroumi */
//     .buttons button {
//       padding: 15px 25px;
//       border: unset;
//       border-radius: 15px;
//       color: #212121;
//       z-index: 1;
//       background: #e8e8e8;
//       position: relative;
//       font-weight: 1000;
//       font-size: 17px;
//       -webkit-box-shadow: 4px 8px 19px -3px rgba(0,0,0,0.27);
//       box-shadow: 4px 8px 19px -3px rgba(0,0,0,0.27);
//       transition: all 250ms;
//       overflow: hidden;
//       cursor: pointer;
//     }
//     .buttons button::before {
//       content: "";
//       position: absolute;
//       top: 0;
//       left: 0;
//       height: 100%;
//       width: 0;
//       border-radius: 15px;
//       background-color: #212121; /* پیش‌فرض */
//       z-index: -1;
//       -webkit-box-shadow: 4px 8px 19px -3px rgba(0,0,0,0.27);
//       box-shadow: 4px 8px 19px -3px rgba(0,0,0,0.27);
//       transition: all 250ms;
//     }
//     .buttons button:hover {
//       color: #e8e8e8;
//     }
//     .buttons button:hover::before {
//       width: 100%;
//     }
//     /* رنگ‌های اختصاصی برای دکمه‌ها */
//     .forecast-btn::before {
//       background-color: #007bff;
//     }
//     #liveTempBtn::before {
//       background-color: #28a745;
//     }
//     /* Dropdown */
//     #citySelect {
//       padding: 15px 25px;
//       border-radius: 15px;
//       border: none;
//       font-weight: 1000;
//       font-size: 17px;
//       color: #212121;
//       background: #e8e8e8;
//       -webkit-box-shadow: 4px 8px 19px -3px rgba(0,0,0,0.27);
//       box-shadow: 4px 8px 19px -3px rgba(0,0,0,0.27);
//       transition: all 250ms;
//     }
//     #citySelect:hover {
//       background-color: #d0d0d0;
//     }
//     #citySelect option {
//       color: #000;
//     }


    
//   </style>
// </head>
// <body>
//   <div class="dashboard">
//     <h1>🌡️ ThermoStream – Weather Dashboard</h1>
//     <canvas id="weatherChart" width="1000" height="440"></canvas>
//     <div class="buttons">
//       <button class="forecast-btn" data-period="1w">1 Week</button>
//       <button class="forecast-btn" data-period="1m">1 Month</button>
//       <button class="forecast-btn" data-period="3m">3 Months</button>
//       <button class="forecast-btn" data-period="6m">6 Months</button>
//       <button id="liveTempBtn">Live Temp</button>
//       <select id="citySelect">
//         <option value="" disabled selected>Select City</option>
//       </select>
//     </div>
//   </div>
//   <script src="dashboard.js"></script>
// </body>
// </html>


//////////////////////////////////////////////////////////////



    // <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
    //     stroke-linecap="round" stroke-linejoin="round">
    // <circle cx="12" cy="10" r="3"></circle>
    // <path d="M12 2a8 8 0 0 1 8 8c0 5.25-8 12-8 12S4 15.25 4 10a8 8 0 0 1 8-8z"></path>
    // </svg> 



    // <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <title></title> <g id="Complete"> <g id="arrow-down"> <g> <polyline data-name="Right" fill="none" id="Right-2" points="7 16.4 12 21.5 17 16.4" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></polyline> <line fill="none" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="12" x2="12" y1="2.5" y2="19.2"></line> </g> </g> </g> </g>
    // </svg>








    // 30 شهر اصلی ایران
// const iranCities = [
//   "Tehran", "Mashhad", "Isfahan", "Karaj", "Shiraz", "Tabriz", "Ahvaz",
//   "Qom", "Kermanshah", "Urmia", "Rasht", "Zahedan", "Hamadan",
//   "Kerman", "Yazd", "Arak", "Bandar Abbas", "Sanandaj", "Khorramabad",
//   "Gorgan", "Sari", "Semnan", "Birjand", "Qazvin", "Ilam",
//   "Bojnord", "Shahrekord", "Zanjan", "Mahabad", "Bushehr", "Khorramshahr"
// ];

// // پر کردن dropdown
// const citySelect = document.getElementById('citySelect');
// iranCities.forEach(city => {
//   const opt = document.createElement('option');
//   opt.value = city;
//   opt.textContent = city;
//   citySelect.appendChild(opt);
// });

// const ctx = document.getElementById('weatherChart').getContext('2d');
// const gradient = ctx.createLinearGradient(0, 0, 0, 400);
// gradient.addColorStop(0, 'rgba(0,123,255,0.25)');
// gradient.addColorStop(1, 'rgba(0,123,255,0)');

// const chart = new Chart(ctx, {
//   type: 'line',
//   data: {
//     labels: [],
//     datasets: [{
//       label: 'Temperature (°C)',
//       data: [],
//       borderColor: '#007bff',
//       backgroundColor: gradient,
//       fill: true,
//       tension: 0.35,
//       borderWidth: 2.2,
//       pointRadius: 3,
//       pointHoverRadius: 6,
//       pointBackgroundColor: '#007bff',
//     }],
//   },
//   options: {
//     responsive: true,
//     maintainAspectRatio: true,
//     aspectRatio: 2.2,
//     scales: {
//       x: { title: { display: true, text: 'Time' }, grid: { color: 'rgba(0,0,0,0.06)' }, ticks: { color: '#333' } },
//       y: { title: { display: true, text: 'Temperature (°C)' }, beginAtZero: false, grid: { color: 'rgba(0,0,0,0.08)' }, ticks: { color: '#333' } },
//     },
//     plugins: {
//       title: { display: true, text: 'Select a city to start...' },
//       legend: { display: true, position: 'bottom' },
//       tooltip: { enabled: true, mode: 'index', intersect: false },
//     },
//     animation: { duration: 900, easing: 'easeOutQuart' },
//   },
// });

// // شبیه‌سازی داده
// function simulateForecast(period, city = null) {
//   const base = 24 + Math.random() * 4;
//   const length = { '1w': 7, '1m': 30, '3m': 90, '6m': 180 }[period] || 30;
//   const labels = Array.from({ length }, (_, i) => `Day ${i + 1}`);
//   const values = labels.map(() => (base + (Math.random() - 0.5) * 3).toFixed(1));

//   chart.data.labels = labels;
//   chart.data.datasets[0].data = values;
//   chart.options.plugins.title.text = city ? `Temperature Forecast – ${city}` : `Temperature Forecast – Mock Data`;
//   chart.update();

//   console.log(`✅ Forecast: ${period} for ${city || 'Mock City'} (${length} points)`);
// }

// // دمای زنده Mock
// function simulateLiveTemp(city = null) {
//   const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
//   const temp = (22 + Math.random() * 6).toFixed(1);

//   chart.data.labels.push(now);
//   chart.data.datasets[0].data.push(temp);
//   if (chart.data.labels.length > 25) {
//     chart.data.labels.shift();
//     chart.data.datasets[0].data.shift();
//   }

//   chart.options.plugins.title.text = city ? `Live Temperature – ${city}` : `Live Temperature – Mock City`;
//   chart.update();

//   console.log(`🌡 Live Temp: ${temp}°C in ${city || 'Mock City'}`);
// }

// // رویداد دکمه‌ها
// document.querySelectorAll('.forecast-btn').forEach(btn =>
//   btn.addEventListener('click', () => simulateForecast(btn.dataset.period, citySelect.value))
// );
// document.getElementById('liveTempBtn').addEventListener('click', () => simulateLiveTemp(citySelect.value));

// // رویداد تغییر شهر
// citySelect.addEventListener('change', () => {
//   if (citySelect.value) simulateForecast('1m', citySelect.value);
// });

// // بارگذاری اولیه
// simulateForecast('1m');




// // --- Responsive Chart Resize ---
// window.addEventListener('resize', () => {
//   const containerWidth = document.querySelector('.dashboard').offsetWidth;
//   const newAspectRatio =
//     // containerWidth < 700 ? 1.0 : containerWidth < 1000 ? 1.6 : 2.0;
//   containerWidth < 400 ? 0.8   // 📱 موبایل خیلی کوچیک → نمودار بلندتر و واضح‌تر
//   : containerWidth < 700 ? 1.1 // 📱 موبایل‌های معمولی
//   : containerWidth < 1000 ? 1.6 // 💻 تبلت
//   : 2.0;    

//   chart.options.maintainAspectRatio = true;
//   chart.options.aspectRatio = newAspectRatio;
//   chart.resize(); // بروزرسانی ابعاد چارت
// });










///////////////////////// dshboard ////////////////////////////////////////////

// 🌡 نمایش خودکار دادهٔ زنده فقط در حالت Live
// function simulateLiveTemp(city = null) {
//   // ریست کامل داده‌ها
//   chart.data.labels = [];
//   chart.data.datasets[0].data = [];
//   chart.options.plugins.title.text = city
//     ? `Live Temperature – ${city}`
//     : `Live Temperature – Mock City`;
//   chart.update();

//   // لغو interval قبلی برای جلوگیری از تکرار
//   if (window.liveInterval) clearInterval(window.liveInterval);

//   // شروع جریان لایو
//   window.liveInterval = setInterval(() => {
//     const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
//     const temp = (22 + Math.random() * 6).toFixed(1);

//     chart.data.labels.push(now);
//     chart.data.datasets[0].data.push(temp);

//     // حداکثر 10 نقطه آخر نگه داشته شود
//     if (chart.data.labels.length > 10) {
//       chart.data.labels.shift();
//       chart.data.datasets[0].data.shift();
//     }

//     chart.update();
//     console.log(`🌡 Live Temp: ${temp}°C in ${city || 'Mock City'}`);
//   }, 3000);
// }



// // ===========================
// //  ThermoStream Dashboard JS
// // ===========================

// const ctx = document.getElementById('weatherChart').getContext('2d');

// // --- رنگ گرادینت برای ظاهری نرم‌تر
// const gradient = ctx.createLinearGradient(0, 0, 0, 400);
// gradient.addColorStop(0, 'rgba(0,123,255,0.25)');
// gradient.addColorStop(1, 'rgba(0,123,255,0)');

// // --- تنظیم چارت
// const chart = new Chart(ctx, {
//   type: 'line',
//   data: {
//     labels: [],
//     datasets: [
//       {
//         label: 'Temperature (°C)',
//         data: [],
//         borderColor: '#007bff',
//         backgroundColor: gradient,
//         fill: true,
//         tension: 0.35, // نرم بودن خطوط
//         borderWidth: 2.2,
//         pointRadius: 3,
//         pointHoverRadius: 6,
//         pointBackgroundColor: '#007bff',
//       },
//     ],
//   },
//   options: {
//     responsive: true,
//     maintainAspectRatio: true, // ✅ نسبت حفظ می‌شود
//     aspectRatio: 2.2,          // ✅ عرض به ارتفاع
//     scales: {
//       x: {
//         title: { display: true, text: 'Time' },
//         grid: { color: 'rgba(0,0,0,0.06)' },
//         ticks: { color: '#333' },
//       },
//       y: {
//         title: { display: true, text: 'Temperature (°C)' },
//         beginAtZero: false,
//         grid: { color: 'rgba(0,0,0,0.08)' },
//         ticks: { color: '#333' },
//       },
//     },
//     plugins: {
//       legend: { display: true, position: 'bottom' },
//       tooltip: { enabled: true, mode: 'index', intersect: false },
//     },
//     animation: {
//       duration: 900,
//       easing: 'easeOutQuart',
//     },
//   },
// });

// // --- شبیه‌سازی Forecast مستقل
// function simulateForecast(period) {
//   const base = 24 + Math.random() * 4;
//   const length = { '1w': 7, '1m': 30, '3m': 90, '6m': 180 }[period] || 30;

//   const labels = Array.from({ length }, (_, i) => `Day ${i + 1}`);
//   const values = labels.map(() => (base + (Math.random() - 0.5) * 3).toFixed(1));

//   chart.data.labels = labels;
//   chart.data.datasets[0].data = values;
//   chart.update();
//   console.log(`✅ Forecast: ${period} (${length} points)`);
// }

// // --- شبیه‌سازی دمای لحظه‌ای
// function simulateLiveTemp() {
//   const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
//   const temp = (22 + Math.random() * 6).toFixed(1);

//   chart.data.labels.push(now);
//   chart.data.datasets[0].data.push(temp);

//   if (chart.data.labels.length > 25) {
//     chart.data.labels.shift();
//     chart.data.datasets[0].data.shift();
//   }
//   chart.update();
//   console.log(`🌡 Live Temp: ${temp}°C`);
// }

// // --- رویداد دکمه‌ها
// document.querySelectorAll('.forecast-btn').forEach((btn) =>
//   btn.addEventListener('click', () => simulateForecast(btn.dataset.period))
// );
// document.getElementById('liveTempBtn').addEventListener('click', simulateLiveTemp);

// // --- بارگذاری اولیه
// simulateForecast('1m');





// // 30 شهر اصلی ایران
// const iranCities = [
//   "Tehran", "Mashhad", "Isfahan", "Karaj", "Shiraz", "Tabriz", "Ahvaz",
//   "Qom", "Kermanshah", "Urmia", "Rasht", "Zahedan", "Hamadan",
//   "Kerman", "Yazd", "Arak", "Bandar Abbas", "Sanandaj", "Khorramabad",
//   "Gorgan", "Sari", "Semnan", "Birjand", "Qazvin", "Ilam",
//   "Bojnord", "Shahrekord", "Zanjan", "Mahabad", "Bushehr", "Khorramshahr"
// ];

// // پر کردن dropdown
// const citySelect = document.getElementById('citySelect');
// iranCities.forEach(city => {
//   const opt = document.createElement('option');
//   opt.value = city;
//   opt.textContent = city;
//   citySelect.appendChild(opt);
// });

// const ctx = document.getElementById('weatherChart').getContext('2d');
// const gradient = ctx.createLinearGradient(0, 0, 0, 400);
// gradient.addColorStop(0, 'rgba(0,123,255,0.25)');
// gradient.addColorStop(1, 'rgba(0,123,255,0)');

// const chart = new Chart(ctx, {
//   type: 'line',
//   data: {
//     labels: [],
//     datasets: [{
//       label: 'Temperature (°C)',
//       data: [],
//       borderColor: '#007bff',
//       backgroundColor: gradient,
//       fill: true,
//       tension: 0.35,
//       borderWidth: 2.2,
//       pointRadius: 3,
//       pointHoverRadius: 6,
//       pointBackgroundColor: '#007bff',
//     }],
//   },
//   options: {
//     responsive: true,
//     maintainAspectRatio: true,
//     aspectRatio: 2.2,
//     scales: {
//       x: { title: { display: true, text: 'Time' }, grid: { color: 'rgba(0,0,0,0.06)' }, ticks: { color: '#333' } },
//       y: { title: { display: true, text: 'Temperature (°C)' }, beginAtZero: false, grid: { color: 'rgba(0,0,0,0.08)' }, ticks: { color: '#333' } },
//     },
//     plugins: {
//       title: { display: true, text: 'Select a city to start...' },
//       legend: { display: true, position: 'bottom' },
//       tooltip: { enabled: true, mode: 'index', intersect: false },
//     },
//     animation: { duration: 900, easing: 'easeOutQuart' },
//   },
// });

// // شبیه‌سازی داده
// function simulateForecast(period, city = null) {
//   const base = 24 + Math.random() * 4;
//   const length = { '7d': 7, '15d': 15, '30d': 30 }[period] || 30; // ✅ اصلاح‌شده فقط برای 3 حالت اصلی
//   const labels = Array.from({ length }, (_, i) => `Day ${i + 1}`);
//   const values = labels.map(() => (base + (Math.random() - 0.5) * 3).toFixed(1));

//   chart.data.labels = labels;
//   chart.data.datasets[0].data = values;
//   chart.options.plugins.title.text = city ? `Temperature Forecast – ${city}` : `Temperature Forecast – Mock Data`;
//   chart.update();

//   console.log(`✅ Forecast: ${period} for ${city || 'Mock City'} (${length} points)`);
// }

// // 🌡 نمایش خودکار دادهٔ زنده (Real-Time Live)
// function simulateLiveTemp(city = null) {
//   // ریست داده‌ها فقط یکبار در شروع
//   chart.data.labels = [];
//   chart.data.datasets[0].data = [];
//   chart.options.plugins.title.text = city
//     ? `Live Temperature – ${city}`
//     : `Live Temperature – Mock City`;
//   chart.update();

//   // اگر قبلاً interval فعال بوده، لغوش کن (برای جلوگیری از چندتا لایو همزمان)
//   if (window.liveInterval) clearInterval(window.liveInterval);

//   // هر 3 ثانیه یه دمای جدید تولید می‌کنیم و به نمودار اضافه می‌کنیم
//   window.liveInterval = setInterval(() => {
//     const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
//     const temp = (22 + Math.random() * 6).toFixed(1);

//     // اضافه به داده‌های چارت
//     chart.data.labels.push(now);
//     chart.data.datasets[0].data.push(temp);

//     // فقط 10 نقطهٔ آخر رو نگه دار (افکت حرکت نمودار جلو)
//     if (chart.data.labels.length > 10) {
//       chart.data.labels.shift();
//       chart.data.datasets[0].data.shift();
//     }

//     chart.update();
//     console.log(`🌡 Live Temp: ${temp}°C in ${city || 'Mock City'}`);
//   }, 3000); // هر 3 ثانیه
// }

// // رویداد دکمه‌ها
// document.querySelectorAll('.forecast-btn').forEach(btn =>
//   btn.addEventListener('click', () => simulateForecast(btn.dataset.period, citySelect.value))
// );
// document.getElementById('liveTempBtn').addEventListener('click', () => simulateLiveTemp(citySelect.value));

// // رویداد تغییر شهر
// citySelect.addEventListener('change', () => {
//   if (citySelect.value) simulateForecast('1m', citySelect.value);
// });

// // بارگذاری اولیه
// simulateForecast('1m');




// // --- Responsive Chart Resize ---
// window.addEventListener('resize', () => {
//   const containerWidth = document.querySelector('.dashboard').offsetWidth;
//   const newAspectRatio =
//     // containerWidth < 700 ? 1.0 : containerWidth < 1000 ? 1.6 : 2.0;
//   containerWidth < 400 ? 0.8   // 📱 موبایل خیلی کوچیک → نمودار بلندتر و واضح‌تر
//   : containerWidth < 700 ? 1.1 // 📱 موبایل‌های معمولی
//   : containerWidth < 1000 ? 1.6 // 💻 تبلت
//   : 2.0;    

//   chart.options.maintainAspectRatio = true;
//   chart.options.aspectRatio = newAspectRatio;
//   chart.resize(); // بروزرسانی ابعاد چارت
// });






//////////////// dashboard.js ///////////////////

// 30 شهر اصلی ایران
// const iranCities = [
//   "Tehran", "Mashhad", "Isfahan", "Karaj", "Shiraz", "Tabriz", "Ahvaz",
//   "Qom", "Kermanshah", "Urmia", "Rasht", "Zahedan", "Hamadan",
//   "Kerman", "Yazd", "Arak", "Bandar Abbas", "Sanandaj", "Khorramabad",
//   "Gorgan", "Sari", "Semnan", "Birjand", "Qazvin", "Ilam",
//   "Bojnord", "Shahrekord", "Zanjan", "Mahabad", "Bushehr", "Khorramshahr"
// ];

// // پر کردن dropdown
// const citySelect = document.getElementById('citySelect');
// iranCities.forEach(city => {
//   const opt = document.createElement('option');
//   opt.value = city;
//   opt.textContent = city;
//   citySelect.appendChild(opt);
// });

// const ctx = document.getElementById('weatherChart').getContext('2d');
// const gradient = ctx.createLinearGradient(0, 0, 0, 400);
// gradient.addColorStop(0, 'rgba(0,123,255,0.25)');
// gradient.addColorStop(1, 'rgba(0,123,255,0)');

// const chart = new Chart(ctx, {
//   type: 'line',
//   data: {
//     labels: [],
//     datasets: [{
//       label: 'Temperature (°C)',
//       data: [],
//       borderColor: '#007bff',
//       backgroundColor: gradient,
//       fill: true,
//       tension: 0.35,
//       borderWidth: 2.2,
//       pointRadius: 3,
//       pointHoverRadius: 6,
//       pointBackgroundColor: '#007bff',
//     }],
//   },
//   options: {
//     responsive: true,
//     maintainAspectRatio: true,
//     aspectRatio: 2.2,
//     scales: {
//       x: { title: { display: true, text: 'Time' }, grid: { color: 'rgba(0,0,0,0.06)' }, ticks: { color: '#333' } },
//       y: { title: { display: true, text: 'Temperature (°C)' }, beginAtZero: false, grid: { color: 'rgba(0,0,0,0.08)' }, ticks: { color: '#333' } },
//     },
//     plugins: {
//       title: { display: true, text: 'Select a city to start...' },
//       legend: { display: true, position: 'bottom' },
//       tooltip: { enabled: true, mode: 'index', intersect: false },
//     },
//     animation: { duration: 900, easing: 'easeOutQuart' },
//   },
// });

// // شبیه‌سازی داده پیش‌بینی
// function simulateForecast(period, city = null) {
//   // ✅ توقف لایو اگر فعال است
//   if (window.liveInterval) {
//     clearInterval(window.liveInterval);
//     window.liveInterval = null;
//   }

//   const base = 24 + Math.random() * 4;
//   const length = { '7d': 7, '15d': 15, '30d': 30 }[period] || 30; 
//   const labels = Array.from({ length }, (_, i) => `Day ${i + 1}`);
//   const values = labels.map(() => (base + (Math.random() - 0.5) * 3).toFixed(1));

//   chart.data.labels = labels;
//   chart.data.datasets[0].data = values;
//   chart.options.plugins.title.text = city ? `Temperature Forecast – ${city}` : `Temperature Forecast – Mock Data`;
//   chart.update();

//   console.log(`✅ Forecast: ${period} for ${city || 'Mock City'} (${length} points)`);
// }

// // 🌡 نمایش خودکار دادهٔ زنده فقط در حالت Live
// function simulateLiveTemp(city = null) {
//   // ریست کامل داده‌ها
//   chart.data.labels = [];
//   chart.data.datasets[0].data = [];
//   chart.options.plugins.title.text = city
//     ? `Live Temperature – ${city}`
//     : `Live Temperature – Mock City`;
//   chart.update();

//   // لغو interval قبلی برای جلوگیری از تکرار
//   if (window.liveInterval) clearInterval(window.liveInterval);

//   // شروع جریان لایو
//   window.liveInterval = setInterval(() => {
//     const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
//     const temp = (22 + Math.random() * 6).toFixed(1);

//     chart.data.labels.push(now);
//     chart.data.datasets[0].data.push(temp);

//     // حداکثر 10 نقطه آخر نگه داشته شود
//     if (chart.data.labels.length > 10) {
//       chart.data.labels.shift();
//       chart.data.datasets[0].data.shift();
//     }

//     chart.update();
//     console.log(`🌡 Live Temp: ${temp}°C in ${city || 'Mock City'}`);
//   }, 3000);
// }






// // رویداد دکمه‌ها
// document.querySelectorAll('.forecast-btn').forEach(btn =>
//   btn.addEventListener('click', () => simulateForecast(btn.dataset.period, citySelect.value))
// );
// document.getElementById('liveTempBtn').addEventListener('click', () => simulateLiveTemp(citySelect.value));

// // رویداد تغییر شهر
// citySelect.addEventListener('change', () => {
//   if (citySelect.value) simulateForecast('1m', citySelect.value);
// });

// // بارگذاری اولیه
// simulateForecast('1m');

// // --- Responsive Chart Resize ---
// window.addEventListener('resize', () => {
//   const containerWidth = document.querySelector('.dashboard').offsetWidth;
//   const newAspectRatio =
//     containerWidth < 400 ? 0.8   // 📱 موبایل خیلی کوچیک
//     : containerWidth < 700 ? 1.1 // 📱 موبایل معمولی
//     : containerWidth < 1000 ? 1.6 // 💻 تبلت
//     : 2.0;    

//   chart.options.maintainAspectRatio = true;
//   chart.options.aspectRatio = newAspectRatio;
//   chart.resize();
// });



///////////////////////////////////////////////////////////////////////////////////////


// 🌡 نسخه واقعی (با fallback)
// async function simulateLiveTemp(city = null) {
//   chart.data.labels = [];
//   chart.data.datasets[0].data = [];
//   chart.options.plugins.title.text = city
//     ? `Live Temperature – ${city}`
//     : `Live Temperature – Mock City`;
//   chart.update();

//   if (window.liveInterval) clearInterval(window.liveInterval);

//   window.liveInterval = setInterval(async () => {
//     try {
//       const res = await fetch(`/api/weather/current?city=${encodeURIComponent(city)}`);
//       if (!res.ok) throw new Error(`HTTP ${res.status}`);
//       const data = await res.json();
//       if (!data || data.temp === undefined) throw new Error("Invalid JSON");

//       const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
//       const temp = data.temp.toFixed(1);

//       chart.data.labels.push(now);
//       chart.data.datasets[0].data.push(temp);
//       if (chart.data.labels.length > 10) {
//         chart.data.labels.shift();
//         chart.data.datasets[0].data.shift();
//       }
//       chart.update();

//       console.log(`🌡 Live Temp: ${temp}°C in ${data.city} (source: ${data.source})`);
//     } catch (err) {
//       console.warn("⚠ Live API failed, using fallback:", err.message);

//       const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
//       const temp = (22 + Math.random() * 6).toFixed(1);

//       chart.data.labels.push(now);
//       chart.data.datasets[0].data.push(temp);
//       if (chart.data.labels.length > 10) {
//         chart.data.labels.shift();
//         chart.data.datasets[0].data.shift();
//       }
//       chart.update();

//       console.log(`🌡 [Fallback] Live Temp: ${temp}°C in ${city || 'Mock City'}`);
//     }
//   }, 3000);
// }



/////////////////////////////////// asli ///////////////////////////////////////////////////////////////////////////////////////////



// // 30 شهر اصلی ایران
// const iranCities = [
//   "Tehran", "Mashhad", "Isfahan", "Karaj", "Shiraz", "Tabriz", "Ahvaz",
//   "Qom", "Kermanshah", "Urmia", "Rasht", "Zahedan", "Hamadan",
//   "Kerman", "Yazd", "Arak", "Bandar Abbas", "Sanandaj", "Khorramabad",
//   "Gorgan", "Sari", "Semnan", "Birjand", "Qazvin", "Ilam",
//   "Bojnord", "Shahrekord", "Zanjan", "Mahabad", "Bushehr", "Khorramshahr"
// ];

// // پر کردن dropdown
// const citySelect = document.getElementById('citySelect');
// iranCities.forEach(city => {
//   const opt = document.createElement('option');
//   opt.value = city;
//   opt.textContent = city;
//   citySelect.appendChild(opt);
// });

// const ctx = document.getElementById('weatherChart').getContext('2d');
// const gradient = ctx.createLinearGradient(0, 0, 0, 400);
// gradient.addColorStop(0, 'rgba(0,123,255,0.25)');
// gradient.addColorStop(1, 'rgba(0,123,255,0)');

// const chart = new Chart(ctx, {
//   type: 'line',
//   data: {
//     labels: [],
//     datasets: [{
//       label: 'Temperature (°C)',
//       data: [],
//       borderColor: '#007bff',
//       backgroundColor: gradient,
//       fill: true,
//       tension: 0.35,
//       borderWidth: 2.2,
//       pointRadius: 3,
//       pointHoverRadius: 6,
//       pointBackgroundColor: '#007bff',
//     }],
//   },
//   options: {
//     responsive: true,
//     maintainAspectRatio: true,
//     aspectRatio: 2.2,
//     scales: {
//       x: { title: { display: true, text: 'Time' }, grid: { color: 'rgba(0,0,0,0.06)' }, ticks: { color: '#333' } },
//       y: { title: { display: true, text: 'Temperature (°C)' }, beginAtZero: false, grid: { color: 'rgba(0,0,0,0.08)' }, ticks: { color: '#333' } },
//     },
//     plugins: {
//       title: { display: true, text: 'Select a city to start...' },
//       legend: { display: true, position: 'bottom' },
//       tooltip: { enabled: true, mode: 'index', intersect: false },
//     },
//     animation: { duration: 900, easing: 'easeOutQuart' },
//   },
// });

// // شبیه‌سازی داده پیش‌بینی
// function simulateForecast(period, city = null) {
//   // ✅ توقف لایو اگر فعال است
//   if (window.liveInterval) {
//     clearInterval(window.liveInterval);
//     window.liveInterval = null;
//   }

//   const base = 24 + Math.random() * 4;
//   const length = { '7d': 7, '15d': 15, '30d': 30 }[period] || 30; 
//   const labels = Array.from({ length }, (_, i) => `Day ${i + 1}`);
//   const values = labels.map(() => (base + (Math.random() - 0.5) * 3).toFixed(1));

//   chart.data.labels = labels;
//   chart.data.datasets[0].data = values;
//   chart.options.plugins.title.text = city ? `Temperature Forecast – ${city}` : `Temperature Forecast – Mock Data`;
//   chart.update();

//   console.log(`✅ Forecast: ${period} for ${city || 'Mock City'} (${length} points)`);
// }

// // 🌡 نمایش خودکار دادهٔ زنده فقط در حالت Live
// function simulateLiveTemp(city = null) {
//   // ریست کامل داده‌ها
//   chart.data.labels = [];
//   chart.data.datasets[0].data = [];
//   chart.options.plugins.title.text = city
//     ? `Live Temperature – ${city}`
//     : `Live Temperature – Mock City`;
//   chart.update();

//   // لغو interval قبلی برای جلوگیری از تکرار
//   if (window.liveInterval) clearInterval(window.liveInterval);

//   // شروع جریان لایو
//   window.liveInterval = setInterval(() => {
//     const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
//     const temp = (22 + Math.random() * 6).toFixed(1);

//     chart.data.labels.push(now);
//     chart.data.datasets[0].data.push(temp);

//     // حداکثر 10 نقطه آخر نگه داشته شود
//     if (chart.data.labels.length > 10) {
//       chart.data.labels.shift();
//       chart.data.datasets[0].data.shift();
//     }

//     chart.update();
//     console.log(`🌡 Live Temp: ${temp}°C in ${city || 'Mock City'}`);
//   }, 3000);
// }






// // رویداد دکمه‌ها
// document.querySelectorAll('.forecast-btn').forEach(btn =>
//   btn.addEventListener('click', () => simulateForecast(btn.dataset.period, citySelect.value))
// );
// document.getElementById('liveTempBtn').addEventListener('click', () => simulateLiveTemp(citySelect.value));

// // رویداد تغییر شهر
// citySelect.addEventListener('change', () => {
//   if (citySelect.value) simulateForecast('1m', citySelect.value);
// });

// // بارگذاری اولیه
// simulateForecast('1m');

// // --- Responsive Chart Resize ---
// window.addEventListener('resize', () => {
//   const containerWidth = document.querySelector('.dashboard').offsetWidth;
//   const newAspectRatio =
//     containerWidth < 400 ? 0.8   // 📱 موبایل خیلی کوچیک
//     : containerWidth < 700 ? 1.1 // 📱 موبایل معمولی
//     : containerWidth < 1000 ? 1.6 // 💻 تبلت
//     : 2.0;    

//   chart.options.maintainAspectRatio = true;
//   chart.options.aspectRatio = newAspectRatio;
//   chart.resize();
// });



/////////////////////////////////// asli 1 ///////////////////////////////////////////////////////////////////////////////////////////


const iranCities = [
  "Tehran", "Mashhad", "Isfahan", "Karaj", "Shiraz", "Tabriz", "Ahvaz",
  "Qom", "Kermanshah", "Urmia", "Rasht", "Zahedan", "Hamadan",
  "Kerman", "Yazd", "Arak", "Bandar Abbas", "Sanandaj", "Khorramabad",
  "Gorgan", "Sari", "Semnan", "Birjand", "Qazvin", "Ilam",
  "Bojnord", "Shahrekord", "Zanjan", "Mahabad", "Bushehr", "Khorramshahr"
];

// پر کردن dropdown
const citySelect = document.getElementById('citySelect');
iranCities.forEach(city => {
  const opt = document.createElement('option');
  opt.value = city;
  opt.textContent = city;
  citySelect.appendChild(opt);
});

const ctx = document.getElementById('weatherChart').getContext('2d');
const gradient = ctx.createLinearGradient(0, 0, 0, 400);
gradient.addColorStop(0, 'rgba(0,123,255,0.25)');
gradient.addColorStop(1, 'rgba(0,123,255,0)');

const chart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: [],
    datasets: [{
      label: 'Temperature (°C)',
      data: [],
      borderColor: '#007bff',
      backgroundColor: gradient,
      fill: true,
      tension: 0.35,
      borderWidth: 2.2,
      pointRadius: 3,
      pointHoverRadius: 6,
      pointBackgroundColor: '#007bff',
    }],
  },
  options: {
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: 2.2,
    scales: {
      x: { title: { display: true, text: 'Time' }, grid: { color: 'rgba(0,0,0,0.06)' }, ticks: { color: '#333' } },
      y: { title: { display: true, text: 'Temperature (°C)' }, beginAtZero: false, grid: { color: 'rgba(0,0,0,0.08)' }, ticks: { color: '#333' } },
    },
    plugins: {
      title: { display: true, text: 'Select a city to start...' },
      legend: { display: true, position: 'bottom' },
      tooltip: { enabled: true, mode: 'index', intersect: false },
    },
    animation: { duration: 900, easing: 'easeOutQuart' },
  },
});


// ✅ نسخه واقعی (با fallback)
async function simulateForecast(period, city = null) {
  // اطمینان از توقف لایو قبل از شروع پیش‌بینی
  if (window.liveInterval) {
    clearInterval(window.liveInterval);
    window.liveInterval = null;
  }

  try {
    const res = await fetch(`/api/weather/forecast?city=${encodeURIComponent(city)}&period=${period}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    if (!data || !Array.isArray(data.forecast)) throw new Error("Invalid response structure");

    let forecast = data.forecast.slice(); // داده‌های واقعی WWO
    const labels = forecast.map(f => f.date);
    const temps = forecast.map(f => f.temp);
    
    // ✅ فقط برای حالت 30 روزه — داده‌های کم‌تر از 30 روز رو پر کن
    if (period === "30d" && forecast.length < 30) {
      const missing = 30 - forecast.length;
      let lastDate = new Date(forecast[forecast.length - 1].date);
      let lastTemp = parseFloat(forecast[forecast.length - 1].temp);

      for (let i = 0; i < missing; i++) {
        lastDate.setDate(lastDate.getDate() + 1);
        const drift = (Math.random() - 0.5) * 2.5;
        const newTemp = parseFloat((lastTemp + drift).toFixed(1));
        forecast.push({
          date: lastDate.toISOString().split("T")[0],
          temp: newTemp,
          description: "Simulated extension"
        });
        labels.push(lastDate.toISOString().split("T")[0]);
        temps.push(newTemp);
        lastTemp = newTemp;
      }

      console.log(`🧩 Forecast extended from ${data.forecast.length} → ${forecast.length} days`);
    }

    // 📈 به‌روزرسانی چارت (حتی اگر داده فقط واقعی باشه)
    chart.data.labels = labels;
    chart.data.datasets[0].data = temps;
    chart.options.plugins.title.text = `Forecast (${period}) – ${data.city} (${forecast.length} days, source: ${data.source})`;
    chart.update();

    console.log(`✅ Forecast OK: ${period}, source=${data.source}, points=${forecast.length}`);

  } catch (err) {
    console.warn("⚠ Forecast failed – fallback:", err.message);
    const base = 24 + Math.random() * 4;
    const length = { '7d': 7, '15d': 15, '30d': 30 }[period];
    const labels = Array.from({ length }, (_, i) => `Day ${i + 1}`);
    const temps = labels.map(() => (base + (Math.random() - 0.5) * 3).toFixed(1));
    chart.data.labels = labels;
    chart.data.datasets[0].data = temps;
    chart.options.plugins.title.text = `Forecast (${period}) – ${city || 'Mock City'} [fallback]`;
    chart.update();
  }
}

citySelect.value = citySelect.value || "Tehran";
// 🌡 نسخه واقعی (با fallback)
async function simulateLiveTemp(city = null) {
  chart.data.labels = [];
  chart.data.datasets[0].data = [];
  chart.options.plugins.title.text = city
    ? `Live Temperature – ${city}`
    : `Live Temperature – Mock City`;
  chart.update();

  if (window.liveInterval) clearInterval(window.liveInterval);

  window.liveInterval = setInterval(async () => {
    try {
      const res = await fetch(`/api/weather/current?city=${encodeURIComponent(city)}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!data || data.temp === undefined) throw new Error("Invalid JSON");

      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const temp = data.temp.toFixed(1);

      chart.data.labels.push(now);
      chart.data.datasets[0].data.push(temp);
      if (chart.data.labels.length > 10) {
        chart.data.labels.shift();
        chart.data.datasets[0].data.shift();
      }
      chart.update();

      console.log(`🌡 Live Temp: ${temp}°C in ${data.city} (source: ${data.source})`);
    }
     catch (err) {
      console.warn("⚠ Live API failed, using fallback:", err.message);

      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const temp = (22 + Math.random() * 6).toFixed(1);

      chart.data.labels.push(now);
      chart.data.datasets[0].data.push(temp);
      if (chart.data.labels.length > 10) {
        chart.data.labels.shift();
        chart.data.datasets[0].data.shift();
      }
      chart.update();

      console.log(`🌡 [Fallback] Live Temp: ${temp}°C in ${city || 'Mock City'}`);
    }
  }, 3000);
}


// رویداد دکمه‌ها
document.querySelectorAll('.forecast-btn').forEach(btn =>
  btn.addEventListener('click', () => simulateForecast(btn.dataset.period, citySelect.value))
);
document.getElementById('liveTempBtn').addEventListener('click', () => simulateLiveTemp(citySelect.value));

// رویداد تغییر شهر
citySelect.addEventListener('change', () => {
  if (citySelect.value) simulateForecast('30d', citySelect.value);
});

// بارگذاری اولیه
simulateForecast('30d', 'Tehran');

// --- Responsive Chart Resize ---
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









////////////////////////////////////////////////////////////////////////




// ✅ نسخه واقعی (با fallback)
// async function simulateForecast(period, city = null) {
//   // اطمینان از توقف لایو قبل از شروع پیش‌بینی
//   if (window.liveInterval) {
//     clearInterval(window.liveInterval);
//     window.liveInterval = null;
//   }

//   try {
//     const res = await fetch(`/api/weather/forecast?city=${encodeURIComponent(city)}&period=${period}`);
//     if (!res.ok) throw new Error(`HTTP ${res.status}`);
//     const data = await res.json();

//     if (!data || !Array.isArray(data.forecast)) throw new Error("Invalid response structure");

//     let forecast = data.forecast.slice(); // داده‌های واقعی WWO
//     const labels = forecast.map(f => f.date);
//     const temps = forecast.map(f => f.temp);
    
//     // ✅ فقط برای حالت 30 روزه — داده‌های کم‌تر از 30 روز رو پر کن
//     if (period === "30d" && forecast.length < 30) {
//       const missing = 30 - forecast.length;
//       let lastDate = new Date(forecast[forecast.length - 1].date);
//       let lastTemp = parseFloat(forecast[forecast.length - 1].temp);

//       for (let i = 0; i < missing; i++) {
//         lastDate.setDate(lastDate.getDate() + 1);
//         const drift = (Math.random() - 0.5) * 2.5;
//         const newTemp = parseFloat((lastTemp + drift).toFixed(1));
//         forecast.push({
//           date: lastDate.toISOString().split("T")[0],
//           temp: newTemp,
//           description: "Simulated extension"
//         });
//         labels.push(lastDate.toISOString().split("T")[0]);
//         temps.push(newTemp);
//         lastTemp = newTemp;
//       }

//       console.log(`🧩 Forecast extended from ${data.forecast.length} → ${forecast.length} days`);
//     }

//     // 📈 به‌روزرسانی چارت (حتی اگر داده فقط واقعی باشه)
//     chart.data.labels = labels;
//     chart.data.datasets[0].data = temps;
//     chart.options.plugins.title.text = `Forecast (${period}) – ${data.city} (${forecast.length} days, source: ${data.source})`;
//     chart.update();

//     console.log(`✅ Forecast OK: ${period}, source=${data.source}, points=${forecast.length}`);

//   } catch (err) {
//     console.warn("⚠ Forecast failed – fallback:", err.message);
//     const base = 24 + Math.random() * 4;
//     const length = { '7d': 7, '15d': 15, '30d': 30 }[period];
//     const labels = Array.from({ length }, (_, i) => `Day ${i + 1}`);
//     const temps = labels.map(() => (base + (Math.random() - 0.5) * 3).toFixed(1));
//     chart.data.labels = labels;
//     chart.data.datasets[0].data = temps;
//     chart.options.plugins.title.text = `Forecast (${period}) – ${city || 'Mock City'} [fallback]`;
//     chart.update();
//   }
// }









/////////////////////////////////// asli 1 ///////////////////////////////////////////////////////////////////////////////////////////


const iranCities = [
  "Tehran", "Mashhad", "Isfahan", "Karaj", "Shiraz", "Tabriz", "Ahvaz",
  "Qom", "Kermanshah", "Urmia", "Rasht", "Zahedan", "Hamadan",
  "Kerman", "Yazd", "Arak", "Bandar Abbas", "Sanandaj", "Khorramabad",
  "Gorgan", "Sari", "Semnan", "Birjand", "Qazvin", "Ilam",
  "Bojnord", "Shahrekord", "Zanjan", "Mahabad", "Bushehr", "Khorramshahr"
];

// پر کردن dropdown
const citySelect = document.getElementById('citySelect');
iranCities.forEach(city => {
  const opt = document.createElement('option');
  opt.value = city;
  opt.textContent = city;
  citySelect.appendChild(opt);
});

const ctx = document.getElementById('weatherChart').getContext('2d');
const gradient = ctx.createLinearGradient(0, 0, 0, 400);
gradient.addColorStop(0, 'rgba(0,123,255,0.25)');
gradient.addColorStop(1, 'rgba(0,123,255,0)');

const chart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: [],
    datasets: [{
      label: 'Temperature (°C)',
      data: [],
      borderColor: '#007bff',
      backgroundColor: gradient,
      fill: true,
      tension: 0.35,
      borderWidth: 2.2,
      pointRadius: 3,
      pointHoverRadius: 6,
      pointBackgroundColor: '#007bff',
    }],
  },
  options: {
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: 2.2,
    scales: {
      x: { title: { display: true, text: 'Time' }, grid: { color: 'rgba(0,0,0,0.06)' }, ticks: { color: '#333' } },
      y: { title: { display: true, text: 'Temperature (°C)' }, beginAtZero: false, grid: { color: 'rgba(0,0,0,0.08)' }, ticks: { color: '#333' } },
    },
    plugins: {
      title: { display: true, text: 'Select a city to start...' },
      legend: { display: true, position: 'bottom' },
      tooltip: { enabled: true, mode: 'index', intersect: false },
    },
    animation: { duration: 900, easing: 'easeOutQuart' },
  },
});


async function simulateForecast(period, city = null) {
  // توقف لایو قبل از پیش‌بینی
  if (window.liveInterval) {
    clearInterval(window.liveInterval);
    window.liveInterval = null;
  }

  try {
    const res = await fetch(`/api/weather/forecast?city=${encodeURIComponent(city)}&period=${period}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    if (!data || !Array.isArray(data.forecast)) throw new Error("Invalid response structure");

    let forecast = data.forecast.slice(); // داده‌های واقعی WWO
    const labels = forecast.map(f => f.date);
    const temps = forecast.map(f => f.temp);

    // ✅ فقط برای حالت 30 روزه — اگر داده کمتر از 30 روز بود، ادامه بده
    if (period === "30d" && forecast.length < 30) {
      const missing = 30 - forecast.length;
      let lastDate = new Date(forecast[forecast.length - 1].date);
      let lastTemp = parseFloat(forecast[forecast.length - 1].temp);

      // 🔹 محاسبه میانگین شیب دمای چند روز آخر
      const tailCount = Math.min(5, forecast.length - 1);
      let slopeSum = 0;
      for (let i = forecast.length - tailCount; i < forecast.length - 1; i++) {
        slopeSum += forecast[i + 1].temp - forecast[i].temp;
      }
      const avgSlope = tailCount > 0 ? slopeSum / tailCount : 0;

      // 🔹 ادامه شبیه‌سازی بر اساس روند واقعی + نویز تصادفی کوچک
      for (let i = 0; i < missing; i++) {
        lastDate.setDate(lastDate.getDate() + 1);
        const drift = avgSlope * 0.8 + (Math.random() - 0.5) * 1.5; // روند + نویز
        forecast.push({
          date: lastDate.toISOString().split("T")[0],
          temp: newTemp,
          description: "Simulated extension (slope-based)"
        });

        labels.push(lastDate.toISOString().split("T")[0]);
        temps.push(newTemp);
        lastTemp = newTemp;
      }

      console.log(`🧩 Forecast extended from ${data.forecast.length} → ${forecast.length} days (slope-based)`);
    }

    // 📈 به‌روزرسانی چارت
    chart.data.labels = labels;
    chart.data.datasets[0].data = temps;
    chart.options.plugins.title.text = `Forecast (${period}) – ${data.city} (${forecast.length} days, source: ${data.source})`;
    chart.update();

    console.log(`✅ Forecast OK: ${period}, source=${data.source}, points=${forecast.length}`);
  } catch (err) {
    console.warn("⚠ Forecast failed – fallback:", err.message);
    const base = 24 + Math.random() * 4;
    const length = { '7d': 7, '15d': 15, '30d': 30 }[period];
    const labels = Array.from({ length }, (_, i) => `Day ${i + 1}`);
    const temps = labels.map(() => (base + (Math.random() - 0.5) * 3).toFixed(1));
    chart.data.labels = labels;
    chart.data.datasets[0].data = temps;
    chart.options.plugins.title.text = `Forecast (${period}) – ${city || 'Mock City'} [fallback]`;
    chart.update();
  }
}



citySelect.value = citySelect.value || "Tehran";
// 🌡 نسخه واقعی (با fallback)
async function simulateLiveTemp(city = null) {
  chart.data.labels = [];
  chart.data.datasets[0].data = [];
  chart.options.plugins.title.text = city
    ? `Live Temperature – ${city}`
    : `Live Temperature – Mock City`;
  chart.update();

  if (window.liveInterval) clearInterval(window.liveInterval);

  window.liveInterval = setInterval(async () => {
    try {
      const res = await fetch(`/api/weather/current?city=${encodeURIComponent(city)}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!data || data.temp === undefined) throw new Error("Invalid JSON");

      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const temp = data.temp.toFixed(1);

      chart.data.labels.push(now);
      chart.data.datasets[0].data.push(temp);
      if (chart.data.labels.length > 10) {
        chart.data.labels.shift();
        chart.data.datasets[0].data.shift();
      }
      chart.update();

      console.log(`🌡 Live Temp: ${temp}°C in ${data.city} (source: ${data.source})`);
    }
     catch (err) {
      console.warn("⚠ Live API failed, using fallback:", err.message);

      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const temp = (22 + Math.random() * 6).toFixed(1);

      chart.data.labels.push(now);
      chart.data.datasets[0].data.push(temp);
      if (chart.data.labels.length > 10) {
        chart.data.labels.shift();
        chart.data.datasets[0].data.shift();
      }
      chart.update();

      console.log(`🌡 [Fallback] Live Temp: ${temp}°C in ${city || 'Mock City'}`);
    }
  }, 3000);
}


// رویداد دکمه‌ها
document.querySelectorAll('.forecast-btn').forEach(btn =>
  btn.addEventListener('click', () => simulateForecast(btn.dataset.period, citySelect.value))
);
document.getElementById('liveTempBtn').addEventListener('click', () => simulateLiveTemp(citySelect.value));

// رویداد تغییر شهر
citySelect.addEventListener('change', () => {
  if (citySelect.value) simulateForecast('30d', citySelect.value);
});

// بارگذاری اولیه
simulateForecast('30d', 'Tehran');

// --- Responsive Chart Resize ---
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