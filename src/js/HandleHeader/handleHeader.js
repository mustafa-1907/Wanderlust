export default function handelHeader(city,code,year) {
  return `<div class="current-selection-badge">
                <img src="https://flagcdn.com/w40/${String(code).toLowerCase()}.png" alt="${city}" class="selection-flag">
                <span>${city}</span>
                <span class="selection-year">${year}</span>
              </div>`;
}
