const weatherCodes = {
  0: { icon: "fa-sun", color: "text-yellow-400", desc: "Clear sky" },
  1: { icon: "fa-sun", color: "text-yellow-400", desc: "Mainly clear" },
  2: {
    icon: "fa-cloud-sun",
    color: "text-gray-400",
    desc: "Partly cloudy",
  },
  3: { icon: "fa-cloud", color: "text-gray-500", desc: "Overcast" },
  45: { icon: "fa-smog", color: "text-gray-400", desc: "Foggy" },
  48: { icon: "fa-smog", color: "text-gray-400", desc: "Rime fog" },
  51: {
    icon: "fa-cloud-rain",
    color: "text-blue-300",
    desc: "Light drizzle",
  },
  53: { icon: "fa-cloud-rain", color: "text-blue-400", desc: "Drizzle" },
  55: {
    icon: "fa-cloud-rain",
    color: "text-blue-500",
    desc: "Dense drizzle",
  },
  61: {
    icon: "fa-cloud-showers-heavy",
    color: "text-blue-400",
    desc: "Slight rain",
  },
  63: {
    icon: "fa-cloud-showers-heavy",
    color: "text-blue-500",
    desc: "Rain",
  },
  65: {
    icon: "fa-cloud-showers-heavy",
    color: "text-blue-600",
    desc: "Heavy rain",
  },
  71: { icon: "fa-snowflake", color: "text-blue-200", desc: "Slight snow" },
  73: { icon: "fa-snowflake", color: "text-blue-300", desc: "Snow" },
  75: { icon: "fa-snowflake", color: "text-blue-400", desc: "Heavy snow" },
  80: {
    icon: "fa-cloud-rain",
    color: "text-blue-400",
    desc: "Rain showers",
  },
  81: {
    icon: "fa-cloud-showers-heavy",
    color: "text-blue-500",
    desc: "Moderate showers",
  },
  82: {
    icon: "fa-cloud-showers-heavy",
    color: "text-blue-600",
    desc: "Violent showers",
  },
  95: { icon: "fa-bolt", color: "text-yellow-500", desc: "Thunderstorm" },
  96: {
    icon: "fa-cloud-bolt",
    color: "text-yellow-600",
    desc: "Thunderstorm + hail",
  },
  99: {
    icon: "fa-cloud-bolt",
    color: "text-yellow-600",
    desc: "Heavy thunderstorm",
  },
  100: { icon: "fa-cloud", color: "text-yellow-600", desc: "Unknown" },
};
 function getWeatherClass(code)  {
  if ([0, 1].includes(code)) return "sunny";
  if ([2, 3].includes(code)) return "cloudy";
  if ([45, 48].includes(code)) return "foggy";
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return "rainy";
  if ([71, 73, 75].includes(code)) return "snowy";
  if ([95, 96, 99].includes(code)) return "stormy";
  return "default";
};
function renderHourly(data, currentHourIndex, weatherCodes) {
  let html = "";
  for (let i = 0; i < 24; i++) {
    const idx = currentHourIndex + i;
    if (!data.time[idx]) break;

    const hourTemp = Math.round(data.temperature_2m[idx]);
    const wInfo = weatherCodes[data.weather_code[idx]] || weatherCodes[100];
    const timeLabel =
      i === 0
        ? "Now"
        : new Date(data.time[idx]).toLocaleTimeString("en-US", {
            hour: "numeric",
            hour12: true,
          });

    html += `
      <div class="hourly-item ${i === 0 ? "now" : ""}">
        <span class="hourly-time">${timeLabel}</span>
        <div class="hourly-icon"><i class="fa-solid ${wInfo.icon}"></i></div>
        <span class="hourly-temp">${hourTemp}°</span>
      </div>`;
  }
  return html;
}
function renderDaily(data, weatherCodes) {
  return data.time
    .map((time, i) => {
      const dayDate = new Date(time);
      const wInfo = weatherCodes[data.weather_code[i]] || weatherCodes[100];
      const dayLabel =
        i === 0
          ? "Today"
          : dayDate.toLocaleDateString("en-US", { weekday: "short" });

      return `
      <div class="forecast-day ${i === 0 ? "today" : ""}">
        <div class="forecast-day-name">
          <span class="day-label">${dayLabel}</span>
          <span class="day-date">${dayDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
        </div>
        <div class="forecast-icon"><i class="fa-solid ${wInfo.icon}"></i></div>
        <div class="forecast-temps">
          <span class="temp-max">${Math.round(data.temperature_2m_max[i])}°</span>
          <span class="temp-min">${Math.round(data.temperature_2m_min[i])}°</span>
        </div>
      </div>`;
    })
    .join("");
}
export default function handelWetherData(data,cityName) {
  const date = new Date(data.current.time);
  const currentWeather =
    weatherCodes[data.current.weather_code] || weatherCodes[100];

  const currentHourIndex = data.hourly.time.findIndex(
    (t) => new Date(t).getHours() === new Date(data.current.time).getHours(),
  );

  const hourlyHTML = renderHourly(data.hourly, currentHourIndex, weatherCodes);
  const forecastHTML = renderDaily(data.daily, weatherCodes);
  return  `
    <div class="weather-hero-card weather-${getWeatherClass(data.current.weather_code)}">
      <div class="weather-location">
        <i class="fa-solid fa-location-dot"></i>
        <span>${cityName}</span>
        <span class="weather-time">${date.toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
          year: "numeric",
        })}</span>
      </div>
      <div class="weather-hero-main">
        <div class="weather-hero-left">
          <div class="weather-hero-icon"><i class="fa-solid ${currentWeather.icon}"></i></div>
          <div class="weather-hero-temp">
            <span class="temp-value">${Math.round(data.current.temperature_2m)}</span>
            <span class="temp-unit">${data.current_units.temperature_2m}</span>
          </div>
        </div>
        <div class="weather-hero-right">
          <div class="weather-condition">${currentWeather.desc}</div>
          <div class="weather-feels">Feels like ${Math.round(data.current.apparent_temperature)}°</div>
          <div class="weather-high-low">
            <span class="high"><i class="fa-solid fa-arrow-up"></i> ${Math.round(data.daily.temperature_2m_max[0])}°</span>
            <span class="low"><i class="fa-solid fa-arrow-down"></i> ${Math.round(data.daily.temperature_2m_min[0])}°</span>
          </div>
        </div>
      </div>
    </div>

    <div class="weather-details-grid">
      <div class="weather-detail-card">
        <div class="detail-icon humidity"><i class="fa-solid fa-droplet"></i></div>
        <div class="detail-info">
          <span class="detail-label">Humidity</span>
          <span class="detail-value">${data.current.relative_humidity_2m}%</span>
        </div>
      </div>
      <div class="weather-detail-card">
        <div class="detail-icon wind"><i class="fa-solid fa-wind"></i></div>
        <div class="detail-info">
          <span class="detail-label">Wind</span>
          <span class="detail-value">${Math.round(data.current.wind_speed_10m)} km/h</span>
        </div>
      </div>
      <div class="weather-detail-card">
        <div class="detail-icon uv"><i class="fa-solid fa-sun"></i></div>
        <div class="detail-info">
          <span class="detail-label">UV Index</span>
          <span class="detail-value">${Math.round(data.current.uv_index)}</span>
        </div>
      </div>
      <div class="weather-detail-card">
        <div class="detail-icon precip"><i class="fa-solid fa-cloud-rain"></i></div>
        <div class="detail-info">
          <span class="detail-label">Precipitation</span>
          <span class="detail-value">${data.daily.precipitation_probability_max[0]}%</span>
        </div>
      </div>
    </div>

    <div class="weather-section">
      <h3 class="weather-section-title"><i class="fa-solid fa-clock"></i> Hourly Forecast</h3>
      <div class="hourly-scroll">
        ${hourlyHTML}
      </div>
    </div>

    <div class="weather-section">
      <h3 class="weather-section-title"><i class="fa-solid fa-calendar-week"></i> 7-Day Forecast</h3>
      <div class="forecast-list">
        ${forecastHTML}
      </div>
    </div>
  `;
}