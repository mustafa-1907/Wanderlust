// ---------------------------------------------------------------------------------------
// --------------------------------- Main Entry Point ------------------------------------
// ---------------------------------------------------------------------------------------
import getData from "./API/api.js";
import displayEmptyState from "./EmptyState/emptyState.js";
import handelHeader from "./HandleHeader/handleHeader.js";
import displayToastContainer from "./ToastContainer/toastContainer.js";
import {
  toggleMenu,
  handleSidebar,
  curretTime,
} from "./UI/components/component.js";
import {
  renderCountriesSelect,
  renderDestinationTemplate,
  renderCountryData,
  displayDashboardEmptyState,
} from "./UI/Dashboard/DashboardUI.js";
import renderEvents from "./UI/Events/eventsUI.js";
import renderHolidays from "./UI/Holidays/holidaysUI.js";
import renderLongWeekends from "./UI/LongWeekends/longWeekendsUi.js";
import {
  addToFav,
  clearlansBtn,
  handelPlans,
  handleRemovePlan,
  plansCount,
  renderPlans,
} from "./UI/MyPlans/myPlansUi.js";
import renderSuntimes from "./UI/SunTimes/sumtimesUi.js";
import handelWetherData from "./UI/Weather/weatherCodeHandle.js";
// ---------------------------------------------------------------------------------------
// ----------------- On Load -------------------------
// ---------------------------------------------------------------------------------------
const fav = JSON.parse(localStorage.getItem("fav")) || []; // Get FavItem Form Local Storage
document.addEventListener("DOMContentLoaded", function () {
  (toggleMenu(),
    handleSidebar(),
    curretTime(),
    handleFormSelect(),
    handleDashboardEmptyState(),
    mainHolidayEmptyState(),
    displayEventsEmptyState(),
    mainWeatherEmptyState(),
    displayLongWeekensEmptyState(),
    displaySunTimesEmptyState(),
    plansCount(),
    renderPlans(fav));
});

// -------------------------------------------------------------------------------------------
// HTML Elements
// -------------------------------------------------------------------------------------------
const html = {
  // ----------- From And Explore Btn Form Dashboard Page ----------------
  globalCountry: document.getElementById("global-country"),
  globalCity: document.getElementById("global-city"),
  globalYear: document.getElementById("global-year"),
  globalSearchBtn: document.getElementById("global-search-btn"),
  // ---------------------------------------------------------------------
  selectedDestination: document.getElementById("selected-destination"),
  toastContainer: document.getElementById("toast-container"),

  dashboardCountryInfo: document.getElementById("dashboard-country-info"),

  holidayContainer: document.getElementById("holidays-content"),
  HolidayHeader: document.getElementById("holidays-selection"),

  eventsContainer: document.getElementById("events-content"),
  eventHeader: document.getElementById("event-header"),

  weatherContent: document.getElementById("weather-content"),
  weatherHeader: document.getElementById("weather-header"),

  lwContent: document.getElementById("lw-content"),
  lwHeader: document.getElementById("view-header-selection"),

  sunTimesHeader: document.getElementById("sunTimes-header"),
  sunTimesContent: document.getElementById("sun-times-content"),
  // ----------- plans Page -----------------------------------------------
  plansContainer: document.getElementById("plans-content"),
  btns: document.querySelectorAll(".plans-filter-bar button"),
  plansCount: document.getElementById("plans-count"),
  // ----------------------------------------------------------------------
};

// ---------- Needed Variables --------------------------------------------
let countryName, cityName, countryCode;
let countrydata = {};

// -------------------------------------------------------------------------------------------
// Get Countries Data And display it in Selection
// -------------------------------------------------------------------------------------------
async function handleFormSelect() {
  const getCountries = await getData(
    "https://date.nager.at/api/v3/AvailableCountries",
    "Contries",
  );

  renderCountriesSelect(getCountries, html.globalCountry);

  html.globalCountry.addEventListener("change", () => {
    handleCapitalCity(); 
  });
}

function clearGlobalCityslect() {
  html.globalCity.innerHTML = "";
  html.globalCity.value = null;
}

async function handleCapitalCity() {
  countryCode = html.globalCountry.value;
  if (!countryCode) return; 

  clearGlobalCityslect(); 

  const getCountryData = await getData(
    `https://restcountries.com/v3.1/alpha/${countryCode}`,
    "Country Data",
  );
  countrydata = getCountryData;

  getCountryData.forEach((country) => {
    if (country.capital) {
      country.capital.forEach((city) => {
        const option = document.createElement("option");
        option.value = city;
        option.textContent = city;
        html.globalCity.appendChild(option);
      });
      countryName = country.name.common;
    }
  });
  cityName = html.globalCity.value;
}

// -------------------------------------------------------------------------------------------
// Handle Destination Template (Section After Inputs) Render
// -------------------------------------------------------------------------------------------
async function createSelectedDestination() {
  cityName = html.globalCity.value;

  html.selectedDestination.innerHTML = renderDestinationTemplate(
    countryName,
    cityName,
    countryCode,
  );

  html.selectedDestination.classList.remove("hidden");

  const clearBtn = document.getElementById("clear-selection-btn");
  if (clearBtn) {
    clearBtn.onclick = (e) => {
      e.stopPropagation();
      resetSelection();
    };
  }
}
// ------ (x) button in Destination Template ---------------------
function resetSelection() {
  const customSelect = document
    .getElementById("global-country-custom")
    ?.querySelector(".selected-text");

  html.selectedDestination.classList.add("hidden");
  html.globalCountry.value = "";

  if (customSelect) customSelect.textContent = "Select Country";

  html.globalCity.innerHTML =
    "<option value='' selected>Select Capital City</option>";

  countryName = "";
  cityName = "";
  countryCode = "";
  // Display Pages Empty State
  handleDashboardEmptyState();
  mainHolidayEmptyState();
  displayEventsEmptyState();
  mainWeatherEmptyState();
  displayLongWeekensEmptyState();
  displaySunTimesEmptyState();
  displayToastContainer(`Reset`, "info", "check");
}

// -------------------------------------------------------------------------------------------
//  Main Button Event (Explore Button)
// --------------------------------------------------------------------------------------------
html.globalSearchBtn.addEventListener("click", function () {
  if (
    !html.globalCountry.value ||
    !html.globalCity.value ||
    !html.globalYear.value
  ) {
    Swal.fire({
      title: "Please Choose a Country",
      text: "Choose a Country To Display Information",
      icon: "info",
    });
    return;
  }
  // ------- Display ---------------------
  createSelectedDestination();
  displayCountryInfo();
  displayHolidayContainer();
  eventDisplay();
  displayWeather();
  displayLongWeeks();
  sunTimesDisplay();
});

// ---------------------------------------------------------------------
//    Dashboard Page Handle
// ---------------------------------------------------------------------
function handleDashboardEmptyState() {
  html.dashboardCountryInfo.innerHTML = displayDashboardEmptyState();
}

function displayCountryInfo() {
  const country = countrydata[0];
  const currencyKey = Object.keys(country.currencies)[0];
  // msg
  displayToastContainer(
    `Exploring ${countryName}, ${cityName}`,
    "success",
    "check",
  );
  html.dashboardCountryInfo.innerHTML = renderCountryData(country, currencyKey);
  handleCountryTimer(country.timezones[0]);
}
// Handle Time in Country Info 
function handleCountryTimer(timezone) {
  if (window.countryTimer) clearInterval(window.countryTimer);
  const timeEl = document.getElementById("country-local-time");
  if (!timeEl) return;
  timeEl.textContent = getTimeFromTimezone(timezone);
  window.countryTimer = setInterval(() => {
    const currentEl = document.getElementById("country-local-time");
    if (currentEl) {
      currentEl.textContent = getTimeFromTimezone(timezone);
    } else {
      clearInterval(window.countryTimer);
    }
  }, 1000);
}
// Get Time in custom TimeZone 
function getTimeFromTimezone(offsetString) {
  const now = new Date();
  const offset = offsetString.replace("UTC", ""); 
  if (offset === "" || offset === "Z") {
    return now.getUTCDate().toLocaleString(); 
  }
  const parts = offset.match(/([+-])(\d{2}):(\d{2})/);
  if (!parts) return now.toUTCString(); 
  const sign = parts[1] === "+" ? 1 : -1;
  const hours = parseInt(parts[2]);
  const minutes = parseInt(parts[3]);
  const totalOffsetMinutes = sign * (hours * 60 + minutes);
  const localTime = new Date(
    now.getTime() +
      totalOffsetMinutes * 60000 +
      now.getTimezoneOffset() * 60000,
  );
  return localTime.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
}
// ---------------------------------------------------------------------
//    Dashboard Page Handle END
// ---------------------------------------------------------------------

// ---------------------------------------------------------------------
//    Holiday Page Handle Start
// ---------------------------------------------------------------------
function mainHolidayEmptyState() {
  html.holidayContainer.innerHTML = displayEmptyState(
    "No City Selected",
    "Select a country from the dashboard to explore public holidays",
    "calendar-xmark",
  );
}

async function displayHolidayContainer() {
  if (!html.holidayContainer) {
    return;
  }
  const year = html.globalYear.value;
  const getholidays = await getData(
    `https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`,
  );
  html.HolidayHeader.style.display = "flex";
  html.HolidayHeader.innerHTML = handelHeader(cityName, countryCode, year);
  html.holidayContainer.innerHTML = "";
  getholidays.forEach((e) => {
    const date = new Date(e.date);
    const day = date.getDate();
    const month = date.toLocaleString("en-US", { month: "short" });
    const dayName = date.toLocaleString("en-US", { weekday: "long" });

    const holidayCard = document.createElement("div");
    holidayCard.classList.add("holiday-card");

    holidayCard.innerHTML = renderHolidays(day, month, dayName, e.name);

    const heartBtn = holidayCard.querySelector(".holiday-action-btn");
    heartBtn.addEventListener("click", () => {
      addToFav(e, "holiday");
    });

    html.holidayContainer.appendChild(holidayCard);
  });
}
// ---------------------------------------------------------------------
//    Holiday Page Handle End
// ---------------------------------------------------------------------
// ---------------------------------------------------------------------
//    Events Page Handle Start
// ---------------------------------------------------------------------
function displayEventsEmptyState() {
  html.eventsContainer.innerHTML = displayEmptyState(
    "No City Selected",
    "Select a country and city from the dashboard to discover events",
    "ticket",
  );
}
function displayNotFoundEvents() {
  html.eventsContainer.innerHTML = `<div class="empty-state"> <div class="empty-state">
        <div class="empty-icon"><i data-fa-i2svg=""><svg class="svg-inline--fa fa-ticket" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="ticket" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" data-fa-i2svg=""><path fill="currentColor" d="M64 64C28.7 64 0 92.7 0 128v64c0 8.8 7.4 15.7 15.7 18.6C34.5 217.1 48 235 48 256s-13.5 38.9-32.3 45.4C7.4 304.3 0 311.2 0 320v64c0 35.3 28.7 64 64 64H512c35.3 0 64-28.7 64-64V320c0-8.8-7.4-15.7-15.7-18.6C541.5 294.9 528 277 528 256s13.5-38.9 32.3-45.4c8.3-2.9 15.7-9.8 15.7-18.6V128c0-35.3-28.7-64-64-64H64zm64 112l0 160c0 8.8 7.2 16 16 16H432c8.8 0 16-7.2 16-16V176c0-8.8-7.2-16-16-16H144c-8.8 0-16 7.2-16 16zM96 160c0-17.7 14.3-32 32-32H448c17.7 0 32 14.3 32 32V352c0 17.7-14.3 32-32 32H128c-17.7 0-32-14.3-32-32V160z"></path></svg></i></div>
        <h3>No Events Found</h3>
        <p>No events found for this location</p>
      </div></div>`;
}
async function eventDisplay() {
  const eventsData = await getData(
    `https://app.ticketmaster.com/discovery/v2/events.json?apikey=Dw6mEg9peLlB0ywwCqJDjKk8Go1hMc1L&city=${cityName}&countryCode=${countryCode}&size=20`,
  );
  const year = html.globalYear.value;
  html.eventHeader.innerHTML = handelHeader(cityName, countryCode, year);
  html.eventHeader.style.display = "flex";

  if (!eventsData._embedded) {
    displayNotFoundEvents();
    return;
  }

  html.eventsContainer.innerHTML = "";

  eventsData._embedded.events.forEach((e) => {
    const eventDate = new Date(e.dates.start.dateTime);

    const options = { year: "numeric", month: "short", day: "numeric" };
    const formattedDate = eventDate.toLocaleDateString("en-US", options);

    const eventCard = document.createElement("div");
    eventCard.classList.add("event-card");

    eventCard.innerHTML = renderEvents(e, formattedDate);

    const eventBtn = eventCard.querySelector(".btn-event");
    eventBtn.addEventListener("click", () => {
      addToFav(e, "event");
    });

    html.eventsContainer.appendChild(eventCard);
  });
}
// ---------------------------------------------------------------------
//    Events Page Handle End
// ---------------------------------------------------------------------
// ---------------------------------------------------------------------
//    Weather Page Handle Start
// ---------------------------------------------------------------------
function mainWeatherEmptyState() {
  html.weatherContent.innerHTML = displayEmptyState(
    "No City Selected",
    "Select a country from the dashboard to explore public holidays",
    "calendar-xmark",
  );
}

async function displayWeather() {
  const weatherData = await getData(
    `https://api.open-meteo.com/v1/forecast?latitude=${countrydata[0].latlng[0]}&longitude=${countrydata[0].latlng[1]}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant&timezone=auto`,
  );
  const year = html.globalYear.value;
  html.weatherHeader.style.display = "flex";
  html.weatherHeader.innerHTML = handelHeader(cityName, countryCode, year);
  html.weatherContent.innerHTML = handelWetherData(weatherData, cityName);
}
// ---------------------------------------------------------------------
//    Weather Page Handle END
// ---------------------------------------------------------------------
// ---------------------------------------------------------------------
//    Long WeekEnds Page Handle Start
// ---------------------------------------------------------------------
function displayLongWeekensEmptyState() {
  html.lwContent.innerHTML = displayEmptyState(
    "No Country Selected",
    "Select a country from the dashboard to discover long weekend opportunities",
    "umbrella-beach",
  );
}
async function displayLongWeeks() {
  const year = html.globalYear.value;
  const lw = await getData(
    `https://date.nager.at/api/v3/LongWeekend/${year}/${countryCode}`,
  );

  html.lwContent.innerHTML = "";
  html.lwHeader.innerHTML = handelHeader(cityName, countryCode, year);
  lw.forEach((e, index) => {
    const lwCard = document.createElement("div");
    lwCard.classList.add("lw-card");
    lwCard.innerHTML = renderLongWeekends(e, index);
    const heartBtn = lwCard.querySelector(".holiday-action-btn");

    heartBtn.addEventListener("click", () => {
      addToFav(e, "longweekend");
    });
    html.lwContent.appendChild(lwCard);
  });
}
// ---------------------------------------------------------------------
//    Long WeekEnds Page Handle END
// ---------------------------------------------------------------------
// ---------------------------------------------------------------------
//    Sun Times Page Handle Start
// ---------------------------------------------------------------------
function displaySunTimesEmptyState() {
  html.sunTimesContent.innerHTML = displayEmptyState(
    "No City Selected",
    "Select a country and city from the dashboard to see sunrise and sunset times",
    "sun",
  );
}
async function sunTimesDisplay() {
  const data = await getData(
    `https://api.sunrise-sunset.org/json?lat=${countrydata[0].latlng[0]}&lng=${countrydata[0].latlng[1]}&formatted=0`,
  );
  const sunData = data.results;

  const year = html.globalYear.value;
  html.sunTimesHeader.style.display = "flex";
  html.sunTimesHeader.innerHTML = handelHeader(cityName, countryCode, year);
  html.sunTimesContent.innerHTML = renderSuntimes(sunData, cityName);
}

// ---------------------------------------------------------------------
//    Sun Times Page Handle END
// ---------------------------------------------------------------------
// ---------------------------------------------------------------------
//    My Plans Page Handle Start
// ---------------------------------------------------------------------
function plansHandle() {
  handelPlans(html.btns);
  html.plansContainer.innerHTML = renderPlans(fav);
  handleRemovePlan();
  clearlansBtn();
}
plansHandle();
// ---------------------------------------------------------------------
//    My Plans Page Handle END
// ---------------------------------------------------------------------

