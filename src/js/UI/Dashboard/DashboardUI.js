// -------------------------------------------------------------------------------------------
// ------------------------------- Dashboard Page All UI Handle ------------------------------
// -------------------------------------------------------------------------------------------

// -------------------------------------------------------------------------------------------
// Handle Select Country Input Start
// -------------------------------------------------------------------------------------------
function createWrapper() {
  const wrapper = document.createElement("div");
  wrapper.className = "custom-select-wrapper";
  wrapper.id = "global-country-custom";
  return wrapper;
}

function createTrigger() {
  const trigger = document.createElement("div");
  trigger.className = "custom-select-trigger";

  const selectedText = document.createElement("span");
  selectedText.className = "selected-text";
  selectedText.textContent = "Select Country";

  const icon = document.createElement("i");
  icon.className = "fa-solid fa-caret-down";

  trigger.append(selectedText, icon);
  return { trigger, selectedText };
}

function setupTrigger(trigger, dropdown) {
  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.classList.toggle("open");
    trigger.classList.toggle("open");
  });

  dropdown.addEventListener("click", (e) => e.stopPropagation());
}

function setupCloseOutside(wrapper, trigger, dropdown) {
  document.addEventListener("click", (e) => {
    if (!wrapper.contains(e.target)) {
      dropdown.classList.remove("open");
      trigger.classList.remove("open");
    }
  });
}

function setupSearch(searchInput, optionsContainer) {
  searchInput.addEventListener("keyup", () => {
    const filter = searchInput.value.toLowerCase();
    Array.from(optionsContainer.children).forEach((opt) => {
      const name = opt.querySelector(".country-name").textContent.toLowerCase();
      opt.style.display = name.includes(filter) ? "" : "none";
    });
  });
}
function setupSelection(
  optionsContainer,
  selectedText,
  originalSelect,
  dropdown,
  trigger,
) {
  optionsContainer.addEventListener("click", (e) => {
    const option = e.target.closest(".custom-select-option");
    if (!option) return;

    selectedText.textContent =
      option.querySelector(".country-name").textContent;
    originalSelect.value = option.dataset.value;

    originalSelect.dispatchEvent(new Event("change"));

    dropdown.classList.remove("open");
    trigger.classList.remove("open");
  });
}

function createOptions(selectElement, data) {
  selectElement.innerHTML = "";
  data.forEach((country) => {
    const option = document.createElement("option");
    option.value = country.countryCode;
    option.textContent = country.name;
    selectElement.appendChild(option);
  });
}

function createDropdown(data) {
  const dropdown = document.createElement("div");
  dropdown.className = "custom-select-dropdown";

  const searchBox = document.createElement("div");
  searchBox.className = "custom-select-search";

  const searchInput = document.createElement("input");
  searchInput.placeholder = "Search...";

  searchBox.append(searchInput);
  dropdown.append(searchBox);

  const optionsContainer = document.createElement("div");
  optionsContainer.className = "custom-select-options";

  data.forEach((country) => {
    const option = document.createElement("div");
    option.className = "custom-select-option";
    option.dataset.value = country.countryCode;
    option.innerHTML = `<span class="country-name">${country.name}</span>`;
    optionsContainer.appendChild(option);
  });

  dropdown.append(optionsContainer);

  return { dropdown, searchInput, optionsContainer };
}

// -------------------------------------------------------------------------------------------
// Render Selections 
// -------------------------------------------------------------------------------------------

export  function renderCountriesSelect(contriesData, originalSelect) {
  createOptions(originalSelect, contriesData);
  originalSelect.style.display = "none";

  const wrapper = createWrapper();
  const { trigger, selectedText } = createTrigger();
  const { dropdown, searchInput, optionsContainer } =
    createDropdown(contriesData);

  wrapper.append(trigger, dropdown);
  originalSelect.after(wrapper);

  setupTrigger(trigger, dropdown);
  setupCloseOutside(wrapper, trigger, dropdown);
  setupSearch(searchInput, optionsContainer);
  setupSelection(
    optionsContainer,
    selectedText,
    originalSelect,
    dropdown,
    trigger,
  );
}
// -------------------------------------------------------------------------------------------
// Handle Select Country Input End
// -------------------------------------------------------------------------------------------

// -------------------------------------------------------------------------------------------
// Handle Destination Template (Section After Inputs)
// -------------------------------------------------------------------------------------------
export function renderDestinationTemplate(countryName, cityName, countryCode) {
  const flagUrl = `https://flagcdn.com/48x36/${String(countryCode).toLowerCase()}.png`;
  return `
    <div class="selected-flag">
      <img id="selected-country-flag" src="${flagUrl}" alt=""${countryName}>
    </div>
    <div class="selected-info">
      <span class="selected-country-name" id="selected-country-name">${countryName}</span>
      <span class="selected-city-name" id="selected-city-name">${cityName}</span>
    </div>
    <button class="clear-selection-btn" id="clear-selection-btn">
      <i class="fa-solid fa-xmark"></i>
    </button>`;
}
// -------------------------------------------------------------------------------------------
// Handle Destination Template (Section After Inputs) END
// -------------------------------------------------------------------------------------------

// ---------------------
//  Render Country Data in Dashboard
// ---------------------

export function renderCountryData(countrydata, currencyKey) {
  return `<div class="dashboard-country-header">
                <img src="https://flagcdn.com/${String(countrydata.cca2).toLowerCase()}.svg" alt="${countrydata.name.common}" class="dashboard-country-flag">
                <div class="dashboard-country-title">
                  <h3>${countrydata.name.common}</h3>
                  <p class="official-name">${countrydata.name.official}</p>
                  <span class="region"><i class="fa-solid fa-location-dot"></i> ${countrydata.region} • ${countrydata.subregion}</span>
                </div>
              </div>

              <div class="dashboard-local-time">
                <div class="local-time-display">
                  <i class="fa-solid fa-clock"></i>
                  <span class="local-time-value" id="country-local-time"></span>
                  <span class="local-time-zone">${countrydata.timezones}</span>
                </div>
              </div>

              <div class="dashboard-country-grid">
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-building-columns"></i>
                  <span class="label">Capital</span>
                  <span class="value">${countrydata.capital}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-users"></i>
                  <span class="label">Population</span>
                  <span class="value">${countrydata.population}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-ruler-combined"></i>
                  <span class="label">Area</span>
                  <span class="value">${countrydata.area}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-globe"></i>
                  <span class="label">Continent</span>
                  <span class="value">${countrydata.continents}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-phone"></i>
                  <span class="label">Calling Code</span>
                  <span class="value">${countrydata.idd.root + countrydata.idd.suffixes}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-car"></i>
                  <span class="label">Driving Side</span>
                  <span class="value">${countrydata.car.side}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-calendar-week"></i>
                  <span class="label">Week Starts</span>
                  <span class="value">${countrydata.startOfWeek}</span>
                </div>
              </div>

              <div class="dashboard-country-extras">
                <div class="dashboard-country-extra">
                  <h4><i class="fa-solid fa-coins"></i> Currency</h4>
                  <div class="extra-tags">
                    <span class="extra-tag">
                    ${countrydata.currencies[currencyKey].name}( ${currencyKey + countrydata.currencies[currencyKey].symbol})
                    </span>
                  </div>
                </div>
                <div class="dashboard-country-extra">
                  <h4><i class="fa-solid fa-language"></i> Languages</h4>
                  <div class="extra-tags">
                    <span class="extra-tag">${Object.values(countrydata.languages).join(", ")}</span>
                  </div>
                </div>
                <div class="dashboard-country-extra">
                  <h4><i class="fa-solid fa-map-location-dot"></i> Neighbors</h4>
                  <div class="extra-tags">
                   
                    ${
                      countrydata.borders
                        ? countrydata.borders
                            .map(
                              (border) =>
                                `<span class="extra-tag border-tag">${border}</span>`,
                            )
                            .join("")
                        : `<span class="extra-tag">No Neighbors</span>`
                    }
                  </div>
                </div>
              </div>

              <div class="dashboard-country-actions">
                <a href="${countrydata.maps.googleMaps}" target="_blank" class="btn-map-link">
                  <i class="fa-solid fa-map"></i> View on Google Maps
                </a>
              </div>`;
};

export  function displayDashboardEmptyState() {
  return `<div class="country-info-placeholder">
        <div class="placeholder-icon">
          <i data-fa-i2svg=""><svg class="svg-inline--fa fa-globe" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="globe" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M352 256c0 22.2-1.2 43.6-3.3 64H163.3c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64H348.7c2.2 20.4 3.3 41.8 3.3 64zm28.8-64H503.9c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64H380.8c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32H376.7c-10-63.9-29.8-117.4-55.3-151.6c78.3 20.7 142 77.5 171.9 151.6zm-149.1 0H167.7c6.1-36.4 15.5-68.6 27-94.7c10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5c11.6 26 20.9 58.2 27 94.7zm-209 0H18.6C48.6 85.9 112.2 29.1 190.6 8.4C165.1 42.6 145.3 96.1 135.3 160zM8.1 192H131.2c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64H8.1C2.8 299.5 0 278.1 0 256s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6H344.3c-6.1 36.4-15.5 68.6-27 94.6c-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352H135.3zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6c25.5-34.2 45.2-87.7 55.3-151.6H493.4z"></path></svg></i>
        </div>
        <p>Select a country to view detailed information</p>
      </div>`;
}